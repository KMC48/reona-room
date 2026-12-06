"""Exercise the exported room in Chrome. Requires Python Playwright and Chrome."""
import argparse
import json
from pathlib import Path
import re

from playwright.sync_api import expect, sync_playwright
from preview_room import preview

ROOT = Path(__file__).resolve().parents[1]
QUOTE_LABEL = "特典会でもらった言葉"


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


def room_labels(page):
    expect(page.get_by_role("heading", name="表情を選択", exact=True)).to_be_visible()
    expect(page.get_by_role("button", name=QUOTE_LABEL, exact=True)).to_be_visible()
    expect(page.get_by_role("button", name="動画のセリフ", exact=True)).to_have_count(0)
    note = page.locator(".connection-note")
    expect(note).to_contain_text(re.compile("制作者が特典会で受け取った動画を書き起こし"))
    expect(note).to_contain_text("ほかのセリフは創作です")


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
    send(page, "手を振って")
    expect(page.locator(".character-canvas")).to_have_attribute("aria-label", re.compile("手を振る"))


def quotations(page):
    room_labels(page)
    lines = json.loads((ROOT / "room/video-lines.json").read_bytes())
    for line in lines + [lines[0]]:
        page.get_by_role("button", name=QUOTE_LABEL, exact=True).click()
        expect(page.locator(".chat-message.assistant p").last).to_have_text(line["text"])
        source = QUOTE_LABEL + " · " + line["source"]
        expect(page.locator(".chat-message.assistant small").last).to_contain_text(source)
        expect(page.locator(".dialogue-meta small")).to_contain_text(source)
    legacy_reply = send(page, "動画のセリフ")
    expect(legacy_reply.locator("p")).to_have_text(lines[1]["text"])
    expect(legacy_reply.locator("small")).to_contain_text(QUOTE_LABEL + " · " + lines[1]["source"])
    reply = send(page, "いつも応援してる")
    expect(reply.locator("p")).to_have_text("いつもありがとう。")
    expect(send(page, "こんにちは").locator("small")).to_contain_text("創作")
    expect(page.locator(".dialogue-meta small")).to_have_count(0)
    page.get_by_role("button", name="特典会モード", exact=True).click()
    dialog = page.get_by_role("dialog")
    dialog.get_by_role("checkbox", name="れおなの声を再生").uncheck()
    dialog.get_by_role("radio", name="30秒").check()
    dialog.get_by_role("button", name="30秒で開始").click()
    field = dialog.get_by_role("textbox", name="特典会のメッセージ")
    field.fill("プレゼントどうぞ")
    field.press("Enter")
    expect(dialog.locator(".meet-exchange").last).to_contain_text(QUOTE_LABEL + " · V01")
    expect(dialog.locator(".meet-exchange").last).to_contain_text("いいの？")
    field.fill("初めまして")
    field.press("Enter")
    expect(dialog.locator(".meet-exchange").last).to_contain_text("れおな · 創作")
    dialog.get_by_role("button", name="ここで終了").click()
    dialog.get_by_role("button", name="特典会モードを閉じる").click()


def voice(page):
    bank = json.loads((ROOT / "voice/index.json").read_bytes())
    daily = json.loads((ROOT / "room/original-dialogue.json").read_bytes())
    quotes = json.loads((ROOT / "room/video-lines.json").read_bytes())
    texts = [s for t in daily for s in t["lines"]] + [q["text"] for q in quotes]
    texts.append("ここは、れおなをイメージしたお部屋だよ。気になるセリフがあったら、話しかけてみてね。")
    rows = [bank[text] for text in texts]
    assert all(min(r["envelope"]) >= 0 and max(r["envelope"]) > 20 for r in rows)
    page.evaluate("""async rows => {
      const decoder = new AudioContext();
      try {
        for (const {file, duration, envelope} of rows) {
          const response = await fetch('voice/' + file);
          if (!response.ok) throw Error(file);
          const buffer = await decoder.decodeAudioData(await response.arrayBuffer());
          if (Math.abs(buffer.duration - duration) > .09 || Math.abs(envelope.length * .04 - duration) > .09)
            throw Error('Voice/animation duration mismatch: ' + file);
        }
      } finally { await decoder.close(); }
    }""", rows)
    page.evaluate("""() => {
      const play = HTMLMediaElement.prototype.play;
      window.playedClips = [];
      HTMLMediaElement.prototype.play = function() {
        this.addEventListener('playing', () => window.playedClips.push(this.currentSrc), {once:true});
        return play.call(this);
      };
    }""")
    page.locator("#voice-toggle").click()
    for prompt, wanted in [("おはよう", daily[1]["lines"][0]), ("動画のセリフ", quotes[0]["text"])]:
        expect(send(page, prompt).locator("p")).to_have_text(wanted)
        page.wait_for_function("file => window.playedClips.some(url=>url.endsWith('/'+file))", arg=bank[wanted]["file"])
    page.locator("#voice-toggle").click()


