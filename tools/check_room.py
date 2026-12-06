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


def quote_caption(line):
    def stamp(seconds):
        tenths = int(seconds * 10 + 0.5)
        minutes, remainder = divmod(tenths, 600)
        return f"{minutes}:{remainder // 10:02d}.{remainder % 10}"

    return f'{QUOTE_LABEL} · {line["scene"]}（{line["source"]} {stamp(line["start"])}–{stamp(line["end"])}）'


def check_bubble(page, line):
    bubble = page.locator(".dialogue-bubble")
    expect(bubble.locator("p")).to_have_text(line["text"])
    expect(bubble.locator("p")).to_have_attribute("aria-label", line["text"])
    expect(bubble.locator(".quote-source")).to_have_text(quote_caption(line))
    return bubble


def check_wrapping(bubble):
    assert bubble.evaluate("""bubble => {
      const bounds = bubble.getBoundingClientRect();
      const stage = bubble.closest('.stage').getBoundingClientRect();
      const paragraph = bubble.querySelector('p');
      for (const box of [paragraph, bubble]) {
        if (['auto', 'scroll'].includes(getComputedStyle(box).overflowY)) box.scrollTop = box.scrollHeight;
      }
      const text = paragraph.querySelector('[aria-hidden]').firstChild;
      const range = document.createRange();
      range.selectNodeContents(bubble.querySelector('.dialogue-meta > span:first-child'));
      const speakerLines = range.getClientRects().length;
      range.selectNodeContents(text);
      const lines = [...range.getClientRects()];
      const last = lines.at(-1);
      return speakerLines === 1 && bounds.top >= stage.top - 1 && bounds.bottom <= stage.bottom + 1 &&
        bounds.left >= 0 && bounds.right <= innerWidth + 1 &&
        lines.every(r => r.left >= bounds.left - 1 && r.right <= bounds.right + 1) &&
        last.top >= bounds.top - 1 && last.bottom <= bounds.bottom + 1 &&
        (innerWidth > 375 || new Set(lines.map(r => r.top)).size > 1);
    }"""), "The long quote must wrap on a phone and remain readable to its last line"


def check_phone_scroll(page, transcript, reply_selector):
    if page.viewport_size["width"] > 375:
        return
    assert transcript.evaluate("""(box, selector) => {
      if (!['scroll', 'auto'].includes(getComputedStyle(box).overflowY)) return false;
      box.scrollTop = 0;
      box.scrollTop = box.scrollHeight;
      const lastReply = [...box.querySelectorAll(selector)].at(-1);
      const text = lastReply.lastChild;
      const lastCharacter = document.createRange();
      lastCharacter.setStart(text, text.length - 1);
      lastCharacter.setEnd(text, text.length);
      const tail = lastCharacter.getBoundingClientRect();
      const bounds = box.getBoundingClientRect();
      return box.scrollTop > 0 && box.scrollWidth <= box.clientWidth + 1 &&
        Math.abs(box.scrollHeight - box.scrollTop - box.clientHeight) <= 1 &&
        tail.top >= bounds.top - 1 && tail.bottom <= bounds.bottom + 1 &&
        tail.left >= bounds.left - 1 && tail.right <= bounds.right + 1;
    }""", reply_selector), "The phone transcript must scroll to the last character"


def quotations(page):
    room_labels(page)
    lines = json.loads((ROOT / "room/video-lines.json").read_bytes())
    first, _, guest_seats = lines[:3]
    assert [line["id"] for line in lines[:3]] == ["memory-v04", "memory-v06-b", "memory-v11"]
    assert quote_caption(guest_seats).endswith("（V11 0:24.5–0:34.8）")
    longest = max(lines, key=lambda line: len(line["text"]))
    history_reply = page.locator(".chat-message.assistant").last
    for line in lines + [first]:
        page.get_by_role("button", name=QUOTE_LABEL, exact=True).click()
        expect(history_reply.locator("p")).to_have_text(line["text"])
        expect(history_reply.locator("small")).to_have_text(quote_caption(line))
        bubble = check_bubble(page, line)
        if line == longest:
            check_wrapping(bubble)
    check_phone_scroll(page, page.locator(".chat-history"), ".chat-message.assistant p")
    legacy_reply = send(page, "動画のセリフ")
    expect(legacy_reply.locator("p")).to_have_text(lines[1]["text"])
    expect(legacy_reply.locator("small")).to_have_text(quote_caption(lines[1]))
    reply = send(page, "関係者席の思い出")
    expect(reply.locator("p")).to_have_text(guest_seats["text"])
    expect(reply.locator("small")).to_have_text(quote_caption(guest_seats))
    expect(send(page, "こんにちは").locator("small")).to_contain_text("創作")
    expect(page.locator(".dialogue-meta small")).to_have_count(0)
    page.reload(wait_until="domcontentloaded")
    page.get_by_role("button", name="特典会モード", exact=True).click()
    dialog = page.get_by_role("dialog")
    dialog.get_by_role("checkbox", name="れおなの声を再生").uncheck()
    dialog.get_by_role("radio", name="30秒").check()
    dialog.get_by_role("button", name="30秒で開始").click()
    field = dialog.get_by_role("textbox", name="特典会のメッセージ")
    reunion = next(line for line in lines if line["source"] == "V10")
    exchanges = dialog.locator(".meet-exchange")
    prompts = [(QUOTE_LABEL, line) for line in lines[:3]]
    prompts.extend([("関係者席の思い出", guest_seats), ("久しぶりのチェキ会", reunion)])
    for index, (prompt, line) in enumerate(prompts, 1):
        field.fill(prompt)
        field.press("Enter")
        expect(exchanges).to_have_count(index)
        meet_reply = exchanges.last.locator("p").last
        expect(meet_reply.locator("b")).to_have_text(quote_caption(line))
        expect(meet_reply.locator("span")).to_have_text(line["text"])
    check_phone_scroll(page, dialog.locator(".meet-transcript"), ".meet-exchange p:last-child span")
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
    for prompt, wanted in [("おはよう", daily[1]["lines"][0])] + [(QUOTE_LABEL, q["text"]) for q in quotes]:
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
    lines = json.loads((ROOT / "room/video-lines.json").read_bytes())
    check_wrapping(check_bubble(page, lines[0]))
    field.fill("久しぶりのチェキ会")
    field.press("Enter")
    reunion = next(line for line in lines if line["source"] == "V10")
    check_wrapping(check_bubble(page, reunion))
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
