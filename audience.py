"""Необязательная статистика «Новый год на глаз», только стандартная библиотека.

Запуск из каталога игры, если сайт открыт по http://127.0.0.1:8751
    python audience.py --origin http://127.0.0.1:8751 --db ../audience.sqlite3

По умолчанию слушает http://127.0.0.1:8765. Для еще одного сайта повтори
--origin с его точным адресом без пути. Все запросы требуют заголовок Origin.
GET /score?day=28 читает данные. POST /score принимает application/json
с полями {"day":28,"score":67}. Возвращаются day, count и bins[0..100].
При count < 10 вместо массива возвращается null.

Считаем отправленные результаты, включая повторы, без уникальных игроков.
Ни IP, ни идентификаторы, ни отдельные ответы не сохраняются. Заголовок Origin
ограничивает доступ из браузеров, но не гарантирует подлинность результатов.
Для публичного запуска нужен HTTPS-прокси без записи адресов и тел запросов.
Файл БД и резервные копии держи вне публикуемого каталога.
"""

import argparse
from contextlib import closing
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
import re
import sqlite3
from urllib.parse import urlsplit


def setup_db(path):
    with closing(sqlite3.connect(path)) as db:
        db.execute("""
            CREATE TABLE IF NOT EXISTS bins (
                day INTEGER NOT NULL CHECK(day BETWEEN 25 AND 31),
                score INTEGER NOT NULL CHECK(score BETWEEN 0 AND 100),
                n INTEGER NOT NULL CHECK(n > 0),
                PRIMARY KEY(day, score)
            ) WITHOUT ROWID
        """)


def totals(path, day, score=None):
    with closing(sqlite3.connect(path, timeout=5)) as db, db:
        # A writer sees its own increment and exactly the same snapshot for all bins.
        if score is not None:
            db.execute("""
                INSERT INTO bins(day,score,n) VALUES (?,?,1)
                ON CONFLICT(day,score) DO UPDATE SET n = n + 1
            """, (day, score))
        bins = [0] * 101
        for index, n in db.execute("SELECT score,n FROM bins WHERE day=?", (day,)):
            bins[index] = n
        count = sum(bins)
        return {"day": day, "count": count, "bins": bins if count >= 10 else None}


def read_score(data):
    def unique(pairs):
        if len(pairs) != len(dict(pairs)):
            raise ValueError
        return dict(pairs)

    values = json.loads(data.decode("utf-8"), object_pairs_hook=unique)
    if type(values) is not dict or values.keys() != {"day", "score"}:
        raise ValueError
    day, score = values["day"], values["score"]
    if type(day) is not int or type(score) is not int or not (25 <= day <= 31 and 0 <= score <= 100):
        raise ValueError
    return day, score


class AudienceServer(ThreadingHTTPServer):
    request_queue_size = 64

    def __init__(self, address, path, origins):
        self.db = Path(path).resolve()
        if Path(__file__).resolve().parent in self.db.parents:
            raise ValueError("Выбери путь к базе вне каталога игры")
        self.origins = frozenset(origins)
        setup_db(self.db)
        super().__init__(address, ScoreHandler)

    def handle_error(self, request, client_address):
        # The default error printer includes the remote address.
        pass


class ScoreHandler(BaseHTTPRequestHandler):
    timeout = 5

    def log_message(self, *args):
        pass

    def reply(self, status, data=None, origin=None):
        body = json.dumps(data, separators=(",", ":")).encode() if data is not None else b""
        self.send_response_only(status)
        self.send_header("Vary", "Origin")
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        if origin is not None:
            self.send_header("Access-Control-Allow-Origin", origin)
        if status == 204:
            self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
            self.send_header("Access-Control-Allow-Headers", "Content-Type")
        else:
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        if body:
            self.wfile.write(body)

    def handle_score(self):
        origins = self.headers.get_all("Origin", [])
        if len(origins) != 1 or origins[0] not in self.server.origins:
            return self.reply(403, {"error": "origin"})
        origin = origins[0]

        def reject(status, reason):
            self.reply(status, {"error": reason}, origin)

        read = re.fullmatch(r"/score\?day=(2[5-9]|3[01])", self.path)
        if self.path != "/score" and not read:
            return reject(400 if self.path.startswith("/score?") else 404, "path")
        if self.command == "OPTIONS":
            methods = self.headers.get_all("Access-Control-Request-Method", [])
            headers = ",".join(self.headers.get_all("Access-Control-Request-Headers", [])).lower()
            if methods and methods != ["GET" if read else "POST"]:
                return reject(403, "method")
            if any(name.strip() not in ("", "content-type") for name in headers.split(",")):
                return reject(403, "headers")
            return self.reply(204, origin=origin)
        if self.command == "GET" and read:
            day, score = int(read[1]), None
        elif self.command == "POST" and not read:
            types = self.headers.get_all("Content-Type", [])
            if len(types) != 1 or not re.fullmatch(r'application/json(?:\s*;\s*charset=(?:utf-8|"utf-8"))?', types[0], re.I):
                return reject(415, "content-type")
            lengths = self.headers.get_all("Content-Length", [])
            if "Transfer-Encoding" in self.headers or len(lengths) != 1 or not re.fullmatch("[0-9]+", lengths[0]):
                return reject(400, "length")
            if len(lengths[0]) > 3 or int(lengths[0]) > 256:
                return reject(413, "size")
            size = int(lengths[0])
            data = self.rfile.read(size)
            if len(data) != size:
                return reject(400, "length")
            try:
                day, score = read_score(data)
            except ValueError:
                return reject(400, "score")
        else:
            return reject(400, "path")
        try:
            result = totals(self.server.db, day, score)
        except sqlite3.Error:
            return reject(503, "database")
        self.reply(200, result, origin)

    do_GET = do_POST = do_OPTIONS = handle_score


def exact_origin(value):
    try:
        parsed = urlsplit(value)
        if (parsed.scheme in ("http", "https") and parsed.hostname and
                parsed.username is None and not parsed.netloc.endswith(":") and
                parsed.port != 0 and value == parsed.scheme + "://" + parsed.netloc and
                re.fullmatch(r"[a-zA-Z0-9.:\[\]-]+", parsed.netloc)):
            return value
    except ValueError:
        pass
    raise argparse.ArgumentTypeError("Нужен точный Origin без пути, например http://127.0.0.1:8751")


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description="Анонимные счетчики результатов адвента")
    cli.add_argument("--db", "--database", type=Path, required=True, help="Путь SQLite вне каталога игры")
    cli.add_argument("--origin", action="append", type=exact_origin, required=True, help="Допустимый Origin")
    cli.add_argument("--host", default="127.0.0.1")
    cli.add_argument("--port", type=int, default=8765)
    args = cli.parse_args()
    try:
        with AudienceServer((args.host, args.port), args.db, args.origin) as server:
            print("http://%s:%d/score" % server.server_address, flush=True)
            server.serve_forever()
    except KeyboardInterrupt:
        pass
    except (ValueError, OSError, sqlite3.Error) as exc:
        cli.error(str(exc))