def room_controls(page):
    page.get_by_role("button", name="キャラクターを大きく表示").click()
    assert page.locator(".stage-top").evaluate("""bar => {
      const visible = [...bar.querySelectorAll(':scope > fieldset, :scope > button, .room-display-trigger')]
        .filter(el => el.getClientRects().length).map(el => el.getBoundingClientRect()).sort((a,b) => a.left-b.left);
      return visible.every((r,i) => r.left >= 0 && r.right <= innerWidth+1 && (!i || visible[i-1].right <= r.left+1));
    }"""), "The expanded wardrobe and controls overlap"
    page.get_by_role("button", name="全画面表示にする").click()
    expect(page.get_by_role("button", name="全画面表示を終了")).to_be_visible()
    assert page.evaluate("!!document.fullscreenElement")
    page.get_by_role("button", name="音声をオンにする").click()
    page.get_by_role("button", name="音声をオフにする").click()
    settings = page.get_by_role("button", name="背景設定")
    settings.click()
    expect(page.get_by_role("radio", name="標準", exact=True)).to_be_checked()
    for label, key in [("月夜の部屋","rui"),("ピンクのドレッサー","kanon"),("夕暮れの部屋","iroha"),("ライブハウスの舞台裏","rena")]:
        page.get_by_role("radio", name=label, exact=True).check()
        expect(page.locator(".stage")).to_have_attribute("data-room-scene", key)
    page.get_by_role("checkbox", name="拡大時の表情ボタンを表示").uncheck()
    expect(page.locator(".focus-controls")).to_be_hidden()
    page.get_by_role("checkbox", name="拡大時の表情ボタンを表示").check()
    expect(page.locator(".focus-controls")).to_be_visible()
    page.get_by_role("button", name="キャラクターのみ表示", exact=True).click()
    expect(page.locator(".dialogue-bubble")).to_be_hidden()
    page.get_by_role("button", name="キャラクターのみの表示を終了").click()
    field = page.get_by_role("textbox", name="キャラクターへのメッセージ")
    field.fill(QUOTE_LABEL)
    field.press("Enter")
    expect(page.locator(".dialogue-meta small")).to_contain_text(QUOTE_LABEL + " · V10")
    choose(page, "stage")
    expect(page.locator(".character-canvas")).to_have_attribute("aria-label", re.compile("ステージ衣装"))
    field.fill("アンコール！")
    field.press("Enter")
    expect(page.get_by_role("button", name="ステージ笑顔", exact=True)).to_have_attribute("aria-pressed", "true")
    page.get_by_role("button", name="全画面表示を終了").click()
    if page.get_by_role("button", name="通常表示に戻す").is_visible():
        page.get_by_role("button", name="通常表示に戻す").click()
    expect(page.get_by_role("heading", name="ひとこと会話")).to_be_visible()


def main():
    parser = argparse.ArgumentParser()
    checks = {"wardrobe": wardrobes, "originals": originals, "quotations": quotations, "voice": voice, "controls": room_controls}
    parser.add_argument("unit", choices=[*checks, "all"])
    args = parser.parse_args()
    with preview() as url, sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome", headless=True)
        if args.unit == "all":
            initial = browser.new_context(java_script_enabled=False)
            page = initial.new_page()
            page.goto(url)
            assert page.locator(".outfit-switch option").all_text_contents() == ["ブレザー", "ステージ衣装", "セーラー服", "メイド服"]
            room_labels(page)
            initial.close()
            print("Initial HTML PASS", flush=True)
        for width in ([320, 375, 1280] if args.unit == "all" else [375, 1280]):
            ctx = browser.new_context(viewport={"width": width, "height": 850}, locale="ja-JP", reduced_motion="reduce")
            page = ctx.new_page()
            errors = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
            page.on("response", lambda response: errors.append(response.url) if response.status >= 400 else None)
            for unit in (checks if args.unit == "all" else [args.unit]):
                page.goto(url, wait_until="domcontentloaded")
                expect(page.get_by_role("button", name="特典会モード", exact=True)).to_be_enabled(timeout=35000)
                checks[unit](page)
                print(unit, width, "PASS", flush=True)
            assert not errors, errors
            ctx.close()
        browser.close()


if __name__ == "__main__":
    main()
