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


def check_keyboard(page):
    assert page.locator("#board").is_visible()
    assert page.locator("#board button, #board [tabindex]").count() == 0
    page.locator("#board").click(force=True)
    assert page.evaluate("pos === 0 && errors === 0")
    page.click("#settings")
    page.check("#simulate")
    page.click("#close")
    for key, letter in zip("kjd", "THE", strict=True):
        target = page.locator("#board .active")
        assert target.inner_text() == letter
        assert target.get_attribute("data-qwerty") == key.upper()
        page.keyboard.press(key)
    assert page.locator("#board .active").inner_text() == "Space"
    page.keyboard.press("Escape")
    for layout in ("us", "uk"):
        page.click("#settings")
        page.select_option("#layoutChoice", layout)
        page.click("#close")
        assert page.locator("#board .thumb").all_text_contents() == ["Space"]
        assert page.evaluate("""() => {
          const pinkies = ["CapsLock", "Tab", "ShiftLeft", "ShiftRight", "Enter", "Backspace"];
          if (state.layout === "uk") pinkies.push("EnterTop");
          const colour = code => getComputedStyle(keycaps.get(code)).backgroundColor;
          return pinkies.every(code => colour(code) === colour("KeyA")) &&
            colour("Space") !== colour("CapsLock") && colour("Space") !== colour("Ctrl");
        }""")
        assert page.evaluate("""() => [...physical].every(([code, key]) => {
          highlightKey(key.upper);
          const side = hints.get(key.upper).split(" ")[0];
          return keycaps.get(code).textContent === key.upper &&
            keycaps.get(code).classList.contains("active") &&
            keycaps.get("Shift" + side).classList.contains("active");
        })""")
    page.click("#settings")
    page.uncheck("#showKeyboard")
    page.reload()
    assert page.locator("#keyboardGuide").is_hidden()
    page.keyboard.type("kjd")
    assert page.evaluate("pos === 3")


def check_mobile_course(page):
    page.evaluate("""() => {
        state.lesson = 11;
        state.misses = {"\u0060": 8, "£": 7, "3": 6, ";": 5, "t": 1};
        state.results = [{i: 10, accuracy: 99, wpm: 42, date: Date.now()}];
        save();
    }""")
    page.reload()
    assert page.inner_text("#title") == "Speed run"
    assert page.text_content("#label") == "Lesson 11"
    assert page.evaluate("state.results[0].i === 10 && state.results[0].wpm === 42")
    assert page.evaluate("weakKeys()") == ["t"]
    page.tap("#lessons")
    assert page.locator(".item").count() == 13
    assert page.locator('[data-index="10"], [data-index="11"]').count() == 0
    page.tap('[data-index="9"]')
    page.evaluate("() => { for (const c of text) type(c); }")
    assert page.inner_text("#next") == "Next · Speed run"
    page.tap("#next")
    assert page.inner_text("#title") == "Speed run"
    assert page.evaluate("""() => {
        state.misses.t = 10;
        return course.every(({id}) => {
            start(id);
            return /^[a-zA-Z .,?!']+$/.test(text);
        });
    }""")


def check_mobile(page):
    page.goto("http://localhost:8080/")
    page.evaluate("state.simulate = true; save()")
    page.reload()
    page.keyboard.press("t")
    assert page.evaluate("pos === 1 && errors === 0 && state.simulate")
    page.keyboard.press("Escape")
    assert page.locator("#keyboardGuide").is_hidden()
    assert page.locator("#board .key").count() == 0
    assert page.locator("#cue").is_hidden()
    page.tap("#typing")
    page.keyboard.insert_text("x")
    assert page.inner_text("#mobileCue") == "Try t again"
    page.keyboard.insert_text("t")
    assert page.inner_text("#mobileCue").startswith("1 /")
    original = page.viewport_size
    page.set_viewport_size({"width": original["width"], "height": 180})
    page.wait_for_function("""() => {
      const box = document.querySelector(".card").getBoundingClientRect();
      return box.top >= 0 && box.bottom <= innerHeight;
    }""")
    assert page.evaluate("""() => {
      for (const ch of text.slice(1, -1)) {
        type(ch);
        const r = chars[pos].getBoundingClientRect();
        const box = $("exercise").getBoundingClientRect();
        if (r.top < box.top - 1 || r.bottom > box.bottom + 1) return false;
      }
      return true;
    }""")
    page.set_viewport_size(original)
    page.tap("#restart")
    page.keyboard.insert_text("t")
    page.tap("#guide")
    page.wait_for_selector("#instructions")
    assert page.url.endswith("#how-it-works")
    assert not page.locator("dialog").is_visible()
    page.tap("#setup")
    assert page.locator("#layoutChoice").is_visible()
    page.tap("#close")
    page.tap("#resume")
    assert page.inner_text("#mobileCue").startswith("1 /")
    page.tap("#settings")
    assert page.locator("#hints").is_hidden()
    assert page.locator("#simulate").count() == 0
    assert "QWERTY" not in page.inner_text("#content")
    page.tap("#close")
    check_mobile_course(page)


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=which("chromium"))
    desktop = browser.new_page()
    desktop.goto("http://localhost:8080/")
    check_lessons(desktop)
    assert desktop.evaluate("course.length === 15 && course[11].name === 'Symbols'")
    check_hints(desktop, uk=True)
    desktop.click("#settings")
    desktop.select_option("#layoutChoice", "us")
    desktop.click("#close")
    check_hints(desktop, uk=False)
    check_keyboard(desktop)
    for width in (390, 844):
        check_mobile(browser.new_page(is_mobile=True, has_touch=True,
                                      viewport={"width": width, "height": 800}))
    browser.close()
    print("Lesson progression, UK and US finger assignments and mobile cues passed.")
