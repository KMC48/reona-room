"""Test phone controls, keyboard-independent layout and blocked fullscreen requests."""
import argparse
from urllib.parse import urljoin

from playwright.sync_api import expect, sync_playwright

from preview_room import preview
from room_target import TITLE


def check(browser, url, width, height, mode):
    with browser.new_context(viewport={"width": width, "height": height}, is_mobile=True,
                             has_touch=True, locale="ja-JP", reduced_motion="reduce") as context:
        page = context.new_page()
        errors = []
        page.on("pageerror", lambda err: errors.append(str(err)))
        if mode == "denied":
            page.add_init_script("""Object.defineProperty(document, "fullscreenEnabled", {value:true});
            Element.prototype.requestFullscreen = async function() {
              throw new TypeError("Fullscreen not allowed")
            };""")
        else:
            page.add_init_script("""
              Object.defineProperty(document, "fullscreenEnabled", {value:false});
              Object.defineProperty(navigator, "userAgent", {value:"iPhone"});
            """)
            if mode == "standalone":
                page.add_init_script('Object.defineProperty(navigator, "standalone", {value:true});')
        page.goto(url)
        page.locator(".portrait-window[aria-busy=false]").wait_for(timeout=35000)
        manifest = page.locator('link[rel=manifest]').evaluate("link => link.href")
        info = context.request.get(manifest).json()
        assert info["display"] == "standalone"
        assert info["name"] == info["short_name"] == TITLE
        expect(page).to_have_title(TITLE)
        expect(page.locator(".wordmark > span:last-child")).to_have_text(TITLE)
        assert urljoin(manifest, info["start_url"]) == urljoin(manifest, info["scope"]) == page.url

        def toolbar(count):
            assert page.locator(".stage-top").evaluate("""(bar, count) => {
              const bounds = bar.getBoundingClientRect();
              const boxes = [...bar.querySelectorAll("button")].filter(el => el.getClientRects().length)
                .map(el => el.getBoundingClientRect());
              return boxes.length === count && boxes.every((box,i) => box.top >= bounds.top &&
                box.bottom <= bounds.bottom && box.width >= 40 && box.height >= 40 &&
                box.right <= bounds.right+1 && (!i || boxes[i-1].right <= box.left));
            }""", count)

        toolbar(4)
        assert page.evaluate("""() => {
          const box = selector => document.querySelector(selector).getBoundingClientRect();
          const stage = box(".stage"), bubble = box(".dialogue-bubble");
          const choices = box(".conversation-section > .suggestions"), input = box(".conversation-section .chat-form");
          return stage.height >= innerHeight*.57 && bubble.height <= stage.height*.20 &&
            choices.bottom <= input.top && input.bottom <= innerHeight && document.body.scrollWidth <= innerWidth;
        }""")
        settings = page.get_by_role("button", name="見た目", exact=True)
        settings.tap()
        drawer = page.locator(".room-display-popup")
        close_looks = page.get_by_role("button", name="見た目を閉じる")

        def check_preview():
            expect(close_looks).to_be_visible()
            # WebKit can update hit testing a frame after the input dock disappears.
            page.wait_for_function("""() => {
              const d = document.querySelector(".room-display-popup");
              const rect = d.getBoundingClientRect(), stage = d.closest(".stage").getBoundingClientRect();
              const room = d.closest(".room");
              const controls = d.querySelectorAll(".scene-step, .room-scene-option input:checked, :scope > button");
              const reachable = [...controls].every(control => {
                const b = control.getBoundingClientRect();
                return control.contains(document.elementFromPoint(b.left + b.width/2, b.bottom - 6));
              });
              if (!reachable || rect.bottom > innerHeight) return false;
              if (room.classList.contains("room-focus")) return true;
              const trigger = room.querySelector(".room-display-trigger").getBoundingClientRect();
              const chat = room.querySelector(".conversation-section");
              return rect.left >= stage.left && rect.right <= stage.right && rect.bottom <= stage.bottom &&
                (trigger.bottom <= rect.top || trigger.right <= rect.left) &&
                rect.bottom <= chat.getBoundingClientRect().top &&
                rect.bottom <= chat.querySelector(".suggestions").getBoundingClientRect().top;
            }""", timeout=5000)
            assert drawer.evaluate("""d => {
              const rect = d.getBoundingClientRect(), canvas = d.closest(".stage").querySelector("canvas");
              const c = canvas.getBoundingClientRect(), scale = Math.min(c.width / 1100, (c.height - 40) / 1120);
              const x = c.left + c.width/2, chin = c.top + 24 + 445*scale;
              const row = d.querySelector(".room-scene-grid").getBoundingClientRect();
              const selected = d.querySelector(".room-scene-grid input:checked").getBoundingClientRect();
              return d.scrollWidth <= d.clientWidth+1 && d.scrollHeight <= d.clientHeight+1 &&
                (rect.left > x || rect.top > chin) && document.elementFromPoint(x,chin) === canvas &&
                selected.left >= row.left-1 && selected.right <= row.right+1;
            }"""), "Keep the face, selected thumbnail and all controls visible"

        check_preview()
        prev = page.get_by_role("button", name="前の背景")
        next_scene = page.get_by_role("button", name="次の背景")
        prev.tap()
        expect(page.locator(".stage")).to_have_attribute("data-room-scene", "rena")
        check_preview()
        next_scene.tap()
        expect(page.get_by_role("radio", name="標準")).to_be_checked()
        next_scene.tap()
        expect(page.get_by_role("radio", name="青照明")).to_be_visible()
        check_preview()
        for name, value in [("衣装", "tshirt"), ("髪型", "short")]:
            picker = page.get_by_role("combobox", name=name, exact=True)
            expect(picker).to_be_visible()
            picker.select_option(value)
        page.get_by_role("radio", name="TIF", exact=True).check()
        expect(page.locator(".stage")).to_have_attribute("data-room-scene", "tif")
        page.locator(".portrait-window[aria-busy=false]").wait_for(timeout=35000)
        expect(page.locator(".character-canvas")).to_have_attribute("aria-label", "ショートヘア、Tシャツのれおな・いつもの")
        check_preview()
        close_looks.tap()
        expect(drawer).to_be_hidden()
        before = page.locator(".dialogue-bubble p").text_content()
        hide = page.get_by_role("button", name="メッセージを隠す")
        restore = page.get_by_role("button", name="メッセージを表示", exact=True)
        hide.tap()
        expect(page.locator(".dialogue-bubble")).to_be_hidden()
        restore.tap()
        assert page.locator(".dialogue-bubble p").text_content() == before
        page.locator(".focus-expression-toggle").tap()
        page.get_by_role("button", name="表情を閉じる").tap()
        expect(page.locator(".focus-controls")).to_be_hidden()
        page.locator(".stage-expand").tap()
        toolbar(4 if mode == "standalone" else 5)
        settings.tap()
        check_preview()
        close_looks.tap()
        hide.tap()
        restore.tap()
        caption = page.locator(".dialogue-bubble p").text_content()
        if mode != "standalone":
            screen = page.locator(".stage-screen:not(.stage-voice)")
            expect(screen).to_have_accessible_name("全画面表示の方法" if mode == "unsupported" else "全画面表示にする")
            screen.tap()
            help_box = page.get_by_role("dialog")
            expect(help_box).to_be_visible()
            expect(help_box).to_contain_text("ホーム画面に追加")
            if mode == "unsupported":
                expect(help_box).to_contain_text("Safari")
                help_box.get_by_role("button", name="閉じる").tap()
            else:
                page.keyboard.press("Escape")
            expect(help_box).to_be_hidden()
            expect(page.locator(".room-focus")).to_be_visible()
            assert page.locator(".dialogue-bubble p").text_content() == caption
        assert page.locator(".focus-interactions").evaluate("""bar => {
          const r = s => bar.querySelector(s).getBoundingClientRect();
          return r(".focus-memory-toggle").right + 4 <= r(".chat-form").left &&
            r(".chat-form").right <= innerWidth && r("input").width > 100;
        }""")
        page.locator(".focus-memory-toggle").tap()
        expect(page.locator(".focus-memory-list")).to_be_visible()
        page.get_by_role("button", name="特典会でもらった言葉を閉じる").tap()
        expect(page.locator(".focus-memory-list")).to_be_hidden()
        hide.tap()
        page.locator(".focus-memory-toggle").tap()
        page.locator(".focus-memory-list").get_by_role("button", name="動画メッセージ").tap()
        expect(page.locator(".dialogue-bubble .quote-source")).to_be_visible()
        page.locator(".stage-expand").tap()
        expect(page.locator(".room-focus")).to_have_count(0)
        # Check an active conversation, then the pinned suggestions after tapping an empty input.
        settings.tap()
        check_preview()
        close_looks.tap()
        expect(drawer).to_be_hidden()
        page.get_by_role("button", name="会話を終える").tap()
        expect(page.locator(".dialogue-bubble[data-greeting]")).to_be_visible()
        page.locator(".conversation-section .chat-form input").tap()
        expect(page.locator(".conversation-section[data-starters-open]")).to_be_visible()
        settings.tap()
        check_preview()
        page.set_viewport_size({"width": height, "height": width})
        expect(page.locator(".room")).to_have_attribute("data-chat-viewport", "short")
        check_preview()
        close_looks.tap()
        expect(page.locator(".conversation-section .chat-form")).to_be_visible()
        assert not errors, errors
        print(f"{width}x{height} {mode} PASS", flush=True)


def run(url, webkit):
    with sync_playwright() as pw:
        browser = pw.webkit.launch() if webkit else pw.chromium.launch(channel="chrome")
        for dims in [(393, 654, "unsupported"), (320, 568, "denied"), (390, 844, "standalone")]:
            check(browser, url, *dims)
        browser.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("url", nargs="?")
    parser.add_argument("--webkit", action="store_true")
    args = parser.parse_args()
    if args.url:
        run(args.url, args.webkit)
    else:
        with preview() as address:
            run(address, args.webkit)
