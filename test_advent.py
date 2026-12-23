"""Play through all seven games in regular mode on 23 December 2026.

python -X utf8 test_advent.py http://localhost:8000/
Pass an explicit width/height to exercise a small screen.
"""
import argparse
from datetime import datetime, timezone
from pathlib import Path
import re
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit
from playwright.sync_api import sync_playwright


def url_for_day(base, n=None):
    p = urlsplit(base)
    if p.scheme != "file" and p.hostname not in ("localhost", "127.0.0.1", "::1"):
        raise ValueError("This test only runs against a local build.")
    query = dict(parse_qsl(p.query))
    for key in ("preview", "post", "tgWebAppStartParam", "startapp", "day"):
        query.pop(key, None)
    if n is not None:
        query["day"] = n
    return urlunsplit(p._replace(query=urlencode(query), fragment=""))


def phone_context(p, width, height, reduce, runner):
    executable = next((str(path) for path in [
        Path(p.chromium.executable_path),
        Path("C:/Program Files/Google/Chrome/Application/chrome.exe"),
        Path("C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe")
    ] if path.is_file()), None)
    browser = p.chromium.launch(headless=True, executable_path=executable)
    ctx = browser.new_context(viewport=dict(width=width, height=height),
        is_mobile=True, has_touch=True, reduced_motion="reduce" if reduce else "no-preference",
        locale="ru-RU", timezone_id="Europe/Moscow", accept_downloads=True)
    # Test the standalone fallbacks without connecting a Telegram session.
    ctx.route("https://telegram.org/**", lambda route: route.abort())
    page = ctx.new_page()
    # Noon in Moscow, before the first calendar date. Timers and animation still run.
    page.clock.set_fixed_time(datetime(2026, 12, 23, 9, tzinfo=timezone.utc))
    errors = []
    page.on("pageerror", lambda err: errors.append(str(err)))
    page.set_default_timeout(15000)
    try:
        runner(page)
        assert not errors, errors
    except Exception:
        print("Errors:", errors)
        print("URL:", page.url)
        print("Visible controls:", page.locator("body").inner_text()[:1000])
        page.screenshot(path=str(Path.cwd().joinpath("week-error.png")))
        raise
    finally:
        ctx.close()
        browser.close()


