"""Exercise the exported room in Chrome. Requires Python Playwright and Chrome."""
import argparse
from datetime import date
import json
from pathlib import Path
import re

from playwright.sync_api import expect, sync_playwright
from preview_room import preview
from room_target import ROOM, TITLE
from check_personal_conversation import personal_conversation
from room_display import MEET_MODE_ENABLED

ROOT = Path(__file__).resolve().parents[1]
COLLECTION_HEADING = "特典会でもらった言葉"
QUOTE_LABEL = "動画メッセージ"
CHEKI_LABEL = "チェキメッセージ"
VIDEO_SOURCES = json.loads((ROOT / "room/video-sources.json").read_bytes())


def open_appearance(page):
    trigger = page.locator(".room-display-trigger")
    expect(trigger).to_be_visible()
    if trigger.inner_text() == "見た目" and trigger.get_attribute("aria-expanded") != "true":
        trigger.click()
    return trigger


def choose(page, key, name="衣装"):
    trigger = open_appearance(page)
    page.get_by_role("combobox", name=name, exact=True).select_option(key)
    if trigger.get_attribute("aria-expanded") == "true":
        trigger.click()


def open_expressions(page):
    toggle = page.locator(".stage .focus-expression-toggle")
    if toggle.get_attribute("aria-expanded") != "true":
        toggle.click()
    return page.get_by_role("group", name="表情の選択")


def hairstyles(page):
    open_appearance(page)
    picker = page.get_by_role("combobox", name="髪型", exact=True)
    avatar = page.locator(".character-canvas")
    expect(picker).to_have_value("long")
    expect(picker.locator("option")).to_have_text(["ロング", "ショート", "ツインテール"])
    picker.select_option("short")
    expect(avatar).to_have_attribute("aria-label", re.compile("ショート"), timeout=35000)
    page.add_init_script(r"""(() => {
        const poses = new WeakMap(), draw = CanvasRenderingContext2D.prototype.drawImage;
        CanvasRenderingContext2D.prototype.drawImage = function(source, ...args) {
            const result = draw.call(this, source, ...args);
            if (this.canvas.width === 1024 && this.canvas.height === 3302) {
                if (source instanceof HTMLImageElement && /\/wardrobe\/(short|twintails)\//.test(source.src)) {
                    poses.set(this.canvas, new URL(source.src).pathname.split('/').slice(-2).join('/'));
                } else if (poses.has(source) && args.length === 2 && args[0] === 0 && args[1] === 0) {
                    window.paintedHairPose = poses.get(source);
                }
            }
            return result;
        };
    })()""")
    page.reload(wait_until="domcontentloaded")
    open_appearance(page)
    expect(picker).to_have_value("short")
    for style, label in [("short", "ショートヘア"), ("twintails", "ツインテール")]:
        choose(page, style, "髪型")
        for key, item in json.loads((ROOT / "room/outfits.json").read_bytes()).items():
            choose(page, key)
            prefix = label + "、" + item["label"] + "のれおな・"
            expect(avatar).to_have_attribute("aria-label", re.compile(prefix), timeout=35000)
            for expression, suffix in [("照れる", "-shy"), ("手を振る", "-wave"),
                                       ("ステージ笑顔", "-stage-smile"), ("笑う②", "")]:
                choose_expression(page, expression)
                page.wait_for_function("name => window.paintedHairPose === name",
                                       arg=f"{style}/{key}{suffix}.webp", timeout=35000)
                expect(avatar).to_have_attribute("aria-label", re.compile(re.escape(prefix + expression)))
    choose(page, "tshirt")
    expect(avatar).to_have_attribute("aria-label", re.compile("ツインテール、Tシャツ"), timeout=35000)
    page.reload(wait_until="domcontentloaded")
    open_appearance(page)
    expect(picker).to_have_value("twintails")
    expect(avatar).to_have_attribute("aria-label", re.compile("ツインテール、Tシャツ"), timeout=35000)
    page.get_by_role("button", name="キャラクターを大きく表示").click()
    open_appearance(page)
    expect(picker).to_be_visible()
    picker.select_option("long")
    expect(avatar).to_have_attribute("aria-label", re.compile("ロングヘア、Tシャツのれおな"), timeout=35000)
    page.reload(wait_until="domcontentloaded")
    open_appearance(page)
    expect(picker).to_have_value("long")


def choose_expression(page, label):
    open_expressions(page).get_by_role("button", name=label, exact=True).click()
    expect(page.locator(".focus-expression-toggle")).to_have_attribute("aria-expanded", "false")


def wardrobes(page):
    outfits = json.loads((ROOT / "room/outfits.json").read_bytes())
    avatar = page.locator(".character-canvas")
    for key, item in outfits.items():
        choose(page, key)
        expect(avatar).to_have_attribute("aria-label", re.compile(item["label"] + "のれおな"), timeout=35000)
        choose_expression(page, "手を振る")
        expect(avatar).to_have_attribute("aria-label", re.compile(item["label"] + "のれおな・手を振る"))
        page.wait_for_function("([name, key]) => localStorage.getItem(name) === key", arg=[ROOM + ".outfit", key])
        page.reload(wait_until="domcontentloaded")
        expect(avatar).to_have_attribute("aria-label", re.compile(item["label"] + "のれおな"), timeout=35000)
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")


def maid_ruffle(page):
    choose(page, "maid")
    avatar = page.locator(".character-canvas")
    expect(avatar).to_have_attribute("aria-label", re.compile("メイド服"), timeout=35000)
    page.evaluate((ROOT / "tools/check_maid_ruffle.js").read_text("utf8"))
    page.emulate_media(reduced_motion="no-preference")
    try:
        choose_expression(page, "手を振る")
        page.wait_for_function("maidRuffleCheck.frames >= 36", timeout=35000)
        result = page.evaluate("maidRuffleCheck")
        assert result["worstMean"] < 3, f"Finger gap displaced the white ruffle: {result}"
    finally:
        page.emulate_media(reduced_motion="reduce")


def outfit_poses(page):
    page.locator(".portrait-window[aria-busy='false']").wait_for(timeout=35000)
    # Looking at the body canvas catches a changed face on the wrong arm pose.
    page.evaluate("""() => {
        const original = CanvasRenderingContext2D.prototype.drawImage;
        window.bodyPainting = '';
        CanvasRenderingContext2D.prototype.drawImage = function (image, ...args) {
            const result = original.call(this, image, ...args);
            if (image instanceof HTMLImageElement && this.canvas.width === 1024 &&
                this.canvas.height === 3302 && args.length === 2 && args[0] === 0 && args[1] === 0) {
                window.bodyPainting = new URL(image.src).pathname.split('/').pop();
            }
            return result;
        };
    }""")

    def expect_painting(key, suffix):
        page.wait_for_function("name => window.bodyPainting === name",
                               arg=f"{key}{suffix}.webp", timeout=35000)

    # When run on its own this test starts with the uniform already painted.
    # Move the arms once so the first portrait is drawn after the observer is installed.
    choose_expression(page, "手を振る")
    outfits = json.loads((ROOT / "room/outfits.json").read_bytes())
    for key, outfit in outfits.items():
        choose(page, key)
        expect(page.locator(".character-canvas")).to_have_attribute(
            "aria-label", re.compile(outfit["label"] + "のれおな"), timeout=35000)
        for label, suffix in [("笑う②", ""), ("照れる", "-shy"), ("ステージ笑顔", "-stage-smile"),
                              ("ステージ笑顔", "-stage-smile"),
                              ("手を振る", "-wave"), ("いつもの", "")]:
            choose_expression(page, label)
            expect_painting(key, suffix)
    choose(page, "sailor")
    expect_painting("sailor", "")
    send(page, "照れて")
    expect_painting("sailor", "-shy")
    # Changing outfits keeps the current expression. Choose neutral explicitly instead
    # of relying on the one loading frame before the new outfit's shy pose is ready.
    choose_expression(page, "いつもの")
    expect_painting("sailor", "")
    for key in ("stage2", "stage3", "stage4", "stage"):
        choose(page, key)
        expect_painting(key, "")
        send(page, "アンコール！")
        expect_painting(key, "-stage-smile")
        expect_painting(key, "")
    page.get_by_role("button", name="キャラクターを大きく表示").click()
    rail = page.get_by_role("group", name="表情の選択")
    # The expanded list is folded behind one button and closes after each choice.
    for label, suffix in [("手を振る", "-wave"), ("照れる", "-shy"),
                          ("ステージ笑顔", "-stage-smile"), ("いつもの", "")]:
        page.locator(".focus-expression-toggle").click()
        rail.get_by_role("button", name=label, exact=True).click()
        expect_painting("stage", suffix)


