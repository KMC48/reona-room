"""Run the animated paths with real MP3s. The test observes a local browser only."""
import json
import re
from pathlib import Path
from playwright.sync_api import expect, sync_playwright
from check_room import choose, choose_expression
from preview_room import preview, ROOT


def observe(route):
    # Expose just a few scalar values in the test page, never in shipped files.
    response = route.fetch()
    code = response.text()
    anchor = 'phraseGesture(eg,ee.emotion,b-w,phraseLevel);'
    assert code.count(anchor) == 1
    code = code.replace(anchor, anchor + """
      (window.motionSamples ??= []).push([ee.emotion, gaze, Math.round(lipSpread), eg.lift, ee.clock.current?.vowels?.length ?? 0]);
    """)
    route.fulfill(response=response, body=code)


def test():
    with preview() as url, sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome")
        page = browser.new_page(viewport={"width": 1280, "height": 900},
                                locale="ja-JP", reduced_motion="no-preference")
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        page.on("response", lambda r: errors.append(r.url) if r.status >= 400 else None)
        page.route("**/chunks/app/page-*.js", observe)
        page.goto(url)
        page.locator(".portrait-window[aria-busy=false]").wait_for()
        page.evaluate("""() => {
            const start=HTMLMediaElement.prototype.play;
            HTMLMediaElement.prototype.play=function() {
              this.addEventListener("playing",()=>window.playing=this.currentSrc,{once:true});
              return start.call(this);
            };
        }""")
        page.locator(".stage-voice").click()
        page.get_by_role("combobox", name="髪型", exact=True).select_option("short")
        face = page.locator(".character-canvas")
        expect(face).to_have_attribute("aria-label", re.compile("ショート"))
        field = page.get_by_role("textbox", name="キャラクターへのメッセージ")
        field.fill("髪切った？")
        field.press("Enter")
        last = page.locator(".chat-message.assistant p").last
        expect(last).to_contain_text("内巻き")
        voice = json.loads((ROOT / "voice/index.json").read_bytes())[last.inner_text()]
        page.wait_for_function("file=>window.playing?.endsWith('/'+file)", arg=voice["file"])
        page.wait_for_function("""() => motionSamples.some(s=>s[0]==='shy'&&s[1]===5)
            && motionSamples.slice(-1)[0][1]===0""", timeout=9000)
        samples = [s for s in page.evaluate("motionSamples") if s[0] == 'shy' and s[4] == len(voice["vowels"])]
        widths = set(s[2] for s in samples)
        assert len(widths) >= 2, (widths, samples[-4:])
        print("Recorded speech, lip widths, gaze return PASS", sorted(widths), flush=True)
        choose(page, "stage")
        expect(face).to_have_attribute("aria-label", re.compile("ステージ衣装"))
        settings = page.get_by_role("button", name="背景選択", exact=True)
        settings.click()
        page.get_by_role("radio", name="タワレコ", exact=True).check()
        page.get_by_role("radio", name="暖色照明", exact=True).check()
        settings.click()
        expect(face).to_have_css("filter", re.compile("sepia"))
        choose_expression(page, "ステージ笑顔")
        page.wait_for_function("() => motionSamples.some(s=>s[0]==='stageSmile'&&s[3]>3)", timeout=6000)
        choose_expression(page, "ステージ笑顔")
        page.wait_for_function("() => motionSamples.some(s=>s[0]==='stageSmileClosed'&&s[3]>3)", timeout=6000)
        page.emulate_media(reduced_motion="reduce")
        page.evaluate("window.motionSamples=[]")
        choose_expression(page, "手を振る")
        page.wait_for_function("() => motionSamples.filter(s=>s[0]==='wave').length>=5")
        assert page.evaluate("motionSamples.filter(s=>s[0]==='wave').every(s=>s[2]===0&&s[3]===0)")
        assert not errors, errors
        print("Both stage poses, warm light, reduced motion PASS")
        browser.close()


if __name__ == "__main__":
    test()