def play(page, args):
    def tap(cmd):
        page.locator(f'#box [data-cmd="{cmd}"], #box [data-act="{cmd}"]').tap()

    def check_layout(label):
        bounds = page.locator("#box").evaluate("""e => [e.clientWidth, e.scrollWidth, e.clientHeight, e.scrollHeight]""")
        # A long card can scroll vertically. A narrow board must fit across.
        assert bounds[1] <= bounds[0] + 2, (label, bounds)
        if args.images:
            if label.endswith("-result"):
                page.locator("#box").evaluate("""e => Promise.allSettled(e.getAnimations({subtree:true})
                    .filter(a=>Number.isFinite(a.effect?.getComputedTiming().endTime)).map(a=>a.finished)).then(()=>true)""")
            page.screenshot(path=str(Path.cwd().joinpath(f"week-{args.width}-{label}.png")))

    def day(n):
        page.goto(url_for_day(args.url, n), wait_until="domcontentloaded")
        page.wait_for_selector("#box .game6")
        check_layout(f"{n}-game")
        print("Opened", n, flush=True)

    def forecast(n):
        prediction = {25: "5.4"}[n]
        slider = page.locator("#box input#forecastRange")
        slider.wait_for(state="visible")
        slider.fill(prediction)
        assert slider.input_value() == prediction
        if n == 25:
            page.reload(wait_until="domcontentloaded")
            slider.wait_for(state="visible")
            assert slider.input_value() == prediction, "Forecast was not restored"
        check_layout(f"{n}-forecast")
        tap("forecastConfirm")

    def done(n):
        page.wait_for_selector("#box .storyReveal")
        page.wait_for_selector("#box details.dataFull:not([open]) .graphic", state="attached")
        page.wait_for_function("() => document.querySelector('#box .graphic')?.naturalWidth > 0")
        assert page.evaluate("j => !!state.seen[j]", n-25)
        accuracy = page.evaluate("j => state.runs[j].accuracy", n-25)
        assert type(accuracy) in (int, float) and 0 <= accuracy <= 100, (n, accuracy)
        check_layout(f"{n}-result")
        print("Collected", n, page.locator("#box").inner_text().splitlines()[:5], flush=True)

    def price():
        option = page.locator("#box button").filter(has_text=re.compile(r"11[,\.]6\s*тыс"))
        if option.count():
            option.first.tap()

    def check_house():
        page.goto(url_for_day(args.url), wait_until="domcontentloaded")
        page.wait_for_selector("#house [data-level]")
        assert page.evaluate("(!launch.preview || location.protocol === 'file:') && new Date().getDate() === 23")
        opened = page.locator('#house .window.on[data-level]:visible:enabled:not([aria-disabled="true"])')
        assert sorted(opened.evaluate_all("els => els.map(el => +el.dataset.level)")) == list(range(7))
        assert not page.locator("#nav .locked").count()
        page.evaluate("() => document.fonts.ready.then(() => true)")

        toggle = page.locator("#menuToggle")
        controls = ("#nav", "#week", "#audio", "#help", "#goUp")

        def verify_menu(is_open):
            toggle.wait_for(state="visible")
            for selector in controls:
                page.locator(selector).wait_for(state="visible" if is_open else "hidden")
            expanded = toggle.get_attribute("aria-expanded")
            if expanded is not None:
                assert expanded == str(is_open).lower()

        verify_menu(False)
        toggle.tap()
        verify_menu(True)
        assert page.locator("#nav [data-day]:visible").count() == 7
        toggle.tap()
        verify_menu(False)

        # Compare perceived brightness of the actual top sky color, irrespective of
        # whether CSS exposes it as a hex or rgb() value.
        brightness = """() => {
            const ctx = document.createElement('canvas').getContext('2d')
            const color = getComputedStyle(document.querySelector('main')).getPropertyValue('--sky0').trim()
            if (!color || !CSS.supports('color', color)) throw new Error('Invalid --sky0: ' + color)
            ctx.fillStyle = color
            ctx.fillRect(0, 0, 1, 1)
            const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data
            return .2126 * r + .7152 * g + .0722 * b
        }"""
        scape = page.locator("#scape")
        scape.evaluate("el => el.scrollTo({top: el.scrollHeight, behavior: 'instant'})")
        page.wait_for_function("""() => {
            const el = document.querySelector('#scape')
            return el.scrollTop > 0 && el.scrollTop + el.clientHeight >= el.scrollHeight - 1
        }""")
        page.evaluate("() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))")
        light = page.evaluate(brightness)
        scape.evaluate("el => el.scrollTo({top: 0, behavior: 'instant'})")
        page.wait_for_function(f"start => ({brightness})() < start - 10", arg=light)
        dark = page.evaluate(brightness)
        assert dark < light - 10, (light, dark)
        # A dated window itself opens its game, independently of the menu and deep links.
        first_window = page.locator('#house .window.on[data-level="0"]')
        first_window.scroll_into_view_if_needed()
        first_window.tap()
        page.wait_for_selector("#box .game6 .row14")
        assert page.evaluate("current === 0")
        print(f"23 Dec: all windows open, sky brightness {light:.1f} -> {dark:.1f}", flush=True)

    def check_fireworks():
        page.wait_for_selector("#modal", state="hidden")
        page.wait_for_selector("#festival")
        page.wait_for_function("""() => {
            const c = document.querySelector('#burst');
            return c.getContext('2d').getImageData(0,0,c.width,c.height).data.some(x => x)
        }""")

        page.wait_for_selector("#newYear:not([hidden])", timeout=9500)
        assert page.locator("#newYear .myScore").is_visible()
        assert page.locator("#house .reunion").count() == 7
        assert page.evaluate('''() => {
            const roof = document.querySelector('#top > svg').getBoundingClientRect()
            const door = document.querySelector('#entry').getBoundingClientRect()
            return roof.top > 0 && door.bottom <= innerHeight && door.bottom > roof.bottom
        }''')

    check_house()
    day(25)
    rows = page.locator(".row14")
    assert not page.locator("#box").get_by_text("Ход назад").count()
    rows.nth(3).tap()
    rows.nth(0).tap()
    assert page.evaluate("game.steps") == [1, 3, 2, 0]
    rows.nth(1).drag_to(rows.nth(3))
    forecast(25)
    done(25)
    assert page.evaluate("state.runs[0].n") == 2

    day(26)
    price()
    solutions = page.evaluate("() => coldPath(game.s)")
    assert solutions
    tap(f"pick{solutions[0][0]}")
    page.locator("#shelf .stepHere").first.tap()
    assert page.evaluate("game.moves.length") == 1
    tap("unSlide")
    assert page.evaluate("game.moves.length") == 0
    for i, d in solutions:
        tap(f"pick{i}")
        tap(f"dir{d}")
    page.wait_for_function("""() => document.querySelector('#box .graphic') ||
        [...document.querySelectorAll('#box button')].some(b=>b.innerText.includes('11,6'))""")
    price()
    done(26)
    assert page.locator(".billMatch").count() == 1
    assert page.locator(".billTotal strong").inner_text().replace("\u00a0"," ") == "11 600 ₽"
    assert not page.locator(".billEstimate").count()
    tap("close")
    # Find this chapter's hidden cat and verify that the photo has been added.
    cat = page.locator('[data-side][aria-label*="Мандарин"]')
    if cat.count():
        cat.scroll_into_view_if_needed()
        cat.tap()
        page.wait_for_function("() => state.cats.includes(1)")
        tap("home")

    day(27)
    tap("city_0")
    tap("city_1")
    page.reload(wait_until="domcontentloaded")
    assert page.evaluate("game.picks") == [0, 1]
    tap("city_2")
    tap("city_3")
    assert page.evaluate("game.picks.length") == 3
    tap("city_check")
    assert page.evaluate("game.correct") == 2
    shares = page.locator(".city-reveal .city-column").evaluate_all(
        "(els)=>els.map(x=>parseFloat(x.style.getPropertyValue('--share')))")
    assert len(shares) == 5
    assert all(abs(q-z/1047*100)<0.001 for q,z in zip(shares,[1047,397,315,111,84]))
    done(27)
    page.locator('[data-duel="toggle"]').tap()
    telegram = page.locator('.duelLinks a').get_attribute('href')
    from urllib.parse import parse_qs, urlsplit
    invitation = parse_qs(urlsplit(telegram).query)
    assert urlsplit(telegram).hostname == 't.me'
    assert parse_qs(urlsplit(invitation['url'][0]).query) == {'day': ['27'], 'duel': ['67']}
    if args.downloads:
        with page.expect_download() as downloaded:
            page.locator('[data-duel="story"]').tap()
        assert downloaded.value.suggested_filename == 'NSD-27-story.png'
        image_header = downloaded.value.path().read_bytes()[:24]
        assert int.from_bytes(image_header[16:20], 'big') == 1080
        assert int.from_bytes(image_header[20:24], 'big') == 1920
    page.locator('.dataFull > summary').tap()
    page.locator('.dataFull .graphic').wait_for(state='visible')
    tap("close")
    assert page.locator(".new-deco").count() == 1

    day(28)
    # Identify the shuffled rows from the plotted daylight, independently of game.order.
    bands = page.locator("#box .sunRow .sunBand")
    daylight = bands.evaluate_all("""rows => rows.map(row => {
        const segment = row.querySelector('.sunDay')
        return segment ? Math.round(parseFloat(segment.style.width) * 14.4) : 0
    })""")
    assert sorted(daylight) == [0, 240, 423], daylight
    cities = {0: "Мурманск", 240: "Архангельск", 423: "Москва"}
    confirm = page.locator("#box .sunCheck")
    assert confirm.is_disabled()
    for row, minutes in enumerate(daylight):
        page.locator('#box .sunChoice').filter(has_text=cities[minutes]).tap()
        page.locator(f'#box .sunRow[data-row="{row}"]').tap()
    assert confirm.is_enabled()
    for _ in range(2):
        page.locator('#box .sunRow[data-row="0"]').tap()
        page.locator('#box .sunRow[data-row="1"]').tap()
        assert page.locator('#box .sunRow[data-filled="true"]').count() == 3
    confirm.tap()
    done(28)
    assert page.evaluate("state.runs[3].accuracy") == 100

    day(29)
    for selector, target in (("#frostHigh", 5), ("#frostLow", -38)):
        slider = page.locator(selector)
        delta = target - int(slider.get_attribute("aria-valuenow"))
        for _ in range(abs(delta)):
            slider.press("ArrowUp" if delta > 0 else "ArrowDown")
        assert slider.get_attribute("aria-valuenow") == str(target)
    page.locator("#frostCheck").tap()
    done(29)
    assert page.evaluate("state.runs[4].accuracy") == 100

    day(30)
    # Save the draft, reopen the same deep link and finish without resetting.
    tap("pet")
    assert page.locator("#mew").inner_text() == "Я залезу."
    page.locator("#treeMore").tap()
    hill = page.locator("#treeHill")
    assert hill.get_attribute("aria-valuenow") == "19"
    for w, h in ((args.height, args.width), (args.width, args.height)):
        page.set_viewport_size(dict(width=w, height=h))
        page.wait_for_function("w => innerWidth === w", arg=w)
        assert hill.get_attribute("aria-valuenow") == "19"
        check_layout(f"30-rotated-{w}")
    page.reload(wait_until="domcontentloaded")
    page.wait_for_selector("#treeHill")
    assert hill.get_attribute("aria-valuenow") == "19", "Tree height was not restored"
    hill.press("End")
    assert hill.get_attribute("aria-valuenow") == "40"
    for _ in range(13):
        hill.press("ArrowDown")
    assert hill.get_attribute("aria-valuenow") == "27"
    page.locator("#treeConfirm").tap()
    done(30)
    assert page.evaluate("state.runs[5].accuracy") == 100

    day(31)
    page.locator('#midnightGrid [data-window="37"]').tap()
    assert page.locator("#midnightGrid").get_attribute("aria-valuenow") == "37"
    assert page.locator("#midnightGrid .is-lit").count() == 37
    page.locator("#midnightConfirm").tap()
    done(31)
    assert page.evaluate("state.runs[6].accuracy") == 100
    clock = page.locator("#midnightHour")
    assert clock.input_value() == "8"
    # Each step has its own cumulative percentage, including the first fraction of 1%.
    for step, lit in enumerate([0,1,3,5,7,15,17,31,37,99,100]):
        clock.fill(str(step))
        assert page.locator(".hoursHouse .is-lit").count() == lit
        assert page.locator(".hoursNow b").inner_text() == f"{(15+step)%24:02d}:00"
    clock.fill("8")
    assert page.locator(".hoursShare").inner_text() == "36,96%"
    assert page.evaluate("state.runs[6].guess") == 37
    # The first visit to the roof must not require the movie or a manual click on a star.
    page.locator('#box [data-act="close"]').filter(has_text="К дому").tap()
    check_fireworks()
    if args.images:
        page.screenshot(path=str(Path.cwd().joinpath(f"week-{args.width}-31-fireworks.png")))
    if not args.reduce:
        page.locator("#encore").tap()
        page.locator("#finishScene").tap()
        page.wait_for_selector("#newYear:not([hidden])")
    page.locator("#filmReplay").tap()
    assert not page.locator(".wideShot").count()
    for i in range(1,7):
        page.wait_for_selector("#box .movie13")
        page.locator(f'#box .primary[data-cmd="movie{i}"]').tap()
    tap("fire")
    page.locator("#launch13").tap()
    page.wait_for_selector("#box .party13")
    check_layout("31-party")
    if args.downloads:
        with page.expect_download() as downloaded:
            tap("postcard13")
        assert downloaded.value.suggested_filename.endswith(".png")
        assert downloaded.value.path().stat().st_size > 10000
    tap("fire")
    check_fireworks()
    page.locator("#menuToggle").tap()
    page.locator("#week").tap()
    tap("summary")
    page.wait_for_selector("#box .sum11")
    assert page.locator("#box .entry11").count() == 7
    assert page.evaluate("persona.get()?.total") == 651
    assert page.locator("#house .earnedTrim, #house .new-deco").count() == 7
    check_layout("summary")
    if args.downloads:
        with page.expect_download() as downloaded:
            page.locator('[data-persona="save"]').tap()
        header = downloaded.value.path().read_bytes()[:24]
        assert int.from_bytes(header[16:20], 'big') == 1080
        assert int.from_bytes(header[20:24], 'big') == 1920
    # Compare only the scores passed deliberately in the invitation.
    url = url_for_day(args.url, 27) + "&duel=80&chain=25.67.100"
    page.goto(url, wait_until='domcontentloaded')
    page.wait_for_selector('.relayGraph')
    assert page.locator('.relayGraph .them').count() == 4
    assert page.locator('.relayGraph .you').count() == 1
    page.locator('[data-duel="toggle"]').tap()
    link = parse_qs(urlsplit(page.locator('.duelLinks a').get_attribute('href')).query)['url'][0]
    assert parse_qs(urlsplit(link).query) == {'day':['27'],'duel':['67'],'chain':['25.67.100.80']}
    check_layout("relay")
    print("PASS: 25, 26, 27, 28, 29, 30, 31, film, roof, fireworks, totals", flush=True)


if __name__ == "__main__":
    cli = argparse.ArgumentParser()
    cli.add_argument("url", nargs="?", default="http://127.0.0.1:8000/")
    cli.add_argument("--width", type=int, default=390)
    cli.add_argument("--height", type=int, default=844)
    cli.add_argument("--reduce", action="store_true")
    cli.add_argument("--images", action="store_true")
    cli.add_argument("--downloads", action="store_true")
    args = cli.parse_args()
    with sync_playwright() as browser_api:
        phone_context(browser_api, args.width, args.height, args.reduce, lambda p: play(p, args))