def send(page, words):
    page.get_by_role("textbox", name="キャラクターへのメッセージ").fill(words)
    page.get_by_role("button", name="メッセージを送る").click()
    return page.locator(".chat-message.assistant").last


def room_labels(page):
    expect(page.locator(".stage .focus-expression-toggle")).to_be_visible()
    expect(page.locator(".room-header .voice-row, .room-header .room-audio")).to_have_count(0)
    expect(page.locator(".stage-voice")).to_have_text("")
    expect(page.locator(".stage-voice svg")).to_have_count(1)
    expect(page.locator(".stage-bottom .emotion-tag")).to_have_count(0)
    section = page.get_by_role("region", name=COLLECTION_HEADING, exact=True)
    expect(section.get_by_role("heading", name=COLLECTION_HEADING, exact=True)).to_be_visible()
    expect(section.locator("#memory-heading + .memory-guide")).to_have_text(
        "動画かチェキを選ぶと、メッセージが表示されます。音声がオンのときは、れおなが読み上げます。")
    for label in (QUOTE_LABEL, CHEKI_LABEL):
        expect(section.get_by_role("button", name=label, exact=True)).to_be_visible()
        expect(page.get_by_role("button", name=label, exact=True)).to_have_count(1)
    expect(page.locator(".control-panel > .conversation-section:first-child #conversation-heading")).to_have_text("ひとこと会話")
    expect(page.locator(".conversation-section + .memory-section #memory-heading")).to_have_text(COLLECTION_HEADING)
    expect(page.get_by_role("button", name="れおなに話しかける", exact=True)).to_have_count(0)
    expect(page.locator(".stage-voice")).to_be_visible()
    expect(page).to_have_title(TITLE)
    expect(page.locator(".wordmark > span:last-child")).to_have_text(TITLE)
    expect(page.locator(".wordmark small")).to_have_count(0)
    expect(page.locator(".stage > .character-name")).to_have_count(0)
    expect(page.locator(".dialogue-meta > span:first-child")).to_have_text("れおな")
    expect(page.get_by_role("button", name="特典会モード", exact=True)).to_have_count(int(MEET_MODE_ENABLED))
    expect(page.get_by_role("combobox", name="チェキを選ぶ")).to_have_count(0)
    expect(page.get_by_role("button", name="動画のセリフ", exact=True)).to_have_count(0)
    expect(page.locator("ul.connection-note > li")).to_have_text([
        "「動画メッセージ」は制作者が特典会で受け取った動画の書き起こしです。",
        "「チェキメッセージ」はチェキに書かれた言葉を読みやすく整えたものです。",
        "ひとこと会話や表情のセリフは、SNSや特典会での言葉を参考に創作したものです。",
        "読み上げには本人の声をベースに作った合成音声を使用しています。",
    ])


def originals(page):
    topics = json.loads((ROOT / "room/original-dialogue.json").read_bytes())
    prompts = ["こんにちは", "おはよう", "ただいま", "お腹すいた", "パンがいい", "ご飯にする", "行ってきます",
               "チェキ撮ろう", "れおなちゃんかわいい", "雨の日", "今日は誕生日", "セーラー服似合う",
               "お手紙書いたよ", "辛いもの好き？", "いちご好き？", "好きな髪型は？", "合格したよ",
               "明日テストだよ", "おやすみ", "ペンライト持ってきた", "変なポーズして", "また来るね"]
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


def personal_expressions(page):
    expressions = json.loads((ROOT / "room/expression-dialogue.json").read_bytes())
    labels = {"neutral":"いつもの", "shy":"照れる", "happy":"笑う①", "angry":"むくれる",
              "wave":"手を振る", "cry":"うるうる", "stageSmile":"ステージ笑顔"}
    bubble = page.locator(".dialogue-bubble")
    for emotion, label in labels.items():
        choose_expression(page, label)
        expect(bubble.locator("p")).to_have_text(expressions[emotion][0])
        expect(bubble.locator(".quote-source")).to_have_count(0)
        choose_expression(page, label)
        expect(bubble.locator("p")).not_to_have_text(expressions[emotion][0])


def portrait_tap(page):
    avatar = page.locator(".character-canvas")
    caption = page.locator(".dialogue-bubble p")
    for mode, labels in (
        ("通常", ["いつもの", "照れる", "笑う①", "笑う②", "むくれる", "手を振る", "うるうる"]),
        ("拡大", ["ステージ笑顔", "ステージ笑顔"]),
        ("全画面", ["手を振る"]),
    ):
        if mode == "拡大":
            page.get_by_role("button", name="キャラクターを大きく表示").click()
        if mode == "全画面":
            page.get_by_role("button", name="全画面表示にする").click()
        for label in labels:
            choose_expression(page, label)
            expect(avatar).to_have_attribute("aria-label", re.compile(label))
            pose = avatar.get_attribute("aria-label")
            for _ in range(2):
                previous = caption.inner_text()
                avatar.click()
                expect(caption).not_to_have_text(previous)
                expect(avatar).to_have_attribute("aria-label", pose)


def smile_variants(page):
    normal = open_expressions(page)
    avatar = page.locator(".character-canvas")
    # Sample the composited face sent to both renderers. This also catches an
    # expression whose accessible label changes while its eye or mouth tiles don't.
    page.evaluate("""() => {
        window.facePaint = 0;
        const draw = CanvasRenderingContext2D.prototype.drawImage;
        CanvasRenderingContext2D.prototype.drawImage = function(image, ...args) {
            const result = draw.call(this, image, ...args);
            if (this.canvas.height === 3302 && image instanceof HTMLImageElement &&
                args.length === 2 && args[0] === 0 && args[1] === 0) {
                window.paintedPoseFile = new URL(image.src).pathname.split('/').pop();
            }
            if (image instanceof HTMLCanvasElement && image.width === 280 &&
                image.height === 238 && args.length === 2 && args[0] === 392 && args[1] === 223) {
                window.paintedFace = image;
                window.facePaint++;
            }
            return result;
        };
    }""")

    def select(label, expected):
        serial = page.evaluate("window.facePaint")
        choose_expression(page, label)
        expect(avatar).to_have_attribute("aria-label", re.compile(expected))
        page.wait_for_function("serial => window.facePaint > serial", arg=serial)

    def patch(x, y, w, h):
        # The face blends for up to 135 ms and the compositor runs at 22–30 fps.
        page.wait_for_timeout(220)
        return page.evaluate("""([x,y,w,h]) => {
            const pixels = paintedFace.getContext('2d').getImageData(x,y,w,h).data;
            return Array.from(pixels.filter((_, i) => i % 4 === 1));
        }""", [x, y, w, h])

    expect(normal.get_by_role("button", name=re.compile("ステージ笑顔"))).to_have_count(1)
    select("笑う①", "笑う①")
    original_mouth = patch(105, 175, 73, 40)
    select("笑う②", "笑う②")
    assert original_mouth != patch(105, 175, 73, 40), "The new smile must change the painted mouth"
    stage_eyes = []
    for eyes in ("開け", "閉じ", "開け"):
        select("ステージ笑顔", "ステージ笑顔.*" + eyes)
        page.wait_for_function("window.paintedPoseFile?.endsWith('-stage-smile.webp')")
        stage_eyes.append(patch(29, 52, 80, 46))
    assert stage_eyes[0] != stage_eyes[1] and stage_eyes[0] == stage_eyes[2]
    select("照れる", "照れる")
    select("ステージ笑顔", "ステージ笑顔.*開け")
    expect(page.locator(".focus-expression-toggle")).to_have_accessible_name("表情 · ステージ笑顔")
    page.get_by_role("button", name="キャラクターを大きく表示").click()
    page.get_by_role("button", name="全画面表示にする").click()
    for eyes in ("閉じ", "開け"):
        page.locator(".focus-expression-toggle").click()
        rail = page.get_by_role("group", name="表情の選択")
        stage = rail.get_by_role("button", name="ステージ笑顔", exact=True)
        expect(stage).to_have_count(1)
        expect(stage).to_have_attribute("aria-pressed", "true")
        stage.click()
        expect(avatar).to_have_attribute("aria-label", re.compile("ステージ笑顔.*" + eyes))
    page.get_by_role("button", name="全画面表示を終了").click()
    if page.get_by_role("button", name="通常表示に戻す").is_visible():
        page.get_by_role("button", name="通常表示に戻す").click()
    choose(page, "stage")
    select("いつもの", "いつもの")
    select("ステージ笑顔", "ステージ笑顔.*開け")
    select("ステージ笑顔", "ステージ笑顔.*閉じ")
    send(page, "アンコール！")
    expect(avatar).to_have_attribute("aria-label", re.compile("ステージ笑顔.*開け"))


