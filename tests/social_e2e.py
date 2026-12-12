"""End-to-end test of the social pipeline against local mock servers for X and Bluesky.

Run: python3 tests/social_e2e.py (from the repository root; needs network for the live-site checks)
"""
import http.server
import json
import os
import shutil
import struct
import subprocess
import sys
import tempfile
import threading
import zlib

SITE = sys.argv[1] if len(sys.argv) > 1 else os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
TASKS = os.path.join(SITE, ".mise", "tasks")
CALLS = []


class Mock(http.server.BaseHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def reply(self, code, obj):
        body = json.dumps(obj).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        CALLS.append(("GET", self.path, None, dict(self.headers)))
        if self.path.startswith("/xrpc/com.atproto.identity.resolveHandle"):
            return self.reply(200, {"did": "did:plc:quoted"})
        if self.path.startswith("/xrpc/app.bsky.feed.getPosts"):
            from urllib.parse import urlparse, parse_qs
            uris = parse_qs(urlparse(self.path).query).get("uris", [])
            return self.reply(200, {"posts": [{"uri": u, "cid": "bafyquoted", "likeCount": 3, "repostCount": 1,
                                               "replyCount": 0, "quoteCount": 0, "bookmarkCount": 2} for u in uris]})
        if self.path.startswith("/2/tweets?"):
            return self.reply(200, {"data": [{"id": "1001", "public_metrics": {"like_count": 5, "retweet_count": 1,
                                   "reply_count": 2, "quote_count": 0, "bookmark_count": 1, "impression_count": 400}}]})
        self.reply(404, {"error": "no"})

    def do_POST(self):
        n = int(self.headers.get("Content-Length", 0))
        raw = self.rfile.read(n)
        ctype = self.headers.get("Content-Type", "")
        body = json.loads(raw) if ctype.startswith("application/json") else raw[:20]
        CALLS.append(("POST", self.path, body, dict(self.headers)))
        if self.path == "/2/media/upload":
            return self.reply(200, {"data": {"id": "m1"}})
        if self.path == "/2/media/metadata":
            return self.reply(200, {})
        if self.path == "/2/tweets":
            k = sum(1 for c in CALLS if c[1] == "/2/tweets")
            return self.reply(201, {"data": {"id": str(1000 + k), "text": body["text"]}})
        if self.path == "/xrpc/com.atproto.server.createSession":
            assert body == {"identifier": "test.bsky.social", "password": "app-pw"}, body
            return self.reply(200, {"accessJwt": "jwt", "refreshJwt": "r", "handle": "test.bsky.social", "did": "did:plc:me"})
        if self.path == "/xrpc/com.atproto.repo.uploadBlob":
            return self.reply(200, {"blob": {"$type": "blob", "ref": {"$link": "bafyblob"}, "mimeType": ctype, "size": n}})
        if self.path == "/xrpc/com.atproto.repo.createRecord":
            k = sum(1 for c in CALLS if c[1] == "/xrpc/com.atproto.repo.createRecord")
            return self.reply(200, {"uri": "at://did:plc:me/app.bsky.feed.post/rk%d" % k, "cid": "cid%d" % k})
        self.reply(404, {"error": "no"})


def png(path, w=40, h=20):
    raw = b"".join(b"\x00" + b"\xff\x00\x00" * w for _ in range(h))
    def chunk(t, d):
        return struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d) & 0xffffffff)
    data = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 2, 0, 0, 0)) + \
        chunk(b"IDAT", zlib.compress(raw)) + chunk(b"IEND", b"")
    open(path, "wb").write(data)


def run(task, *args, env=None, ok=True):
    r = subprocess.run([sys.executable, os.path.join(TASKS, task)] + list(args), capture_output=True, text=True, env=env)
    out = r.stdout + r.stderr
    if ok is not None and (r.returncode == 0) != ok:
        print(out)
        raise SystemExit("FAIL: %s %s exited %d" % (task, " ".join(args), r.returncode))
    return out


