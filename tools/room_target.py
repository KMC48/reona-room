"""GitHub Pages identity. Keep NEXT's previous storage keys on the same origin."""
SITE = "reona-room"
NEXT = "virtual-reona"
ORIGINAL = "reona-room"
ROOM = "reona-room-next" if SITE == NEXT else ORIGINAL
PREFIX = f"/{SITE}/"
TITLE = "バーチャルれおな" if SITE == NEXT else "REONA ROOM"

# Match the UI contexts only. The word バーチャルれおな in the first Cheki,
# its corresponding voice lookup and the chat matchers belong to both editions.
BRANDING = (
    ('REONA <b>ROOM</b>', 'バーチャル<b>れおな</b>'),
    ('"REONA ",(0,r.jsx)("b",{children:"ROOM"})', '"バーチャル",(0,r.jsx)("b",{children:"れおな"})'),
    ('REONA ROOMの表情を変える', 'バーチャルれおなの表情を変える'),
    ('ホーム画面の「REONA ROOM」', 'ホーム画面の「バーチャルれおな」'),
    ('<title>REONA ROOM</title>', '<title>バーチャルれおな</title>'),
    ('"children":"REONA ROOM"', '"children":"バーチャルれおな"'),
    (r'\"children\":\"REONA ROOM\"', r'\"children\":\"バーチャルれおな\"'),
    ('name": "REONA ROOM"', 'name": "バーチャルれおな"'),
)


def brand(text, target):
    for classic, virtual in BRANDING:
        before, after = (classic, virtual) if target == NEXT else (virtual, classic)
        text = text.replace(before, after)
    return text