def support_conversation(page):
    lines = json.loads((ROOT / "room/support-lines.json").read_bytes())
    def reply(words, kind):
        item = send(page, words)
        expect(item.locator("p")).to_have_text(re.compile("|".join(re.escape(s) for s in lines[kind])))
        expect(item.locator("small")).to_contain_text("創作")
    page.emulate_media(reduced_motion="no-preference")
    for words in ["もう消えたい", "いなくなりたい", "生きてる意味ない", "生きている意味がわからない",
                  "し に た い", "チェキ撮ろう。でも消えてしまいたい", "推しが卒業して、きえたい",
                  "私なんかいないほうがいい", "人生を終わらせたい", "生きていくのに疲れた"]:
        reply(words, "check")
    reply("うん", "urgent")
    bubble = page.locator(".dialogue-bubble")
    expect(bubble.locator("p [aria-hidden]")).to_have_text(lines["urgent"][0], timeout=900)
    check_wrapping(bubble)
    page.emulate_media(reduced_motion="reduce")
    reply("友達に連絡できた", "reached")
    reply("生きる意味がない", "check")
    reply("今は大丈夫", "safer")
    reply("昨日から学校のことで悩んでる", "listen")
    reply("部活のことなんだ", "listen")
    expect(send(page, "おやすみ").locator("p")).to_contain_text("おやすみ")
    expect(page.locator(".dialogue-bubble a")).to_have_count(0)
    reply("消えたい", "check")
    reply("今ひとりだよ", "company")
    reply("今は大丈夫", "safer")
    reply("自分を傷つけそう", "urgent")
    reply("今から自殺します", "urgent")
    reply("連絡したけど今は大丈夫じゃない", "urgent")
    reply("もう薬をたくさん飲んだ", "urgent")
    reply("友達が「消えたい」って言ってる", "someone")
    reply("推しが引退してさみしい", "loss")
    reply("もう限界", "overwhelmed")
    for words in ["通知を消したい", "仕事が辛い", "辛いもの好き？", "消えたいわけじゃないけどつらい"]:
        send(page, words)
        expect(page.locator(".dialogue-bubble a")).to_have_count(0)
    choose(page,"stage")
    page.get_by_role("button", name="キャラクターを大きく表示").click()
    field = page.get_by_role("textbox", name="キャラクターへのメッセージ")
    field.fill("アンコール！ でも死にたい")
    field.press("Enter")
    expect(page.locator(".dialogue-bubble a")).to_be_visible()
    expect(page.locator(".dialogue-bubble p")).to_contain_text("傷つけ")
    if not MEET_MODE_ENABLED:
        expect(page.locator(".focus-interactions .meet-trigger")).to_have_count(0)
        return
    page.get_by_role("button", name="特典会モード", exact=True).click()
    dialog = page.get_by_role("dialog")
    dialog.get_by_role("button", name="10秒で開始").click()
    meet_input = dialog.get_by_role("textbox", name="特典会のメッセージ")
    meet_input.fill("もう消えたい")
    meet_input.press("Enter")
    expect(dialog.get_by_role("link", name="相談先を探す（厚生労働省）")).to_be_visible()
    expect(dialog.get_by_role("timer")).to_have_count(0)
    page.clock.install()
    page.clock.fast_forward(12000)
    meet_input.fill("うん")
    meet_input.press("Enter")
    expect(dialog.locator(".meet-exchange").last).to_contain_text("119番")
    dialog.get_by_role("button", name="特典会モードを閉じる").click()
    page.clock.resume()


def message_date(line):
    raw = line.get("date") or VIDEO_SOURCES.get(line["source"], {}).get("recordedOn")
    if not raw:
        return ""
    day = date.fromisoformat(raw)
    return f"{day.year}年{day.month}月{day.day}日"


def quote_caption(line):
    kind = CHEKI_LABEL if line["source"].startswith("C") else QUOTE_LABEL
    day = message_date(line)
    return f'{kind} · {line["scene"]}' + (f"（{day}）" if day else "")


def check_bubble(page, line):
    bubble = page.locator(".dialogue-bubble")
    expect(bubble.locator("p")).to_have_text(line["text"])
    expect(bubble.locator("p")).to_have_attribute("aria-label", line["text"])
    expect(bubble.locator(".quote-source")).to_have_text(quote_caption(line))
    return bubble