def main():
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Mock)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    base = "http://127.0.0.1:%d" % server.server_port
    tmp = tempfile.mkdtemp()
    ctx = os.path.join(tmp, "context")
    for ch in ("x", "bluesky"):
        for st in ("drafts", "queue", "posted"):
            os.makedirs(os.path.join(ctx, ch, st))
    log = os.path.join(tmp, "social.toml")
    env = dict(os.environ, SOCIAL_DIR=ctx, SOCIAL_LOG=log, X_API_BASE=base, BSKY_PDS=base, BSKY_APPVIEW=base,
               X_API_KEY="k", X_API_SECRET="s", X_ACCESS_TOKEN="t", X_ACCESS_SECRET="a",
               BSKY_HANDLE="test.bsky.social", BSKY_APP_PASSWORD="app-pw")

    # 1. A native take on X with an image, a thread of two.
    png(os.path.join(ctx, "x", "drafts", "take-a.png"))
    open(os.path.join(ctx, "x", "drafts", "take-a.md"), "w").write(
        '+++\nimage = "take-a.png"\nalt = "A red rectangle."\ntake = "harness"\n+++\n\n'
        "wrote 44,000 lines of rust in january. deleted half in october.\n\n---\n\nthe harness was the employee.\n")
    out = run("social-check", "--channel", "x", env=env)
    assert "take-a.md: 2 posts" in out and "0 with errors" in out, out

    # 2. Approve with a time in the past; it moves to the queue with a stamp.
    out = run("social-approve", "x", "take-a", "--at", "2026-01-01T09:00", env=env)
    q = os.path.join(ctx, "x", "queue", "take-a.md")
    assert os.path.exists(q) and 'approved = "' in open(q).read() and "+01:00" in open(q).read(), out

    # 3. An edit after approval stops it.
    open(q, "a").write("\nadded later\n")
    out = run("social-queue", "--yes", env=env, ok=False)
    assert "changed after approval" in out, out
    assert not any(c[1] == "/2/tweets" for c in CALLS)

    # 4. Re-approve and post through the queue.
    run("social-approve", "x", "take-a", env=env)
    out = run("social-queue", "--yes", env=env)
    tweets = [c for c in CALLS if c[1] == "/2/tweets"]
    assert len(tweets) == 2, tweets
    assert tweets[0][2]["media"] == {"media_ids": ["m1"]} and "reply" not in tweets[0][2]
    assert tweets[1][2]["reply"] == {"in_reply_to_tweet_id": "1001"}
    assert tweets[1][2]["text"].endswith("added later")
    posted = os.path.join(ctx, "x", "posted", "take-a.md")
    assert os.path.exists(posted) and not os.path.exists(q) and 'url = "https://x.com/' in open(posted).read()
    logtext = open(log).read()
    assert 'channel = "x"' in logtext and 'draft = "x/take-a.md"' in logtext and 'take = "harness"' in logtext
    assert "page =" not in logtext, logtext
    # A second run does nothing.
    out = run("social-queue", "--yes", env=env)
    assert "Nothing queued" in out or "0 posted" in out, out

    # 5. Bluesky: a thread that links a published page (a link card on the post with the link), quoting a post.
    page = "articles/hire-the-harness-write-the-job"
    open(os.path.join(ctx, "bluesky", "drafts", "harness.md"), "w").write(
        '+++\npage = "%s"\nquote = "https://bsky.app/profile/someone.bsky.social/post/3abc"\n+++\n\n'
        "Rewrote my agent platform at half the size. Ünïcödé 🧑‍💻 first.\n\n---\n\n"
        "The write-up, with what I got wrong: https://raskell.io/%s/\n" % (page, page))
    run("social-approve", "bluesky", "harness", env=env)
    out = run("social-queue", "--yes", env=env)
    recs = [c[2]["record"] for c in CALLS if c[1] == "/xrpc/com.atproto.repo.createRecord"]
    assert len(recs) == 2, out
    assert recs[0]["embed"]["$type"] == "app.bsky.embed.record"
    assert recs[0]["embed"]["record"] == {"uri": "at://did:plc:quoted/app.bsky.feed.post/3abc", "cid": "bafyquoted"}
    assert "reply" not in recs[0] and recs[1]["reply"]["root"] == {"uri": "at://did:plc:me/app.bsky.feed.post/rk1", "cid": "cid1"}
    assert recs[1]["embed"]["$type"] == "app.bsky.embed.external"
    card = recs[1]["embed"]["external"]
    assert card["uri"] == "https://raskell.io/%s/" % page and card["title"], card
    f = recs[1]["facets"][0]
    text = recs[1]["text"].encode()
    assert text[f["index"]["byteStart"]:f["index"]["byteEnd"]].decode() == "https://raskell.io/%s/" % page
    assert recs[0]["langs"] == ["en"]
    print("bluesky card thumb uploaded:", "thumb" in card)
    assert os.path.exists(os.path.join(ctx, "bluesky", "posted", "harness.md"))
    assert 'url = "https://bsky.app/profile/test.bsky.social/post/rk1"' in open(log).read()

    # 6. Metrics: Bluesky free, X with --x --yes.
    out = run("social-metrics", "--x", "--yes", env=env)
    csvtext = open(os.path.join(ctx, "analytics", "social-metrics.csv")).read()
    assert "bluesky" in csvtext and ",3,1,0,0,2," in csvtext , csvtext
    assert ",5,1,2,0,1,400" in csvtext, csvtext
    get_x = [c for c in CALLS if c[0] == "GET" and c[1].startswith("/2/tweets?")][0]
    assert get_x[3].get("Authorization", "").startswith("OAuth "), get_x

    # 7. The aura rules.
    open(os.path.join(ctx, "x", "drafts", "cringe.md"), "w").write(
        "Excited to share my cheat sheet! Here's why it matters 🧵\n\nAs an AI architect, our operating model is cooked.\n")
    out = run("social-check", os.path.join(ctx, "x", "drafts", "cringe.md"), env=env, ok=False)
    for s in ("an announcement voice", "a teaching format", "a tour-guide phrase", "emoji", "LinkedIn vocabulary",
              "a credential", '"cooked" used straight'):
        assert s in out, (s, out)
    open(os.path.join(ctx, "x", "drafts", "fine.md"), "w").write(
        'the account plotted itself at "Him" on its own aura chart. the IQ axis has no source.\n')
    out = run("social-check", os.path.join(ctx, "x", "drafts", "fine.md"), env=env)
    assert "error:" not in out and "0 with errors" in out, out
    # X refuses a quote field; Bluesky counts graphemes.
    open(os.path.join(ctx, "x", "drafts", "q.md"), "w").write('+++\nquote = "https://x.com/a/status/1"\n+++\nhello\n')
    out = run("social-check", os.path.join(ctx, "x", "drafts", "q.md"), env=env, ok=False)
    assert "Enterprise plan" in out
    open(os.path.join(ctx, "bluesky", "drafts", "long.md"), "w").write("é" * 301 + "\n")
    out = run("social-check", os.path.join(ctx, "bluesky", "drafts", "long.md"), env=env, ok=False)
    assert "301 graphemes" in out, out
    shutil.rmtree(tmp)
    print("ALL PASSED")


if __name__ == "__main__":
    main()
