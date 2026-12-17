"""Check the standalone 360-degree viewer against the local Pages export."""
import argparse

from playwright.sync_api import expect, sync_playwright

from preview_room import preview


def check(browser, url, width, height, phone):
    with browser.new_context(viewport={"width": width, "height": height}, is_mobile=phone,
                             has_touch=phone, locale="ja-JP", reduced_motion="reduce") as ctx:
        page = ctx.new_page()
        errors, frames = [], set()
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("request", lambda request: frames.add(request.url) if "/wardrobe/turn/" in request.url else None)
        page.goto(url)
        page.locator(".portrait-window[aria-busy=false]").wait_for(timeout=35000)
        launch = page.get_by_role("button", name="360°回転", exact=True)
        expect(page.locator(".memory-section + .turn-entry #turn-guide")).to_have_text("※ Tシャツとブレザーのみ")
        expect(launch).to_have_count(1)
        expect(page.locator(".stage .turn-launch")).to_have_count(0)
        assert not frames, "The normal room must not download alternate views"
        viewer = page.get_by_role("dialog", name="360°回転", exact=True)
        strip = viewer.locator(".turn-strip button")
        scene = viewer.get_by_role("combobox", name="背景を選ぶ")
        hair = viewer.get_by_role("combobox", name="髪型")
        looks = viewer.locator(".turn-outfit button")
        initial = page.locator(".character-canvas").get_attribute("aria-label")
        original_scene = page.locator(".stage").get_attribute("data-room-scene")
        stored = page.evaluate("JSON.stringify(localStorage)")

        def loaded():
            page.wait_for_function("""() => {
              const images = [...document.querySelectorAll('.turn-view img')];
              return images.length === 16 && images.every(el => el.complete && el.naturalWidth && el.currentSrc === el.src);
            }""", timeout=15000)
            expect(viewer.locator(".turn-message")).to_be_hidden()

        def open_view():
            launch.click()
            expect(viewer).to_be_visible()
            loaded()
            expect(looks).to_have_text(["Tシャツ", "ブレザー"])
            expect(hair.locator("option")).to_have_text(["ロング", "ショート", "ツインテール"])
            assert viewer.evaluate("""d => {
              const b = d.getBoundingClientRect();
              return d.scrollWidth <= d.clientWidth && d.scrollHeight <= d.clientHeight &&
                b.left >= 0 && b.top >= 0 && b.right <= innerWidth && b.bottom <= innerHeight &&
                [...d.querySelectorAll('button,select')].every(el => {
                  const r = el.getBoundingClientRect();
                  return el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
                });
            }"""), "All controls must be reachable"

        def facing(degrees, outfit="uniform", style="long"):
            # Check both the image actually visible on stage and the selected thumbnail.
            actual = viewer.evaluate("""d => {
              const visible = [...d.querySelectorAll('.turn-painting img')].filter(i=>i.offsetHeight);
              const active = d.querySelectorAll('.turn-strip button[aria-pressed=true] img');
              const picked = d.querySelectorAll('.turn-outfit button[aria-pressed=true]');
              return [Number(d.dataset.angle), visible.length, active.length, picked.length,
                      visible[0].src === active[0].src, picked[0].value, d.querySelector('.turn-hair select').value,
                      visible[0].src.split('?')[0].split('/').pop()];
            }""")
            stem = outfit if style == "long" else f"{outfit}-{style}"
            name = stem + (f"-{degrees}" if degrees or style != "long" else "") + ".webp"
            assert actual == [degrees, 1, 1, 1, True, outfit, style, name], actual

        open_view()
        assert len(frames) == 7, "Only the active outfit and hairstyle should load"
        facing(0)
        viewer.locator(".turn-left").click()
        facing(315)
        strip.nth(4).click()
        facing(180)
        page.keyboard.press("ArrowLeft")
        facing(135)
        page.keyboard.press("ArrowRight")
        facing(180)
        picture = viewer.locator(".turn-painting img:visible")
        start_height = picture.bounding_box()["height"]
        viewer.get_by_role("button", name="アップ").click()
        # Reduced CSS transitions can still settle on the following paint.
        page.wait_for_function("""height => document.querySelector(".turn-painting img:not([hidden])")
            .getBoundingClientRect().height > height * 1.4""", arg=start_height, timeout=3000)

        # Compare every hairstyle without losing the rear view, zoom or background.
        scene.select_option("tdc-hall")
        for outfit in ("uniform", "tshirt"):
            viewer.locator(f'.turn-outfit button[value="{outfit}"]').click()
            for style in ("long", "short", "twintails"):
                hair.select_option(style)
                loaded()
                facing(180, outfit, style)
                assert picture.bounding_box()["height"] > start_height * 1.4
                expect(scene).to_have_value("tdc-hall")
                for step in range(8):
                    viewer.locator(".turn-right").click()
                    facing((225 + step * 45) % 360, outfit, style)
        assert len(frames) == 46, frames
        viewer.get_by_role("button", name="全身").click()
        viewer.locator('.turn-outfit button[value="uniform"]').click()
        hair.select_option("long")
        loaded()
        viewer.get_by_role("button", name="正面に戻す").click()
        facing(0)
        # A short and a long drag. The chosen angle stays put on release.
        area = viewer.locator(".turn-stage").bounding_box()
        step = min(76, max(34, area["width"] / 9))
        x, y = area["x"] + area["width"]*.32, area["y"] + area["height"]*.4
        page.mouse.move(x, y)
        page.mouse.down()
        page.mouse.move(x + 3.2*step, y, steps=10)
        page.mouse.up()
        facing(135)
        page.mouse.move(x, y)
        page.mouse.down()
        page.mouse.move(x - 1.2*step, y, steps=5)
        page.mouse.up()
        facing(90)
        scenes = ["default", "tower-records", "tif", "budokan", "christmas-live", "yakatabune", "kyoka",
                  "tdc-hall", "last-birthday-2022", "birthday-live-2025", "music-club"]
        assert scene.locator("option").evaluate_all("options => options.map(o=>o.value)") == scenes
        expect(scene.locator('option[value="music-club"]')).to_have_text("背景　けいおんの部室風")
        for value in scenes:
            scene.select_option(value)
            expect(viewer.locator(".turn-backdrop")).to_have_attribute("data-sample", value)
            if value != "default":
                assert viewer.locator(".turn-backdrop").evaluate(
                    'el => getComputedStyle(el).backgroundImage.includes("backgrounds/")')
            if value == "music-club":
                assert viewer.locator(".turn-backdrop").evaluate("""el => {
                    const file = el.clientWidth < 1.1 * el.clientHeight ? "music-club-portrait.webp" : "music-club.webp";
                    return getComputedStyle(el).backgroundImage.includes(file);
                }""")
        scene.select_option("tdc-hall")
        facing(90)
        viewer.get_by_role("button", name="360°回転を閉じる").click()
        expect(viewer).to_have_count(0)
        expect(launch).to_be_focused()
        assert page.locator(".stage").get_attribute("data-room-scene") == original_scene
        expect(page.locator(".character-canvas")).to_have_attribute("aria-label", initial)
        assert page.evaluate("JSON.stringify(localStorage)") == stored

        # When the main room uses another outfit, start with the T-shirt and the live hairstyle.
        if phone:
            page.locator(".room-display-trigger").click()
        page.locator(".outfit-picker select").select_option("stage4")
        page.locator(".hair-picker select").select_option("twintails")
        if phone:
            page.get_by_role("button", name="見た目を閉じる").click()
        page.locator(".portrait-window[aria-busy=false]").wait_for(timeout=35000)
        open_view()
        expect(scene).to_have_value("default")
        facing(0, "tshirt", "twintails")
        strip.nth(4).click()
        page.keyboard.press("Home")
        facing(0, "tshirt", "twintails")
        page.keyboard.press("Escape")
        expect(viewer).to_have_count(0)
        expect(launch).to_be_focused()
        expect(page.locator(".conversation-section .chat-form")).to_be_visible()

        # A room-only background must stay in the room, even after switching the viewer's scene.
        if not phone or width == 393:
            room_only = ["rui", "kanon", "iroha", "rena"]
            inherited = ["budokan", "last-birthday-2022", "birthday-live-2025", "music-club"]
            for value in (["rena"] if phone else room_only + inherited):
                page.locator(".room-display-trigger").click()
                choices = page.locator('input[name="room-background"]')
                assert choices.evaluate_all("inputs => inputs.map(i=>i.value)") == scenes + room_only
                if phone:
                    page.get_by_role("button", name="前の背景").click()
                    page.get_by_role("button", name="見た目を閉じる").click()
                else:
                    page.locator(f'input[name="room-background"][value="{value}"]').check()
                    page.locator(".room-display-trigger").click()
                expect(page.locator(".stage")).to_have_attribute("data-room-scene", value)
                open_view()
                expected = "default" if value in room_only else value
                expect(scene).to_have_value(expected)
                expect(viewer.locator(".turn-backdrop")).to_have_attribute("data-sample", expected)
                scene.select_option("tif")
                viewer.locator(".turn-close").click()
                expect(viewer).to_have_count(0)
                expect(page.locator(".stage")).to_have_attribute("data-room-scene", value)
        assert not errors, errors
        print(f"360° 6 × 8 views {width}x{height} PASS", flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--webkit", action="store_true")
    args = parser.parse_args()
    with preview() as address, sync_playwright() as pw:
        browser = pw.webkit.launch() if args.webkit else pw.chromium.launch(channel="chrome")
        for size in [(393, 671, True), (320, 568, True), (844, 390, True), (667, 276, True), (1280, 800, False)]:
            check(browser, address, *size)
        browser.close()
