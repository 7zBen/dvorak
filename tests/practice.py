"""Run against the local static server using Python Playwright and Chromium."""

from shutil import which

from playwright.sync_api import sync_playwright


def check_lessons(page):
    allowed = {" "}
    samples = page.evaluate("lessons.slice(0, 8).map(lesson => lesson[2])")
    for number, (sample, new) in enumerate(
        zip(samples, ["aoeuidhtns", "", "yfg", "crl", "pjk", "mwv", "bxqz", ""], strict=True), 1
    ):
        allowed.update(new)
        assert not set(sample) - allowed, (number, set(sample) - allowed)
        assert set(new) <= set(sample), (number, set(new) - set(sample))


def check_hints(page, uk):
    # Group by finger independently of the app's physical row calculations.
    groups = [
        ("Left pinky", "`1'a;" + ("\\" if uk else ""), "¬!@A:|" if uk else '~!"A:'),
        ("Left ring", "2,oq", '"<OQ' if uk else "@<OQ"),
        ("Left middle", "3.ej", "£>EJ" if uk else "#>EJ"),
        ("Left index", "45pyuikx", "$%PYUIKX"),
        ("Right index", "67fgdhbm", "^&FGDHBM"),
        ("Right middle", "8ctw", "*CTW"),
        ("Right ring", "9rnv", "(RNV"),
        ("Right pinky", "0[]l/=s-z" + ("#" if uk else "\\"), "){}L?+S_Z" + ("~" if uk else "|")),
    ]
    expected = {" ": "Either thumb"}
    for finger, plain, shifted in groups:
        shift = "Right" if finger.startswith("Left") else "Left"
        for char in plain:
            expected[char] = finger + " finger"
        for char in shifted:
            expected[char] = shift + " Shift + " + finger.lower() + " finger"
    actual = page.evaluate("Object.fromEntries(hints)")
    assert actual == expected, actual.items() ^ expected.items()
    assert page.locator("#cue").is_visible()
    page.keyboard.type("the")
    assert page.inner_text("#cue") == "Either thumb"
    page.keyboard.press("Escape")


def check_mobile(page):
    page.goto("http://localhost:8080/")
    assert page.locator("#cue").is_hidden()
    page.tap("#typing")
    page.keyboard.insert_text("x")
    assert page.inner_text("#mobileCue") == "Try t again"
    page.keyboard.insert_text("t")
    assert page.inner_text("#mobileCue").startswith("1 /")
    page.tap("#settings")
    assert page.locator("#hints").is_hidden()


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=which("chromium"))
    desktop = browser.new_page()
    desktop.goto("http://localhost:8080/")
    check_lessons(desktop)
    check_hints(desktop, uk=True)
    desktop.click("#settings")
    desktop.select_option("#layoutChoice", "us")
    desktop.click("#close")
    check_hints(desktop, uk=False)
    for width in (390, 844):
        check_mobile(browser.new_page(is_mobile=True, has_touch=True,
                                      viewport={"width": width, "height": 800}))
    browser.close()
    print("Lesson progression, UK and US finger assignments and mobile cues passed.")