def check_collection_item(page, label, line):
    users = page.locator(".chat-message.user").count()
    page.get_by_role("button", name=label, exact=True).click()
    caption = quote_caption(line)
    for component in (page.locator(".memory-reading"), page.locator(".chat-message.assistant").last):
        expect(component.locator("p")).to_have_text(line["text"])
        expect(component.locator("small")).to_have_text(caption)
    # The log keeps the latest 15 entries, so older visitor lines may drop out; none may be added.
    assert page.locator(".chat-message.user").count() <= users, "A collection button must not log words for the visitor"
    if label == CHEKI_LABEL:
        expressions = {"neutral": "いつもの", "happy": "笑う①", "shy": "照れる", "wave": "手を振る"}
        expect(page.locator(".focus-expression-toggle")).to_have_accessible_name("表情 · " + expressions[line["emotion"]])
    return check_bubble(page, line)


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
    cheki = json.loads((ROOT / "room/cheki-lines.json").read_bytes())
    assert len(lines) == 11
    assert len(cheki) == len({line["id"] for line in cheki}) == 79
    first, _, guest_seats = lines[:3]
    assert [line["id"] for line in lines[:3]] == ["memory-v04", "memory-v06-b", "memory-v11"]
    assert quote_caption(guest_seats) == QUOTE_LABEL + " · " + guest_seats["scene"] + "（2022年3月15日）"
    assert VIDEO_SOURCES["V10"]["recordedOn"] == "2020-11-28"
    longest = max(lines, key=lambda line: len(line["text"]))
    for index, card in enumerate(cheki):
        check_collection_item(page, CHEKI_LABEL, card)
        if index < len(lines):
            line = lines[index]
            bubble = check_collection_item(page, QUOTE_LABEL, line)
            if line == longest:
                check_wrapping(bubble)
    check_collection_item(page, CHEKI_LABEL, cheki[0])
    picker = page.get_by_role("combobox", name="チェキを選ぶ", exact=True)
    expect(picker).to_have_value(cheki[0]["source"])
    by_date = sorted(cheki, key=lambda card: (card["date"], card["source"]))
    labels = [message_date(card) + "　" + card["scene"] for card in by_date]
    assert picker.locator("option").all_text_contents() == labels
    assert len(set(labels)) == len(cheki)
    expect(picker.locator("option:checked")).to_have_text("2019年3月9日　バーチャルれおなへのリクエスト")
    same_day = [card for card in by_date if card["date"] == "2017-09-02"]
    assert len(same_day) == 2
    for card in same_day:
        label = message_date(card) + "　" + card["scene"]
        picker.select_option(label=label)
        expect(page.locator(".chat-message.user p").last).to_have_text("チェキ · " + label)
        check_bubble(page, card)
        expect(page.locator(".memory-reading small")).to_have_text(quote_caption(card))
    assert picker.evaluate("el => el.getBoundingClientRect().right <= innerWidth")
    wave_index = next(i for i, card in enumerate(cheki) if card["source"] == "C58")
    picker.select_option("C58")
    check_bubble(page, cheki[wave_index])
    expect(picker).to_have_value("C58")
    expect(page.locator(".focus-expression-toggle")).to_have_accessible_name("表情 · 手を振る")
    check_collection_item(page, QUOTE_LABEL, first)
    expect(picker).to_have_count(0)
    check_collection_item(page, CHEKI_LABEL, cheki[(wave_index + 1) % len(cheki)])
    check_phone_scroll(page, page.locator(".chat-history"), ".chat-message.assistant p")
    # The box keeps every retained message (up to 15), not only the latest 6, for reading back.
    assert page.locator(".chat-history .chat-message").count() > 6
    legacy_reply = send(page, "動画のセリフ")
    expect(legacy_reply.locator("p")).to_have_text(lines[1]["text"])
    expect(legacy_reply.locator("small")).to_have_text(quote_caption(lines[1]))
    old_label = send(page, COLLECTION_HEADING)
    expect(old_label.locator("small")).to_have_text(quote_caption(guest_seats))
    reply = send(page, "関係者席の思い出")
    expect(reply.locator("p")).to_have_text(guest_seats["text"])
    expect(reply.locator("small")).to_have_text(quote_caption(guest_seats))
    video_picker = page.get_by_role("combobox", name="動画を選ぶ", exact=True)
    expect(video_picker).to_have_value(guest_seats["id"])
    ordered = sorted(lines, key=lambda line: (VIDEO_SOURCES[line["source"]].get("recordedOn") or "9999",
                                              line["source"], line["start"]))
    titles = ["　".join(filter(None, [message_date(line), line["scene"]])) for line in ordered]
    assert video_picker.locator("option").all_text_contents() == titles
    assert sum(line["source"] == "V06" for line in ordered) == 2
    draft = page.get_by_role("textbox", name="キャラクターへのメッセージ")
    draft.fill("入力中の文")
    draft.blur()
    for line, title in zip(ordered, titles):
        video_picker.select_option(line["id"])
        expect(video_picker).to_have_value(line["id"])
        expect(page.locator(".chat-message.user p").last).to_have_text("動画 · " + title)
        expect(page.locator(".memory-reading small")).to_have_text(quote_caption(line))
        check_bubble(page, line)
    expect(draft).to_have_value("入力中の文")
    assert video_picker.evaluate("el => el.getBoundingClientRect().right <= innerWidth")
    check_collection_item(page, QUOTE_LABEL, lines[(lines.index(ordered[-1]) + 1) % len(lines)])
    expect(send(page, "こんにちは").locator("small")).to_contain_text("創作")
    expect(page.locator(".dialogue-meta small")).to_have_count(0)
    expect(page.locator(".memory-reading")).to_have_count(0)
    if not MEET_MODE_ENABLED:
        return
    page.reload(wait_until="domcontentloaded")
    page.get_by_role("button", name="特典会モード", exact=True).click()
    dialog = page.get_by_role("dialog")
    dialog.get_by_role("checkbox", name="れおなの声を再生").uncheck()
    dialog.get_by_role("radio", name="30秒").check()
    dialog.get_by_role("button", name="30秒で開始").click()
    field = dialog.get_by_role("textbox", name="特典会のメッセージ")
    reunion = next(line for line in lines if line["source"] == "V10")
    exchanges = dialog.locator(".meet-exchange")
    prompts = [(CHEKI_LABEL, cheki[0]), (QUOTE_LABEL, first), (CHEKI_LABEL, cheki[1]),
               (QUOTE_LABEL, lines[1]), (QUOTE_LABEL, guest_seats)]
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
    meter = page.locator(".dialogue-meta .waveform")
    expect(meter).to_have_count(0)
    bank = json.loads((ROOT / "voice/index.json").read_bytes())
    daily = json.loads((ROOT / "room/original-dialogue.json").read_bytes())
    quotes = json.loads((ROOT / "room/video-lines.json").read_bytes())
    cheki = json.loads((ROOT / "room/cheki-lines.json").read_bytes())
    texts = [s for t in daily for s in t["lines"]] + [q["text"] for q in quotes + cheki]
    expressions = json.loads((ROOT / "room/expression-dialogue.json").read_bytes())
    support = json.loads((ROOT / "room/support-lines.json").read_bytes())
    for collection in (expressions, support):
        texts.extend(text for group in collection.values() for text in group)
    texts.extend(json.loads((ROOT / "room/memory-lines.json").read_bytes()).values())
    texts.append("ここは、れおなをイメージしたお部屋だよ。気になるセリフがあったら、話しかけてみてね。")
    continued = json.loads((ROOT / "room/next-lines.json").read_bytes())
    texts.extend(line for _, *group in continued.values() for line in group)
    assert not set(texts) - bank.keys()
    rows = list(bank.values())
    assert all(len(r["vowels"]) == len(r["envelope"]) and set(r["vowels"]) <= set("aiueon-")
               and r["vowels"].strip("-") for r in rows)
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
      window.playAttempts = 0;
      HTMLMediaElement.prototype.play = function() {
        window.playAttempts++;
        window.lastVoicePlayer = this;
        this.addEventListener('playing', () => window.playedClips.push(this.currentSrc), {once:true});
        return play.call(this);
      };
    }""")
    switch = page.locator(".stage-voice")
    switch.click()
    expect(switch).to_have_attribute("aria-pressed", "true")
    greeting = json.loads((ROOT / "room/memory-lines.json").read_bytes())["opening"]
    page.wait_for_function("file => playedClips.some(url => url.endsWith('/'+file))", arg=bank[greeting]["file"])
    choose_expression(page, "うるうる")
    for action in ("select", "tap", "unmute"):
        if action == "tap":
            page.locator(".character-canvas").click()
        if action == "unmute":
            switch.click()
            switch.click()
        caption = page.locator(".dialogue-bubble p").inner_text()
        page.wait_for_function("""file => lastVoicePlayer.currentSrc.endsWith('/'+file)
            && !lastVoicePlayer.paused && lastVoicePlayer.currentTime > 0""", arg=bank[caption]["file"])
        assert page.evaluate("lastVoicePlayer.playbackRate === .96 && lastVoicePlayer.volume === .91 && !lastVoicePlayer.preservesPitch")
    choose_expression(page, "むくれる")
    page.wait_for_function("file => window.playedClips.some(url=>url.endsWith('/'+file))",
                           arg=bank[expressions["angry"][0]]["file"])
    assert page.evaluate("lastVoicePlayer.playbackRate === 1 && lastVoicePlayer.volume === 1 && lastVoicePlayer.preservesPitch")
    expect(meter).to_be_visible()
    page.locator(".character-canvas").click()
    next_caption = page.locator(".dialogue-bubble p")
    expect(next_caption).not_to_have_text(expressions["angry"][0])
    page.wait_for_function("file => playedClips.some(url => url.endsWith('/'+file))",
                           arg=bank[next_caption.inner_text()]["file"])
    prompts = [("おはよう", daily[1]["lines"][0]), ("もう消えたい", support["check"][0])]
    prompts.extend((QUOTE_LABEL, line["text"]) for line in quotes)
    prompts.extend((CHEKI_LABEL, line["text"]) for line in cheki)
    for prompt, wanted in prompts:
        expect(send(page, prompt).locator("p")).to_have_text(wanted)
        page.wait_for_function("file => window.playedClips.some(url=>url.endsWith('/'+file))", arg=bank[wanted]["file"])
    assert page.evaluate("!lastVoicePlayer.paused")
    expect(meter).to_be_visible()
    page.evaluate("lastVoicePlayer.currentTime = lastVoicePlayer.duration - .08")
    page.wait_for_function("lastVoicePlayer.ended")
    expect(meter).to_have_count(0)
    switch.click()
    expect(switch).to_have_attribute("aria-pressed", "false")
    page.wait_for_function("lastVoicePlayer.paused && !lastVoicePlayer.hasAttribute('src')")
    before = page.evaluate("playAttempts")
    check_collection_item(page, CHEKI_LABEL, cheki[0])
    page.evaluate("() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)))")
    assert page.evaluate("playAttempts") == before, "A muted cheki must not start another clip"
    expect(meter).to_have_count(0)
    # Exercise the Japanese device voice on a browser without MP3 playback.
    page.evaluate("""() => {
      window.Audio = undefined;
      window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
      window.speechSynthesis.getVoices = () => [{name: 'Test Japanese', lang: 'ja-JP'}];
      window.speechSynthesis.speak = utterance => { window.testUtterance = utterance; window.spokenText = utterance.text; };
    }""")
    page.get_by_role("button", name="会話を終える", exact=True).click()
    switch.click()
    assert page.evaluate("window.spokenText") == "来てくれてありがとう。今日はどんなはなし、しよっか？"
    choose_expression(page, "うるうる")
    assert page.evaluate("[testUtterance.rate,testUtterance.pitch,testUtterance.volume]") == [.90, 1.01, .91]
    choose_expression(page, "いつもの")
    assert page.evaluate("[testUtterance.rate,testUtterance.pitch,testUtterance.volume]") == [.94, 1.05, 1]
    card = next(line for line in cheki if line["source"] == "C10")
    expect(send(page, "C10").locator("p")).to_have_text(card["text"])
    assert page.evaluate("window.spokenText") == "ワンチャン今日もパスではいれそう"
    card = next(line for line in cheki if line["source"] == "C18")
    expect(send(page, "C18").locator("p")).to_have_text(card["text"])
    assert page.evaluate("window.spokenText") == "いつも謎の立ち位置だよね。話しやすいけどさ！"
    expect(meter).to_have_count(0)
    page.evaluate("testUtterance.onstart()")
    expect(meter).to_be_visible()
    page.evaluate("testUtterance.onend()")
    expect(meter).to_have_count(0)
    switch.click()


def shared_expression_menu(page):
    labels = ["いつもの", "照れる", "笑う①", "笑う②", "むくれる", "手を振る", "うるうる", "ステージ笑顔"]
    toggle = page.locator(".stage .focus-expression-toggle")
    for mode in ("通常", "拡大", "全画面"):
        if mode == "拡大":
            page.get_by_role("button", name="キャラクターを大きく表示").click()
        if mode == "全画面":
            page.get_by_role("button", name="全画面表示にする").click()
            assert page.evaluate("!!document.fullscreenElement")
        if mode != "通常" and page.viewport_size["width"] > 740:
            assert page.locator(".dialogue-bubble").evaluate("""bubble => {
              const box = bubble.getBoundingClientRect();
              const hint = document.querySelector('.stage-bottom span').getBoundingClientRect();
              const gap = document.querySelector('.focus-interactions').getBoundingClientRect().top - box.bottom;
              return gap >= 20 && gap <= 36 && (box.bottom + 4 <= hint.top || hint.right + 12 <= box.left);
            }"""), f"Keep the desktop caption near the input and clear of the touch hint ({mode})"
        expect(page.locator(".emotion-section, .emotion-tag")).to_have_count(0)
        expect(toggle).to_have_count(1)
        menu = open_expressions(page)
        assert menu.locator(":scope > button").all_text_contents() == labels + ["おまかせ再生"]
        expect(menu.get_by_role("button", name="表情を閉じる")).to_be_visible()
        assert menu.evaluate("""list => {
          const stage = list.closest('.stage').getBoundingClientRect();
          const bar = list.closest('.stage').querySelector('.stage-top').getBoundingClientRect();
          const toggle = list.previousElementSibling.getBoundingClientRect();
          const box = list.getBoundingClientRect();
          if (list.closest('.stage-top')) {
            return Math.abs(toggle.top - bar.top) < 2 && box.top >= bar.bottom &&
              box.left >= stage.left && box.right <= stage.right && box.bottom <= stage.bottom &&
              getComputedStyle(list).display === 'grid';
          }
          return toggle.top >= bar.bottom - 1 && Math.abs(toggle.right - bar.right) < 20 &&
            Math.abs(box.right - toggle.right) < 2 && box.top >= toggle.bottom &&
            box.bottom <= stage.bottom && getComputedStyle(list).flexDirection === 'column';
        }"""), f"The picker must open inside the top right of the portrait ({mode})"
        menu.get_by_role("button", name="おまかせ再生").click()
        menu = open_expressions(page)
        stop = menu.get_by_role("button", name="再生を止める")
        expect(stop).to_have_attribute("aria-pressed", "true")
        stop.click()
        choose_expression(page, "笑う②")
        expect(toggle).to_have_accessible_name("表情 · 笑う②")
        menu = open_expressions(page)
        expect(menu.get_by_role("button", name="笑う②")).to_have_attribute("aria-pressed", "true")
        toggle.press("Escape")
        expect(toggle).to_be_focused()
        expect(menu).to_have_count(0)
        if mode == "全画面":
            assert page.evaluate("!!document.fullscreenElement")


def room_controls(page):
    voice_switch = page.locator(".stage-voice")
    voice_switch.click()
    expect(voice_switch).to_have_attribute("aria-pressed", "true")
    page.get_by_role("button", name="キャラクターを大きく表示").click()
    expect(page.get_by_role("button", name="音声をオフにする")).to_have_count(1)
    assert page.locator(".stage-top").evaluate("""bar => {
      const visible = [...bar.querySelectorAll(':scope > .outfit-picker, :scope > button, .room-display-trigger')]
        .filter(el => el.getClientRects().length).map(el => el.getBoundingClientRect()).sort((a,b) => a.left-b.left);
      return visible.every((r,i) => r.left >= 0 && r.right <= innerWidth+1 && (!i || visible[i-1].right <= r.left+1));
    }"""), "The expanded wardrobe and controls overlap"
    page.get_by_role("button", name="全画面表示にする").click()
    expect(page.get_by_role("button", name="全画面表示を終了")).to_be_visible()
    assert page.evaluate("!!document.fullscreenElement")
    page.get_by_role("button", name="音声をオフにする").click()
    page.get_by_role("button", name="音声をオンにする").click()
    page.get_by_role("button", name="音声をオフにする").click()
    settings = page.locator(".room-display-trigger")
    settings.click()
    expect(page.locator(".room-scene-label")).to_have_text([
        "標準", "タワレコ", "TIF", "武道館", "クリスマスライブ", "屋形船", "強化計画", "TDCホール",
        "ラスト生誕祭2022", "バースデーライブ2025", "けいおんの部室風",
        "月夜の部屋", "ピンクのドレッサー", "夕暮れの部屋", "ライブハウスの舞台裏",
    ])
    expect(page.get_by_role("radio", name="標準", exact=True)).to_be_checked()
    hint = page.get_by_text("キャラクターをタッチしてみて", exact=True)
    expect(hint).to_have_css("color", "rgb(102, 85, 63)")
    expect(hint).to_have_css("background-color", "rgba(0, 0, 0, 0)")
    portrait = page.locator(".portrait-window")
    default_frame = portrait.bounding_box()
    default_canvas = portrait.locator(".character-canvas").bounding_box()
    wardrobe = page.locator(".stage-top > .outfit-picker, .stage-top .focus-expression-toggle")
    default_toolbar = (wardrobe.bounding_box(), settings.bounding_box())
    for label, key in [("月夜の部屋","rui"),("ピンクのドレッサー","kanon"),("夕暮れの部屋","iroha"),("ライブハウスの舞台裏","rena")]:
        page.get_by_role("radio", name=label, exact=True).check()
        expect(page.locator(".stage")).to_have_attribute("data-room-scene", key)
        expect(hint).to_have_css("color", "rgb(255, 255, 255)")
        expect(hint).to_have_css("background-color", "rgba(0, 0, 0, 0)")
    stage = page.locator(".stage")
    tower = page.get_by_role("radio", name="タワレコ", exact=True)
    tower.check()
    for label, filename in [("青照明", "tower-blue.webp"), ("暖色照明", "tower-warm.webp")]:
        page.get_by_role("radio", name=label, exact=True).check()
        image = re.compile(re.escape("/backgrounds/" + filename))
        expect(stage).to_have_css("background-image", image)
        assert portrait.bounding_box() == default_frame
        expect(page.locator('.room-scene-swatch[data-sample="tower-records"]')).to_have_css("background-image", image)
    page.get_by_role("radio", name="武道館", exact=True).check()
    assert portrait.bounding_box() == default_frame
    assert (wardrobe.bounding_box(), settings.bounding_box()) == default_toolbar
    expect(stage).to_have_css("background-image", re.compile(r"/backgrounds/budokan(?:-wide)?\.webp"))
    expect(page.get_by_role("group", name="タワレコの照明")).to_have_count(0)
    for label, scene in [("TIF", "tif"), ("クリスマスライブ", "christmas-live"), ("屋形船", "yakatabune"),
                         ("TDCホール", "tdc-hall"), ("ラスト生誕祭2022", "last-birthday-2022"),
                         ("バースデーライブ2025", "birthday-live-2025"), ("けいおんの部室風", "music-club"),
                         ("強化計画", "kyoka")]:
        page.get_by_role("radio", name=label, exact=True).check()
        image = re.compile(re.escape(f"/backgrounds/{scene}") + r"(?:-portrait)?\.webp")
        expect(stage).to_have_css("background-image", image)
        expect(page.locator(f'.room-scene-swatch[data-sample="{scene}"]')).to_have_css("background-image", image)
        assert portrait.bounding_box() == default_frame
        assert portrait.locator(".character-canvas").bounding_box() == default_canvas, label
        assert (wardrobe.bounding_box(), settings.bounding_box()) == default_toolbar
    monitor = stage.locator(":scope > .kyoka-monitor")
    expect(monitor).to_be_visible()
    assert monitor.evaluate("""m => getComputedStyle(m, "::before").backgroundImage.includes("/backgrounds/kyoka-monitor.webp")""")
    tower.check()
    expect(monitor).to_have_count(0)
    expect(page.get_by_role("radio", name="暖色照明", exact=True)).to_be_checked()
    page.get_by_role("radio", name="標準", exact=True).check()
    toggle = page.locator(".focus-expression-toggle")
    expect(hint).to_have_css("color", "rgb(102, 85, 63)")
    page.get_by_role("checkbox", name="表情ボタンを表示").uncheck()
    expect(toggle).to_be_hidden()
    page.get_by_role("checkbox", name="表情ボタンを表示").check()
    expect(toggle).to_be_visible()
    settings.click()  # close the display menu
    # The expression list stays folded behind one button and closes after a choice.
    expect(page.locator(".focus-controls")).to_have_count(0)
    toggle.click()
    expect(toggle).to_have_attribute("aria-expanded", "true")
    rail = page.get_by_role("group", name="表情の選択")
    expect(rail.locator(":scope > button")).to_have_count(9)
    rail.get_by_role("button", name="照れる", exact=True).click()
    expect(page.locator(".focus-controls")).to_have_count(0)
    expect(toggle).to_have_accessible_name("表情 · 照れる")
    toggle.click()
    page.get_by_role("textbox", name="キャラクターへのメッセージ").focus()
    expect(page.locator(".focus-controls")).to_have_count(0)
    expect(toggle).to_be_hidden()
    page.get_by_role("textbox", name="キャラクターへのメッセージ").blur()
    expect(toggle).to_be_visible()
    settings.click()
    page.get_by_role("button", name="キャラクターのみ表示", exact=True).click()
    expect(page.locator(".dialogue-bubble")).to_be_hidden()
    page.get_by_role("button", name="キャラクターのみの表示を終了").click()
    footer = page.locator(".focus-interactions")
    ticket = footer.get_by_role("button", name="特典会モード", exact=True)
    if MEET_MODE_ENABLED:
        ticket_box = ticket.bounding_box()
        chat_box = footer.get_by_role("textbox").bounding_box()
        assert ticket_box["x"] + ticket_box["width"] <= chat_box["x"] + 1
        assert ticket_box["y"] > page.viewport_size["height"] / 2
        ticket.click()
        expect(page.get_by_role("dialog")).to_be_visible()
        page.get_by_role("button", name="特典会モードを閉じる").click()
    else:
        expect(ticket).to_have_count(0)
    field = page.get_by_role("textbox", name="キャラクターへのメッセージ")
    field.fill(QUOTE_LABEL)
    field.press("Enter")
    lines = json.loads((ROOT / "room/video-lines.json").read_bytes())
    check_wrapping(check_bubble(page, lines[0]))
    field.fill("久しぶりのチェキ会")
    field.press("Enter")
    reunion = next(line for line in lines if line["source"] == "V10")
    check_wrapping(check_bubble(page, reunion))
    cheki = json.loads((ROOT / "room/cheki-lines.json").read_bytes())
    field.fill(CHEKI_LABEL)
    field.press("Enter")
    check_bubble(page, cheki[0])
    check_focus_memories(page, cheki)
    choose(page, "stage")
    expect(page.locator(".character-canvas")).to_have_attribute("aria-label", re.compile("ステージ衣装"))
    field.fill("アンコール！")
    field.press("Enter")
    expect(page.locator(".character-canvas")).to_have_attribute("aria-label", re.compile("ステージ笑顔"))
    page.get_by_role("button", name="全画面表示を終了").click()
    if page.get_by_role("button", name="通常表示に戻す").is_visible():
        page.get_by_role("button", name="通常表示に戻す").click()
    expect(page.get_by_role("heading", name="ひとこと会話")).to_be_visible()
    expect(voice_switch).to_have_attribute("aria-pressed", "false")


def check_focus_memories(page, cheki):
    """Full screen keeps the video and cheki messages one tap away, beside the ticket."""
    toggle = page.locator(".focus-interactions").get_by_role("button", name="特典会でもらった言葉", exact=True)
    menu = page.get_by_role("group", name="特典会でもらった言葉")
    users = page.locator(".chat-message.user").count()
    toggle.click()
    expect(toggle).to_have_attribute("aria-expanded", "true")
    box = menu.bounding_box()
    assert box["x"] >= 0 and box["x"] + box["width"] <= page.viewport_size["width"] + 1, "The menu must stay on screen"
    menu.get_by_role("button", name=QUOTE_LABEL, exact=True).click()
    expect(menu).to_have_count(0)
    expect(page.locator(".dialogue-bubble .quote-source")).to_contain_text(QUOTE_LABEL)
    assert page.locator(".chat-message.user").count() <= users, "A message button is not the visitor's words"
    toggle.click()
    page.keyboard.press("Escape")
    expect(menu).to_have_count(0)
    expect(toggle).to_be_focused()
    videos = json.loads((ROOT / "room/video-lines.json").read_bytes())
    for line in (line for line in videos if line["source"] == "V06"):
        toggle.click()
        menu.get_by_role("combobox", name="動画を日付で選ぶ").select_option(line["id"])
        expect(menu).to_have_count(0)
        check_bubble(page, line)
    card = sorted(cheki, key=lambda line: (line["date"], line["source"]))[-1]
    toggle.click()
    menu.get_by_role("combobox", name="チェキを日付で選ぶ").select_option(card["source"])
    expect(menu).to_have_count(0)
    check_bubble(page, card)


def touch_typing(page):
    """On a phone the keyboard may cover the bottom, so the field moves to the top while typing."""
    ctx = page.context.browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True,
                                           locale="ja-JP", reduced_motion="reduce")
    phone = ctx.new_page()
    phone.goto(page.url, wait_until="domcontentloaded")
    expect(phone.locator(".character-canvas")).to_have_attribute("aria-label", re.compile("のれおな・"), timeout=35000)
    phone.get_by_role("button", name="キャラクターを大きく表示").tap()
    choose_expression(phone, "手を振る")
    caption = phone.locator(".dialogue-bubble p")
    previous = caption.inner_text()
    phone.locator(".character-canvas").tap()
    expect(caption).not_to_have_text(previous)
    expect(phone.locator(".character-canvas")).to_have_attribute("aria-label", re.compile("手を振る"))
    field = phone.get_by_role("textbox", name="キャラクターへのメッセージ")
    expect(phone.locator(".focus-memory-toggle")).to_be_visible()
    resting = field.bounding_box()["y"]
    assert resting > 844 / 2
    field.tap()
    expect(phone.locator(".room-typing")).to_have_count(1)
    expect(phone.locator(".focus-expression-toggle")).to_be_hidden()
    expect(phone.locator(".focus-memory-toggle")).to_be_hidden()
    assert field.bounding_box()["y"] < 80, "While typing, the field must sit at the top of the room"
    field.fill("こんにちは")
    phone.get_by_role("button", name="メッセージを送る").tap()
    expect(phone.locator(".chat-message.user").last).to_have_text(re.compile("こんにちは"))
    expect(phone.locator(".room-typing")).to_have_count(0)
    assert phone.evaluate("document.activeElement.tagName !== 'INPUT'"), "Sending must close the keyboard"
    assert field.bounding_box()["y"] > 844 / 2
    expect(phone.locator(".focus-expression-toggle")).to_be_visible()
    ctx.close()


def readable_text(page):
    """Text people read is at least 12px; the faint watermark and logo star are decoration."""
    send(page, "こんにちは")
    small = page.evaluate("""() => [...document.querySelectorAll('body *')]
      .filter(el => !el.closest('.stage-caption, .logo-mark') && el.getClientRects().length &&
        [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) &&
        parseFloat(getComputedStyle(el).fontSize) < 12)
      .map(el => el.textContent.trim().slice(0, 20))""")
    assert not small, small


def full_body_view(page):
    settings = page.locator(".room-display-trigger")
    option = page.get_by_role("checkbox", name="全身を表示", exact=True)
    settings.click()
    expect(option).not_to_be_checked()
    option.click()
    expect(option).to_have_count(0)
    stage = page.locator(".stage[data-full-body]")
    expect(stage).to_be_visible()
    def check_background_alignment():
        canvas = stage.locator(".character-canvas")
        settings.click()
        page.get_by_role("radio", name="標準", exact=True).check()
        original_x = canvas.bounding_box()["x"]
        page.get_by_role("radio", name="TDCホール", exact=True).check()
        assert canvas.bounding_box()["x"] == original_x, "TDC Hall moved the full-body portrait"
        settings.click()
    check_background_alignment()
    # The outer rows of the actual rendered canvas must be clear at the head and shoes.
    # Check for painted pixels near the bottom as well, so a blank canvas cannot pass.
    def check_paint():
        page.wait_for_function("""() => {
          const c=document.querySelector('.character-canvas'), ctx=c.getContext('2d');
          const h=c.height, w=c.width;
          if (!w || h < 15) return false;
          const opaque=(y, rows) => ctx.getImageData(0,y,w,rows).data.some((v,i)=>i%4===3&&v>130);
          return !opaque(0,2) && !opaque(h-2,2) && opaque(Math.floor(h*.86),Math.floor(h*.13));
        }""", timeout=12000)
    for outfit in json.loads((ROOT / "room/outfits.json").read_bytes()):
        choose(page, outfit)
        expect(page.locator(".portrait-window")).to_have_attribute("aria-busy", "false")
        check_paint()
    page.get_by_role("button", name="キャラクターを大きく表示").click()
    check_background_alignment()
    check_paint()
    settings.click()
    expect(option).to_be_checked()
    option.click()
    expect(stage).to_have_count(0)
    expect(page.locator(".room-focus")).to_be_visible()


def meet_face(page):
    """Opening the meet-and-greet from the bottom of the page brings her face into view above the dialog."""
    if not MEET_MODE_ENABLED:
        expect(page.locator(".meet-trigger, .meet-dialog, .meet-entry")).to_have_count(0)
        return
    page.evaluate("scrollTo(0, document.documentElement.scrollHeight)")
    page.get_by_role("button", name="特典会モード", exact=True).click()
    dialog = page.get_by_role("dialog")
    expect(dialog).to_be_visible()
    # Wait for the (smooth) scroll: her face is on screen and clear of the dialog.
    page.wait_for_function("""() => {
      const stage = document.querySelector('.stage').getBoundingClientRect();
      const box = document.querySelector('.meet-dialog').getBoundingClientRect();
      const face = {top: stage.top + 60, bottom: stage.top + 230, left: stage.left + stage.width * .3, right: stage.left + stage.width * .7};
      const apart = box.top >= face.bottom || box.left >= face.right;
      return face.top >= 0 && face.bottom <= innerHeight && apart;
    }""", timeout=5000)
    page.get_by_role("button", name="特典会モードを閉じる").click()


def mobile_conversation(browser, url):
    # Cover both keyboard behaviors: a resized page and a smaller, panned visual viewport.
    for width, height, keyboard_height, overlay in [(320, 640, 310, False), (375, 812, 370, False),
                                                   (390, 844, 425, True),
                                                   (844, 390, 235, True)]:
        context = browser.new_context(viewport={"width": width, "height": height}, device_scale_factor=1,
                                      is_mobile=True, has_touch=True, locale="ja-JP", reduced_motion="reduce")
        page = context.new_page()
        page.goto(url)
        page.locator(".portrait-window[aria-busy=false]").wait_for(timeout=35000)
        settings = page.get_by_role("button", name="見た目", exact=True)
        settings.tap()
        assert page.locator(".room-display-popup").evaluate("""popup => {
          const box = popup.getBoundingClientRect();
          const canvas = popup.closest(".stage").querySelector("canvas").getBoundingClientRect();
          const x = canvas.left + canvas.width/2;
          const y = canvas.top + 24 + 395 * Math.min(canvas.width/1100,(canvas.height-40)/1120);
          return box.bottom <= innerHeight && box.left >= 0 && box.right <= innerWidth &&
            (box.left > x || box.top > y) && document.elementFromPoint(x,y).matches("canvas");
        }"""), "The open drawer must be on screen and leave the portrait exposed"
        page.get_by_role("radio", name="ライブハウスの舞台裏", exact=True).check()
        page.get_by_role("radio", name="屋形船", exact=True).check()
        expect(page.locator(".stage")).to_have_attribute("data-room-scene", "yakatabune")
        page.get_by_role("radio", name="強化計画", exact=True).check()
        settings.tap()
        # A touch can return before the menu closes and restores the reply.
        expect(page.locator(".dialogue-bubble")).to_be_visible()
        monitor = page.locator(".stage > .kyoka-monitor")
        expect(monitor).to_be_visible()
        assert monitor.evaluate("""m => {
          const r = m.getBoundingClientRect(), stage = m.closest(".stage");
          const b = stage.querySelector(".dialogue-bubble").getBoundingClientRect();
          const s = stage.getBoundingClientRect();
          return r.left >= s.left && r.right <= s.right && r.top >= s.top && r.bottom <= s.bottom &&
            (r.right <= b.left || r.bottom <= b.top);
        }"""), "The chat obscures the event monitor"
        settings.tap()
        page.get_by_role("radio", name="TDCホール", exact=True).check()
        settings.tap()
        expect(page.locator(".dialogue-bubble")).to_be_visible()
        assert page.locator(".stage").evaluate("""s => {
          const width = parseFloat(s.style.getPropertyValue("--tdc-width"));
          const y = parseFloat(s.style.getPropertyValue("--tdc-y"));
          const reply = s.querySelector(".dialogue-bubble").getBoundingClientRect();
          const rect = s.getBoundingClientRect();
          return s.clientWidth > width * .60 && y + width * .75 * .59 >= 0 &&
            (rect.right - width * .46 <= reply.left || rect.top + y + width * .75 * .73 <= reply.top);
        }"""), "The performers must remain in frame and clear of the reply"
        hall_x = page.locator(".character-canvas").bounding_box()["x"]
        settings.tap()
        page.get_by_role("radio", name="標準", exact=True).check()
        settings.tap()
        expect(page.locator(".dialogue-bubble")).to_be_visible()
        assert page.locator(".character-canvas").bounding_box()["x"] == hall_x, "TDC Hall moved the portrait"
        assert not page.locator(".stage").evaluate("s => s.style.getPropertyValue('--tdc-width')")
        field = page.get_by_role("textbox", name="キャラクターへのメッセージ")
        def fits():
            # The renderer centers the 1024-wide body sprite and positions it 24px from the canvas top.
            # Check from the eyes down to the mouth, as well as the bubble and the submit button.
            page.wait_for_function("""() => {
              const vv = visualViewport, room = document.querySelector('.room');
              const canvas = room.querySelector('canvas.character-canvas'), body = canvas.getBoundingClientRect();
              const stage = room.querySelector('.stage').getBoundingClientRect();
              const form = room.querySelector('.conversation-section form'), dock = form.getBoundingClientRect();
              const bubble = room.querySelector('.dialogue-bubble'), box = bubble.getBoundingClientRect();
              const scale = Math.min(body.width/1100, (body.height-40)/1120);
              const inside = r => r.top >= vv.offsetTop-1 && r.bottom <= vv.offsetTop+vv.height+1;
              const exposed = [270, 395].every(y => {
                const x = body.x+body.width/2, py = body.y+24+y*scale;
                return py>=vv.offsetTop && py<=vv.offsetTop+vv.height && document.elementFromPoint(x,py)===canvas;
              });
              const button = form.querySelector('button'), b = button.getBoundingClientRect();
              return exposed && inside(stage) && inside(box) && inside(dock) && box.bottom<=dock.top &&
                form.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2)) &&
                bubble.contains(document.elementFromPoint(box.x+8,box.y+8)) && b.width>=44 && b.height>=44;
            }""", timeout=5000)
        page.evaluate("window.scrollTo(0, document.documentElement.scrollHeight)")
        field.tap()
        field.fill("手を振って")
        if overlay:
            page.evaluate("""h => {
              Object.defineProperty(visualViewport,'height',{configurable:true,get:()=>h});
              Object.defineProperty(visualViewport,'offsetTop',{configurable:true,get:()=>28});
              visualViewport.dispatchEvent(new Event('resize'));
            }""", keyboard_height)
        else:
            page.set_viewport_size({"width": width, "height": keyboard_height})
        fits()
        field.press("Enter")
        expect(page.locator(".character-canvas")).to_have_attribute("aria-label", re.compile("手を振る"))
        expect(page.locator(".dialogue-bubble p")).to_contain_text("やっほー")
        fits()
        field.fill("もう消えたい")
        page.get_by_role("button", name="メッセージを送る").tap()
        expect(page.locator(".dialogue-bubble p")).to_contain_text("傷つけ")
        fits()
        check_wrapping(page.locator(".dialogue-bubble"))
        field.fill("続き")
        if overlay:
            page.evaluate("""() => {
              delete visualViewport.height; delete visualViewport.offsetTop;
              visualViewport.dispatchEvent(new Event('resize'));
            }""")
        else:
            page.set_viewport_size({"width": width, "height": height})
        expect(field).to_have_value("続き")
        chip = page.locator(".suggestions button").filter(has_text="今日はちょっと聞いて")
        chip.tap()
        expect(page.locator(".dialogue-bubble p")).to_contain_text("聞")
        expect(field).to_have_value("")
        expect(page.locator(".chat-history .assistant").last).to_contain_text("聞")
        assert page.locator(".stage").bounding_box()["y"] >= -1
        context.close()
        print(f"Mobile conversation {width}x{height} / keyboard {keyboard_height} PASS", flush=True)


def main():
    parser = argparse.ArgumentParser()
    checks = {"wardrobe": wardrobes, "hair": hairstyles, "poses": outfit_poses, "ruffle": maid_ruffle, "originals": originals,
              "expressions": personal_expressions, "portrait-tap": portrait_tap, "smiles": smile_variants, "support": support_conversation,
              "quotations": quotations, "voice": voice, "controls": room_controls, "picker": shared_expression_menu,
              "touch": touch_typing, "meet": meet_face, "text": readable_text, "framing": full_body_view}
    parser.add_argument("unit", choices=[*checks, "mobile-chat", "personal", "all"])
    args = parser.parse_args()
    with preview() as url, sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome", headless=True)
        if args.unit in {"personal", "all"}:
            personal_conversation(browser, url)
        if args.unit in {"mobile-chat", "all"}:
            mobile_conversation(browser, url)
        if args.unit in {"mobile-chat", "personal"}:
            browser.close()
            return
        if args.unit == "all":
            initial = browser.new_context(java_script_enabled=False)
            page = initial.new_page()
            page.goto(url)
            expect(page.get_by_text("衣装", exact=True)).to_be_visible()
            expect(page.get_by_text("髪型", exact=True)).to_be_visible()
            assert page.get_by_role("combobox", name="衣装").locator("option").all_text_contents() == [
                "ブレザー", "ステージ衣装", "ステージ衣装②", "ステージ衣装③", "ステージ衣装④",
                "セーラー服", "メイド服", "Tシャツ"]
            expect(page.get_by_role("combobox", name="髪型").locator("option")).to_have_text(["ロング", "ショート", "ツインテール"])
            expect(page.locator(".stage .focus-expression-toggle")).to_have_text("表情 · いつもの")
            expect(page.locator(".emotion-section, #focus-expression-list")).to_have_count(0)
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
                expect(page.locator(".character-canvas")).to_have_attribute("aria-label", re.compile("のれおな・"), timeout=35000)
                checks[unit](page)
                print(unit, width, "PASS", flush=True)
            assert not errors, errors
            ctx.close()
        browser.close()


if __name__ == "__main__":
    main()
