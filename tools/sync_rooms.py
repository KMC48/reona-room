"""Prepare or verify both Pages exports. Only --publish performs network writes."""
import argparse
from hashlib import sha256
import json
from pathlib import Path
import re
import subprocess

from build_room import BASE_PAGE, BASE_STYLE, ROOT, fingerprint
from room_target import SITE, NEXT, ORIGINAL, brand

PAGES = Path("_next/static/chunks/app")
STYLES = Path("_next/static/css")


def git(root, *args):
    return subprocess.check_output(["git", "-C", str(root), *args]).decode("utf-8").strip()


def checkout(root, name, clean):
    remote = git(root, "remote", "get-url", "--push", "origin")
    allowed = [f"https://github.com/KMC48/{name}.git", f"git@github.com:KMC48/{name}.git"]
    if remote not in allowed or Path(git(root, "rev-parse", "--show-toplevel")).resolve() != root:
        raise SystemExit(f"Expected the {name} checkout at {root}")
    if clean and git(root, "status", "--porcelain"):
        raise SystemExit(f"Commit or set aside local changes in {name} first.")


def translate(data):
    return (brand(data.decode("utf8"), ORIGINAL).encode("utf8")
            .replace(b"/virtual-reona/", b"/reona-room/")
            .replace(b"/reona-room-next/", b"/reona-room/")
            .replace(b"reona-room-next.", b"reona-room."))


def export():
    # Old hashed files remain available for cached HTML in each checkout.
    html = (ROOT / "index.html").read_text("utf8")
    page, = set(re.findall(r"page-[0-9a-f]{16}\.js", html))
    style, = set(re.findall(r"/css/([0-9a-f]{16}\.css)", html))
    js = (ROOT / PAGES / page).read_bytes()
    css = (ROOT / STYLES / style).read_bytes()
    if page != f"page-{fingerprint(js)}.js" or style != fingerprint(css) + ".css":
        raise SystemExit("Rebuild NEXT before synchronizing.")
    target_page = f"page-{fingerprint(translate(js))}.js"
    target_style = fingerprint(translate(css)) + ".css"
    bank = json.loads((ROOT / "voice/index.json").read_bytes())
    audio = {row["file"] for row in bank.values()}
    for name in git(ROOT, "ls-files", "-z").rstrip("\0").split("\0"):
        p = Path(name)
        if p.parts[0] not in {"room", "tools", "voice", "wardrobe", "backgrounds",
                              "_next", "_not-found", "404"} and not (
                p.name in {".gitignore", "README.md", ".nojekyll", "favicon.svg",
                           "index.txt", "index.html", "404.html", "manifest.webmanifest"} or name.startswith("__next.")):
            continue
        if p.parent == PAGES and p.name.startswith("page-") and p.name not in (BASE_PAGE, page):
            continue
        if p.parent == STYLES and p.name not in (BASE_STYLE, style):
            continue
        if p.parent == Path("voice") and p.suffix == ".mp3" and p.name not in audio:
            continue
        data = (ROOT / p).read_bytes()
        if p.parent == Path("voice") and p.suffix == ".mp3":
            if p.name != "line-" + sha256(data).hexdigest()[:16] + ".mp3":
                raise SystemExit(f"Unexpected voice hash: {p}")
            audio.remove(p.name)
        if name == "tools/room_target.py":
            data = data.replace(b'SITE = "virtual-reona"', b'SITE = "reona-room"')
        elif p.parts[0] != "tools" and p.suffix in {".html", ".txt", ".js", ".css", ".webmanifest"}:
            data = translate(data)
            if p.suffix in {".html", ".txt"}:
                data = data.replace(page.encode(), target_page.encode()).replace(style.encode(), target_style.encode())
        if p == PAGES / page:
            p = PAGES / target_page
        elif p == STYLES / style:
            p = STYLES / target_style
        yield p, data
    if audio:
        raise SystemExit(f"Missing recordings in NEXT: {sorted(audio)}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("original", type=Path, help="Path to the reona-room checkout")
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--check", action="store_true", help="Compare without writing files")
    mode.add_argument("--publish", action="store_true", help="Push matching, committed releases to both main branches")
    args = parser.parse_args()
    original = args.original.resolve()
    if SITE != NEXT or original == ROOT:
        raise SystemExit("Run from NEXT and specify the separate original checkout.")
    checkout(ROOT, NEXT, clean=True)
    checkout(original, ORIGINAL, clean=not args.check)
    changes = {}
    count = 0
    for path, data in export():
        count += 1
        dest = original / path
        if dest.resolve() != dest or not dest.is_relative_to(original):
            raise SystemExit(f"Unexpected output path: {path}")
        if not dest.is_file() or dest.read_bytes() != data:
            changes[dest] = data
    if changes and (args.check or args.publish):
        raise SystemExit(f"{len(changes)} differences, starting with {next(iter(changes))}")
    for dst, data in changes.items():
        dst.parent.mkdir(exist_ok=True, parents=True)
        dst.write_bytes(data)
    print(f"{count} release files checked, {len(changes)} updated.", flush=True)
    if args.publish:
        # Check both remotes before either push. Never force or merge branches.
        refs = {}
        for root in (original, ROOT):
            if git(root, "branch", "--show-current") != "main":
                raise SystemExit(f"Expected main in {root}")
            refs[root] = git(root, "rev-parse", "HEAD") + ":refs/heads/main"
            git(root, "push", "--dry-run", "origin", refs[root])
        for root, ref in refs.items():
            git(root, "push", "origin", ref)


if __name__ == "__main__":
    main()
