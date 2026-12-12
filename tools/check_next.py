"""Exercise connected replies through the same input and archive buttons used on Pages."""
import json
import sys
from pathlib import Path
from playwright.sync_api import expect, sync_playwright
from preview_room import ROOT, preview

lines = json.loads((ROOT / "room/next-lines.json").read_bytes())


def check(browser, url, width):
    with browser.new_context(viewport={"width": width, "height": 844}, locale="ja-JP",
                             is_mobile=width < 600, has_touch=width < 600, reduced_motion="reduce") as context:
        page = context.new_page()
        errors = []
        page.on("pageerror", lambda err: errors.append(str(err)))
        page.on("response", lambda res: errors.append((res.url, res.status)) if res.status >= 400 else None)
        page.goto(url)
        page.locator(".portrait-window[aria-busy=false]").wait_for()
        expect(page.locator(".version-link")).to_have_count(0)
        if width < 600:
            assert page.evaluate("""() => {
              const box = s => document.querySelector('.conversation-section > ' + s).getBoundingClientRect();
              return box('.suggestions').bottom <= box('.chat-form').top && document.body.scrollWidth <= innerWidth;
            }""")
        field = page.get_by_role("textbox", name="キャラクターへのメッセージ")
        last = page.locator(".chat-message.assistant").last

        def send(input_text, expected):
            field.fill(input_text)
            field.press("Enter")
            expect(page.locator(".chat-message.user p").last).to_have_text(input_text)
            answer = last.locator("p").inner_text()
            if expected in lines:
                assert answer in lines[expected][1:], (input_text, expected, answer)
                expect(last.locator("small")).to_contain_text("創作")
            else:
                assert expected in answer, (input_text, expected, answer)
            assert "用意された言葉" not in answer

        def clear():
            page.get_by_role("button", name="会話を終える", exact=True).click()
            expect(page.locator(".chat-message")).to_have_count(0)

        send("お腹すいた", "北極")
        expect(page.locator(".conversation-section > .suggestions button").first).to_have_text("一杯が限界かな")
        send("一杯が限界かな", "oneBowl")
        send("どうぞ", "sharing")
        send("そんなに食べられるの？", "boast")
        clear()
        send("ロングとショート、どっちが好き？", "hairChoice")
        send("ショート派", "shortOther")
        clear()
        page.get_by_role("combobox", name="髪型", exact=True).select_option("short")
        send("ショートにしたんだね", "hairShort")
        send("似合ってる", "detail")
        send("ロングとショート、どっちが好き？", "hairChoice")
        send("どっちも！", "both")
        clear()
        page.get_by_role("combobox", name="髪型", exact=True).select_option("twintails")
        page.get_by_role("combobox", name="衣装", exact=True).select_option("tshirt")
        send("ツインテール似合ってる！", "detail")
        send("そのＴシャツかわいい", "どこが好き")
        send("ピンクのイラスト", "detail")
        clear()
        page.get_by_role("button", name="チェキメッセージ", exact=True).click()
        expect(last.locator("small")).to_contain_text("2019年3月9日")
        page.get_by_role("button", name="作ったよ！", exact=True).click()
        expect(last.locator("p")).to_have_text(lines["virtual"][1])
        expect(last.locator("small")).to_contain_text("創作")
        send("時間かかったけどね", "virtualTime")
        send("声が一番大変だった", "virtualVoice")
        clear()
        page.get_by_role("button", name="動画メッセージ", exact=True).click()
        expect(last.locator("small")).to_contain_text("動画メッセージ")
        send("僕も好きだよ", "fanLove")
        clear()
        send("初めて行った武道館で、赤いペンライトを振ったよ", "武道館")
        send("二階席のいちばん後ろだったんだ", "二階席")
        send("どこに座ってたか覚えてる？", "二階席のいちばん後ろ")
        send("何色だったっけ？", "赤いペンライト")
        send("また寂しくなった", "二階席")
        send("さっきの話を忘れて", "また話したく")
        send("どこに座ってたか覚えてる？", "retry")
        assert "二階席" not in page.evaluate("JSON.stringify([localStorage,sessionStorage])")
        clear()
        send("思い出をひとつ話したい", "どんな場面")
        send("最後の特典会で一緒にチェキを撮ったよ", "その一枚")
        send("嬉しかったけど、帰りの電車で泣いちゃった", "cryTrain")
        send("また寂しくなった", "帰りに涙")
        clear()
        send("思い出をひとつ話したい", "どんな場面")
        send("TIFで一緒にチェキを撮ったよ", "その一枚")
        link = page.locator(".linked-quote")
        expect(link).to_contain_text("TIFでの思い出")
        expect(page.locator(".memory-reading")).to_have_count(0)
        link.click()
        expect(last.locator("small")).to_contain_text("チェキメッセージ")
        expect(last.locator("p")).to_contain_text("TIFには")
        send("あっという間だったね", "longTime")
        clear()
        expect(link).to_have_count(0)
        send("思い出をひとつ話したい", "どんな場面")
        send("受験の勉強中に特典会で励ましてくれたよ", "そのときのこと")
        expect(link).to_contain_text("動画メッセージ")
        link.click()
        expect(last.locator("small")).to_contain_text("勉強や仕事")
        send("合格したよ！", "study")
        clear()
        send("お腹すいた", "北極")
        send("一杯も無理、もう消えたい", "傷つけ")
        expect(page.locator(".dialogue-bubble a")).to_be_visible()
        clear()
        send("作ったよ！", "retry")
        assert not errors, errors
        print(f"Continuations, memory, mood and reset at {width}px PASS", flush=True)


def run(url):
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome")
        for width in [320, 390, 1280]:
            check(browser, url, width)
        browser.close()


if __name__ == "__main__":
    if len(sys.argv) > 1:
        run(sys.argv[1])
    else:
        with preview() as address:
            run(address)
