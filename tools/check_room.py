"""Exercise the exported room in Chrome. Requires Python Playwright and Chrome."""
import argparse
from contextlib import contextmanager
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
import re
from threading import Thread
from urllib.parse import unquote, urlsplit

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
PREFIX = "/reona-room/"


@contextmanager
def preview():
    class Handler(SimpleHTTPRequestHandler):
        def log_message(self, *args):
            pass

        def translate_path(self, path):
            route = unquote(urlsplit(path).path)
            candidate = (ROOT / route[len(PREFIX):]).resolve()
            if route.startswith(PREFIX) and candidate.is_relative_to(ROOT):
                return str(candidate)
            return str(ROOT / ".missing")

    with ThreadingHTTPServer(("127.0.0.1", 0), partial(Handler, directory=str(ROOT))) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            yield f"http://127.0.0.1:{server.server_port}{PREFIX}"
        finally:
            server.shutdown()


def choose(page, key):
    select = page.get_by_role("combobox", name="れおなの衣装")
    if select.is_visible():
        select.select_option(key)
    else:
        page.locator(f'.outfit-switch input[value="{key}"]').check()


def wardrobes(page):
    outfits = json.loads((ROOT / "room/outfits.json").read_bytes())
    avatar = page.locator(".character-canvas")
    for key, item in outfits.items():
        choose(page, key)
        expect(avatar).to_have_attribute("aria-label", re.compile(item["label"] + "のれおな"), timeout=35000)
        page.locator(".emotion-grid button").filter(has_text="手を振る").click()
        expect(avatar).to_have_attribute("aria-label", re.compile(item["label"] + "のれおな・手を振る"))
        page.wait_for_function("key => localStorage.getItem('reona-room.outfit') === key", arg=key)
        page.reload(wait_until="domcontentloaded")
        expect(avatar).to_have_attribute("aria-label", re.compile(item["label"] + "のれおな"), timeout=35000)
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")


def send(page, words):
    page.get_by_role("textbox", name="キャラクターへのメッセージ").fill(words)
    page.get_by_role("button", name="メッセージを送る").click()
    return page.locator(".chat-message.assistant").last


def originals(page):
    topics = json.loads((ROOT / "room/original-dialogue.json").read_bytes())
    prompts = ["こんにちは", "おはよう", "ただいま", "お腹すいた", "パンがいい", "ご飯にする", "行ってきます",
               "チェキ撮ろう", "れおなちゃんかわいい", "雨の日", "今日は誕生日", "セーラー服似合う"]
    for topic, words in zip(topics, prompts, strict=True):
        for expected in topic["lines"]:
            message = send(page, words)
            expect(message.locator("p")).to_have_text(expected)
            expect(message.locator("small")).to_contain_text("創作")
        expect(send(page, words).locator("p")).to_have_text(topic["lines"][0])
    previous = send(page, "不安だから話を聞いて").inner_text()
    assert "聞くよ" in previous
    assert "手を振る" in (send(page, "手を振って") and page.locator(".character-canvas").get_attribute("aria-label"))


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("unit", choices=["wardrobe", "originals"])
    args = parser.parse_args()
    with preview() as url, sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome", headless=True)
        for width in [375, 1280]:
            ctx = browser.new_context(viewport={"width": width, "height": 850}, locale="ja-JP", reduced_motion="reduce")
            page = ctx.new_page()
            errors = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
            page.on("response", lambda response: errors.append(response.url) if response.status >= 400 else None)
            page.goto(url, wait_until="domcontentloaded")
            expect(page.locator(".character-canvas")).to_have_attribute("aria-label", re.compile("ブレザーのれおな"), timeout=35000)
            {"wardrobe": wardrobes, "originals": originals}[args.unit](page)
            assert not errors, errors
            print(args.unit, width, "PASS", flush=True)
            ctx.close()
        browser.close()


if __name__ == "__main__":
    main()
