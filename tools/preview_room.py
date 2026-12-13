"""Serve the branch locally at the GitHub Pages base path. Stop with Ctrl+C."""
from contextlib import contextmanager
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Event, Thread
from urllib.parse import unquote, urlsplit
from room_target import PREFIX

ROOT = Path(__file__).resolve().parents[1]


class PreviewServer(ThreadingHTTPServer):
    # Windows can drop connections when WebKit requests a set of eight views
    # and the next wardrobe selection arrives before the first set finishes.
    request_queue_size = 64


@contextmanager
def preview(port=0):
    class Handler(SimpleHTTPRequestHandler):
        def log_message(self, *args):
            pass

        def translate_path(self, path):
            route = unquote(urlsplit(path).path)
            candidate = (ROOT / route[len(PREFIX):]).resolve()
            if route.startswith(PREFIX) and candidate.is_relative_to(ROOT):
                return str(candidate)
            return str(ROOT / ".missing")

    with PreviewServer(("127.0.0.1", port), partial(Handler, directory=str(ROOT))) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            yield f"http://127.0.0.1:{server.server_port}{PREFIX}"
        finally:
            server.shutdown()


if __name__ == "__main__":
    with preview() as url:
        print(url, flush=True)
        try:
            Event().wait()
        except KeyboardInterrupt:
            pass
