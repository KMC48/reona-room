"""Exercise gaze, blinking and hair follow-through in the local room."""
import argparse

from playwright.sync_api import sync_playwright
from preview_room import preview


def observe(route):
    response = route.fetch()
    code = response.text()
    marker = 'motion.follow(eg,b,K,b-w,ee.emotion,phraseLevel);'
    assert code.count(marker) == 1
    # Observe the actual pose sent to either renderer, only in this test.
    code = code.replace(marker, marker + """
      (window.framesSeen ??= []).push({
        time:b, dx, dy, aim:S, blink:en(0), reduced:et, mesh:!!c,
        turn:eg.turn, nod:eg.nod, hair:eg.hair, lean:eg.bodyRoll
      });
    """)
    route.fulfill(response=response, body=code)


def check(browser, url, canvas_only):
    with browser.new_context(viewport={"width": 393, "height": 671}, has_touch=True,
                             is_mobile=True, locale="ja-JP", reduced_motion="no-preference") as context:
        page = context.new_page()
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        if canvas_only:
            page.add_init_script("""const context = HTMLCanvasElement.prototype.getContext;
                HTMLCanvasElement.prototype.getContext = function(kind, ...args) {
                  return kind === "webgl" ? null : context.call(this, kind, ...args);
                };""")
        page.route("**/chunks/app/page-*.js", observe)
        page.goto(url)
        page.locator(".portrait-window[aria-busy=false]").wait_for()
        page.wait_for_function("window.framesSeen?.at(-1)?.time > 3.15")
        idle = page.evaluate("framesSeen")
        assert any(0 < f['blink'] < 1 for f in idle) and max(f['blink'] for f in idle) > .65
        assert min(f['dx'] for f in idle) == 0 and max(f['dx'] for f in idle) > 1
        assert max(f['lean'] for f in idle) - min(f['lean'] for f in idle) > .003
        assert not canvas_only or not any(f['mesh'] for f in idle)
        face = page.locator(".character-canvas")
        box = face.bounding_box()
        page.evaluate("framesSeen.length = 0")
        face.tap(position={"x": box["width"] * .14, "y": box["height"] * .37})
        page.wait_for_function("framesSeen.some(f=>f.dx < -1)")
        page.wait_for_function("framesSeen.at(-1).time > framesSeen.find(f=>f.dx < -1).time + 1.55")
        samples = page.evaluate("framesSeen")
        first = next(f for f in samples if f['dx'] < -1)
        assert first['dx'] / 3.5 < first['aim'], first
        assert min(f['aim'] for f in samples) < -.45
        assert abs(samples[-1]['aim']) < .03 and samples[-1]['dx'] == 0
        assert max(f['hair'] for f in samples) - min(f['hair'] for f in samples) > 2
        assert all(abs(f['hair']) < 12 and abs(f['turn']) < 18 and abs(f['nod']) < 19 for f in samples)
        page.emulate_media(reduced_motion="reduce")
        page.wait_for_function("framesSeen.at(-1).reduced")
        page.evaluate("framesSeen.length=0")
        face.tap(position={"x": box["width"] * .85, "y": box["height"] * .37})
        page.wait_for_function("framesSeen.some(f=>f.reduced)")
        assert page.evaluate("framesSeen.every(f=>!f.blink && !f.dx && !f.dy && !f.aim)")
        assert not errors, errors
        print("Mesh" if idle[-1]["mesh"] else "Canvas", "idle, tap, gaze, hair, reduced motion PASS", flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--webkit", action="store_true")
    args = parser.parse_args()
    with preview() as address, sync_playwright() as pw:
        browser = pw.webkit.launch() if args.webkit else pw.chromium.launch(channel="chrome")
        check(browser, address, False)
        check(browser, address, True)
        browser.close()
