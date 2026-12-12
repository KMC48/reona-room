"""Check the visitor's own memory through the public conversation controls."""
import json
import re

from playwright.sync_api import expect, sync_playwright

from preview_room import preview, ROOT


def personal_conversation(browser, url):
    voice = json.loads((ROOT / "voice/index.json").read_bytes())
    cues = json.loads((ROOT / "room/memory-lines.json").read_bytes())
    for width, height, is_phone in [(390, 844, True), (1280, 850, False)]:
        with browser.new_context(viewport={"width": width, "height": height}, is_mobile=is_phone,
                                 has_touch=is_phone, locale="ja-JP", reduced_motion="reduce") as context:
            page = context.new_page()
            errors = []
            page.on("pageerror", lambda exc: errors.append(str(exc)))
            page.goto(url)
            page.locator(".portrait-window[aria-busy=false]").wait_for(timeout=35000)
            start = page.get_by_role("button", name="れおなに話しかける", exact=True)
            field = page.get_by_role("textbox", name="キャラクターへのメッセージ")
            finish = page.get_by_role("button", name="会話を終える", exact=True)
            replies = page.locator(".chat-message.assistant")
            bubble = page.locator(".dialogue-bubble")
            invite = page.get_by_role("button", name="思い出をひとつ話したい", exact=True)

            def send(text):
                field.fill(text)
                field.press("Enter")
                expect(page.locator(".chat-message.user").last.locator("p")).to_have_text(text)
                return replies.last.locator("p")

            def end():
                finish.click()
                expect(page.locator(".chat-message")).to_have_count(0)
                expect(field).to_be_visible()
                expect(field).to_have_value("")

            def expect_personal(detail):
                expect(replies.last.locator("p")).to_contain_text(detail)
                expect(bubble.locator("p")).to_contain_text(detail)
                expect(bubble.locator(".memory-excerpt")).to_contain_text(detail)
                expect(bubble.locator(".quote-source")).to_have_count(0)
                expect(replies.last.locator("small")).not_to_contain_text(
                    re.compile("チェキメッセージ|動画メッセージ"))

            # It should be possible to identify and operate the first action without scrolling.
            expect(start).to_have_count(0)
            if is_phone:
                assert bubble.bounding_box()["height"] < 100, "The phone greeting bubble should stay small"
            expect(field).to_be_visible()
            assert field.evaluate("""button => {
              const r = button.getBoundingClientRect();
              return r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth &&
                button.contains(document.elementFromPoint(r.x+r.width/2, r.y+r.height/2));
            }"""), "The first action should be visible and unobstructed"
            expect(page.locator(".control-panel > .conversation-section").first).to_be_visible()
            assert page.locator(".control-panel").evaluate("""panel => {
              const names = [...panel.children].map(el => el.classList);
              const position = name => names.findIndex(classes => classes.contains(name));
              return position('conversation-section') === 0 &&
                position('memory-section') > 0 && position('emotion-section') === -1;
            }""")
            expect(page.locator(".stage .focus-expression-toggle")).to_have_attribute("aria-expanded", "false")
            field.click()
            expect(field).to_be_focused()
            for label in ["思い出をひとつ話したい", "会えなくてさみしい", "今日はちょっと聞いて"]:
                expect(page.get_by_role("button", name=label, exact=True)).to_be_visible()

            invite.click()
            expect(replies.last.locator("p")).to_contain_text(re.compile("覚えて|思い出|場面|聞かせて"))
            if is_phone:
                page.set_viewport_size({"width": width, "height": 425})
            send("最後の特典会で赤いペンライトを持って写真を撮ったこと")
            expect_personal("赤いペンライト")
            if is_phone:
                for node in (field, bubble):
                    rect = node.bounding_box()
                    assert rect and 0 <= rect["y"] <= rect["y"] + rect["height"] <= 426
                page.set_viewport_size({"width": width, "height": height})
            expect(send("おはよう")).not_to_contain_text("赤いペンライト")
            send("また寂しくなった")
            expect_personal("赤いペンライト")

            for storage in ["localStorage", "sessionStorage"]:
                assert "赤いペンライト" not in page.evaluate(f"JSON.stringify({storage})")
            field.fill("書きかけのメッセージ")
            end()
            expect(page.locator("body")).not_to_contain_text("赤いペンライト")
            field.click()
            expect(send("また寂しくなった")).not_to_contain_text("赤いペンライト")
            end()

            # A visitor can tell a story directly, and it remains separate from archival quotes.
            field.click()
            page.evaluate("""() => {
              window.testVoices = [{name:'Cloud Japanese', lang:'ja-JP', localService:false}];
              window.testSpeech = [];
              window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
              speechSynthesis.getVoices = () => testVoices;
              speechSynthesis.speak = item => testSpeech.push([item.text,item.voice?.name]);
              const play = HTMLMediaElement.prototype.play;
              window.clips = [];
              HTMLMediaElement.prototype.play = function() {
                this.addEventListener('playing', () => clips.push(this.currentSrc.split('/').pop()), {once:true});
                return play.call(this);
              };
            }""")
            sound = page.locator(".stage-voice")
            sound.click()

            def recorded(*keys):
                file_names = [voice[cues[k]]["file"] for k in keys]
                page.wait_for_function("files=>files.includes(window.clips.at(-1))", arg=file_names, timeout=12000)
                expect(bubble.locator(".waveform")).to_be_visible()
                expect(page.locator(".stage-top .voice-note")).to_have_count(0)
                assert not page.evaluate("testSpeech.length")
                page.evaluate("clips.length=0")

            send("最後のライブで青いタオルを振ったのが思い出だよ")
            expect_personal("青いタオル")
            recorded("prompt")
            page.evaluate("testVoices.push({name:'Local Japanese',lang:'ja-JP',localService:true})")
            expect(send("おやすみ")).not_to_contain_text("青いタオル")
            send("また寂しくなった")
            expect_personal("青いタオル")
            recorded("again", "together")
            send("二階席だったよ")
            expect_personal("二階席")
            recorded("scene")
            send("何色だったっけ？")
            expect_personal("青いタオル")
            recorded("detail")
            sound.click()
            expect(bubble.locator(".waveform")).to_have_count(0)
            sound.click()
            recorded("detail")
            send("また寂しくなった")
            expect_personal("二階席")
            recorded("stay")
            sound.click()
            page.get_by_role("button", name="動画メッセージ", exact=True).click()
            expect(bubble.locator(".quote-source")).to_contain_text("動画メッセージ")
            expect(bubble.locator("p")).not_to_contain_text("青いタオル")
            end()

            field.click()
            loss = send("引退しちゃって寂しい").inner_text()
            assert re.search("覚えて|会いた|会え|思い出|場面|寂し|さみし", loss), loss
            send("最後のライブで銀のリボンを受け取ったこと")
            expect_personal("銀のリボン")
            end()
            field.click()
            expect(send("最近ずっと寂しい")).not_to_have_text(loss)
            expect(send("高校を卒業したよ")).not_to_have_text(loss)
            end()

            field.click()
            invite.click()
            send("今日は話すだけ")
            send("水色の帽子にしようかな")
            expect(send("また寂しくなった")).not_to_contain_text("水色の帽子")
            end()

            field.click()
            invite.click()
            expect(send("最後のライブを思い出して、もう消えたい")).to_contain_text("傷つけ")
            expect(bubble.get_by_role("link", name=re.compile("相談先"))).to_be_visible()
            expect(send("今は大丈夫")).not_to_contain_text("最後のライブ")
            end()
            expect(bubble.get_by_role("link", name=re.compile("相談先"))).to_have_count(0)

            # Text that resembles markup is still just text in the transcript.
            field.click()
            invite.click()
            marked = "写真に<b>虹の旗</b>が写っていたこと"
            send(marked)
            expect(page.locator(".chat-message.user").last.locator("b")).to_have_count(0)
            expect(replies.last.locator("b")).to_have_count(0)
            expect(bubble.locator("b")).to_have_count(0)
            page.reload()
            expect(field).to_be_visible()
            expect(page.locator(".chat-message")).to_have_count(0)
            expect(page.locator("body")).not_to_contain_text("虹の旗")
            # An incident should not be read back, stored as an archival quote,
            # or sent to a device voice even if media playback is unavailable.
            page.evaluate("""() => {
              window.testSpeech = [];
              window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
              speechSynthesis.getVoices=()=>[{name:"Local Japanese",lang:"ja-JP",localService:true}];
              speechSynthesis.speak=x=>testSpeech.push(x.text);
              window.Audio=undefined;
            }""")
            invite.click()
            expect(send("この前、怖い思いをした")).to_have_text(cues["gentle"])
            expect(bubble.locator(".memory-excerpt")).to_have_count(0)
            sound.click()
            expect(page.locator(".stage-top .voice-note")).to_contain_text("字幕")
            expect(bubble.locator(".waveform")).to_have_count(0)
            assert not page.evaluate("testSpeech.length")
            end()
            assert not errors, errors
        print(f"Personal conversation {width}x{height} PASS", flush=True)


if __name__ == "__main__":
    with preview() as room_url, sync_playwright() as playwright:
        chrome = playwright.chromium.launch(channel="chrome", headless=True)
        personal_conversation(chrome, room_url)
        chrome.close()
