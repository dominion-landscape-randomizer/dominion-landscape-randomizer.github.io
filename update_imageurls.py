#!/usr/bin/env python3
"""Update imageurls.js so every card uses the latest wiki image version.

Background
----------
The Dominion Strategy Wiki used to host every card image under a stable
``Special:Redirect/file/<Name>.jpg`` URL, which MediaWiki resolves to the
current version of the file (this repo used that until Sep 2026, see commit
a289676 "Added icons to cards chosen for Way of the Mouse/Riverboat/AA").
The wiki has since put its index.php pages behind Anubis (a proof-of-work
bot challenge), and the wiki admins are progressively renaming card images
to ``~English~<year>`` filenames, which breaks the static hashed URLs
stored in imageurls.js.

This script repairs imageurls.js:

1. HEAD-checks every URL in imageurls.js.  The static ``/images/`` files
   are not Anubis-protected, so this is fast and completely safe.
2. For dead URLs it guesses the renamed filename used by the wiki admins
   (``<Base>~English~<year>.jpg``, e.g. Catapult_Rocks.jpg ->
   Catapult_Rocks~English~2016.jpg) by HEAD-checking candidate years
   directly against /images/.  This never touches index.php, so it keeps
   working even while the wiki Anubis-challenges us.  Resolutions are
   saved to imageurls_cache.json and reused on later runs.
3. Optionally (--allow-page-fetch) it falls back to the original logic:
   ``Special:Redirect/file/<Name>.jpg`` and the ``File:<Name>.jpg`` page
   (og:image).  Those pages sit behind Anubis, whose proof-of-work
   challenge requires JavaScript and therefore cannot be passed by a
   script, so this is off by default, and a circuit breaker stops all
   index.php requests for the rest of the run once a challenge is seen.
4. Rewrites imageurls.js in place, preserving every existing line.
5. Prints a summary of what was fixed and exits non-zero if any URL
   could not be resolved.

Usage:
    python3 update_imageurls.py                      # fix all dead links
    python3 update_imageurls.py --cache FILE         # seed known resolutions
    python3 update_imageurls.py --check-only         # just report dead links
    python3 update_imageurls.py --allow-page-fetch   # also try index.php
"""

import argparse
import hashlib
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

SRC = os.path.join(os.path.dirname(os.path.abspath(__file__)), "imageurls.js")
WIKI = "https://wiki.dominionstrategy.com"
UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/126.0 Safari/537.36"
INDEX_DELAY = 1.2        # polite delay between index.php requests (seconds)
HEAD_DELAY = 0.3         # delay between HEAD checks of static files
ANUBIS_BACKOFF = [10, 30, 60]  # short: a script cannot solve the PoW anyway
YEARS = range(2027, 2008, -1)  # candidate years for ~English~<year> renames
GUESS_TEMPLATES = ["{base}~English~{year}.jpg", "{base}~{year}.jpg"]
CACHE_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "imageurls_cache.json")

# Circuit breaker: once Anubis challenges us, stop hitting index.php for
# the rest of the run.  The challenge requires JavaScript to solve, so a
# plain script can never pass it -- retrying only burns time (and looks
# abusive to the server).
_ANUBIS_ACTIVE = False


def _trip_anubis():
    global _ANUBIS_ACTIVE
    if not _ANUBIS_ACTIVE:
        _ANUBIS_ACTIVE = True
        print("    anubis challenge detected -- skipping all index.php "
              "requests for the rest of this run; filename-pattern "
              "guessing (HEAD only) still works", flush=True)

def md5_dir(filename):
    """MediaWiki stores uploads in a 2-level dir from the md5 of the name."""
    h = hashlib.md5(filename.encode("utf-8")).hexdigest()
    return h[:1], h[:2]


def head(url, retries=2):
    """HEAD request -> HTTP status code (or None on network error).

    Transient failures (network errors, 429/5xx throttling) are retried a
    couple of times; persistent failures are returned so the caller can
    treat them as 'unverified' instead of 'renamed'.
    """
    for attempt in range(retries + 1):
        req = urllib.request.Request(url, method="HEAD", headers={"User-Agent": UA})
        try:
            with urllib.request.urlopen(req, timeout=20) as r:
                return r.status
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 502, 503, 504) and attempt < retries:
                time.sleep(3 * (attempt + 1))
                continue
            return e.code
        except Exception:
            if attempt < retries:
                time.sleep(3 * (attempt + 1))
                continue
            return None


def get(url):
    """GET request -> (status, body) or (None, error) on network error."""
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return r.status, r.read()
    except urllib.error.HTTPError as e:
        try:
            return e.code, e.read()
        except Exception:
            return e.code, b""
    except Exception as e:
        return None, str(e).encode()


def is_anubis(body):
    body = body.decode("utf-8", "replace")
    return "Making sure you're not a bot" in body or "anubis" in body.lower()


def wiki_image_url(filename):
    d1, d2 = md5_dir(filename)
    return f"{WIKI}/images/{d1}/{d2}/{urllib.parse.quote(filename)}"


def resolve_via_special_redirect(name):
    """The old logic: Special:Redirect/file/<Name>.jpg.

    Returns the canonical image URL, or None if Anubis/blocked/unavailable.
    """
    if _ANUBIS_ACTIVE:
        return None
    url = f"{WIKI}/index.php/Special:Redirect/file/{urllib.parse.quote(name)}"
    status, body = get(url)
    if status is None:
        return None
    if status == 200:
        if is_anubis(body):
            _trip_anubis()
            return None
        # Serving the file directly is what we want when the file exists.
        if body[:3] == b"\xff\xd8\xff":
            return url
        return None
    return None




def resolve_via_file_page(name, max_tries=3):
    """Fetch File:<name>.jpg and read the canonical name from og:image."""
    if _ANUBIS_ACTIVE:
        return None
    page = f"{WIKI}/index.php/File:{urllib.parse.quote(name)}"
    for attempt in range(max_tries):
        status, body = get(page)
        if status is None:
            return None
        if status == 200 and not is_anubis(body):
            m = re.search(r'og:image" content="([^"]+)"', body.decode("utf-8", "replace"))
            if not m:
                return None
            og = m.group(1)
            if "/images/thumb/" in og:
                seg = og.split("/images/thumb/", 1)[-1]
                parts = seg.split("/", 2)
                if len(parts) < 3:
                    return None
                canonical = urllib.parse.unquote(parts[2].split("/")[0])
            elif "/images/" in og:
                canonical = urllib.parse.unquote(og.split("/images/", 1)[-1].split("/")[-1])
            else:
                return None
            return wiki_image_url(canonical)
        if status == 404:
            return None
        # Anubis challenge -- a script cannot solve the proof-of-work, so
        # trip the circuit breaker instead of burning through backoffs.
        _trip_anubis()
        return None
    return None


def resolve_via_pattern_guess(name):
    """HEAD-guess the renamed filename (Anubis-free, /images/ only).

    The wiki admins rename card images to ``<Base>~English~<year>.jpg``
    (all renames observed so far follow this pattern).  Candidate
    filenames are HEAD-checked directly against the static /images/
    directory, which the wiki does not protect with Anubis.
    """
    base = name.rsplit(".", 1)[0]
    if "~" in base:
        # already in a suffixed format; strip the old suffix and re-guess
        # (covers the admin re-renaming a file to a different year)
        base = base.split("~", 1)[0]
    for template in GUESS_TEMPLATES:
        for year in YEARS:
            candidate = template.format(base=base, year=year)
            url = wiki_image_url(candidate)
            time.sleep(HEAD_DELAY)
            if head(url) == 200:
                return url
    return None

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--cache", help="JSON file of known [slug, oldurl, newurl, note] resolutions")
    ap.add_argument("--check-only", action="store_true", help="only report dead links")
    ap.add_argument("--allow-page-fetch", action="store_true",
                    help="allow index.php fallbacks (Special:Redirect / File pages). "
                         "Off by default: those pages sit behind the Anubis bot "
                         "challenge, which a script cannot pass.")
    args = ap.parse_args()

    text = open(SRC, encoding="utf-8").read()
    entries = load_entries(text)
    print(f"loaded {len(entries)} entries from imageurls.js", flush=True)

    known = {}
    if not args.cache and os.path.exists(CACHE_FILE):
        args.cache = CACHE_FILE
    if args.cache:
        for slug, old, new, note in json.load(open(args.cache)):
            if new:
                known[old] = new
        print(f"seeded {len(known)} resolutions from {args.cache}", flush=True)

    # 1. find dead links.  Only a confirmed 404/410 counts as "renamed";
    # transient failures (timeouts, 429/5xx throttling) are retried and,
    # if they persist, reported as "unverified" instead of being sent down
    # the rename-resolution path -- otherwise a slow day on the wiki makes
    # the script chase Anubis challenges for images that are perfectly live.
    dead = []
    unverified = []
    for slug, url in entries:
        status = head(url)
        if status in (404, 410):
            dead.append((slug, url, status))
        elif status != 200:
            unverified.append((slug, url, status))
        time.sleep(HEAD_DELAY)
    print(f"dead links: {len(dead)}, unverified: {len(unverified)}", flush=True)
    for slug, url, status in dead:
        print(f"  {status} {slug}", flush=True)
    for slug, url, status in unverified:
        print(f"  unverified ({status}) {slug}", flush=True)

    if args.check_only:
        sys.exit(1 if (dead or unverified) else 0)

    # 2. resolve dead links
    fixes = {}          # old_url -> new_url
    resolved_rows = []  # rows for the cache file
    for slug, url, status in dead:
        name = urllib.parse.unquote(url.rsplit("/", 1)[-1])
        print(f"resolving {slug} ({name}) ...", flush=True)
        new_url = None

        if url in known:
            new_url = known[url]
            if head(new_url) != 200:
                print("    cached URL not 200, re-resolving", flush=True)
                new_url = None

        # 1st choice: filename-pattern guessing.  It only HEAD-checks
        # static /images/ files, which the wiki never protects with
        # Anubis, so this keeps working while the wiki challenges us.
        if not new_url:
            new_url = resolve_via_pattern_guess(name)
            if new_url:
                print(f"    pattern guess -> {new_url}", flush=True)

        # Last resort (opt-in): index.php endpoints.  Anubis challenges
        # these and a script cannot solve the proof-of-work, so this is
        # off unless explicitly requested.
        if not new_url and args.allow_page_fetch:
            new_url = resolve_via_special_redirect(name)
            if new_url:
                print(f"    special:redirect -> {new_url}", flush=True)
            time.sleep(INDEX_DELAY)
        if not new_url and args.allow_page_fetch:
            new_url = resolve_via_file_page(name)
            if new_url:
                print(f"    file page -> {new_url}", flush=True)
            time.sleep(INDEX_DELAY)

        if new_url and head(new_url) == 200:
            fixes[url] = new_url
            resolved_rows.append([slug, url, new_url, "ok"])
            print(f"    OK {new_url}", flush=True)
        else:
            print("    FAILED", flush=True)
        time.sleep(INDEX_DELAY)

    # 3. persist resolutions so future runs start from cache
    if resolved_rows:
        merged = {}
        if os.path.exists(CACHE_FILE):
            try:
                for row in json.load(open(CACHE_FILE)):
                    merged[row[1]] = row
            except Exception:
                pass
        for row in resolved_rows:
            merged[row[1]] = row
        with open(CACHE_FILE, "w", encoding="utf-8") as f:
            json.dump(list(merged.values()), f, indent=1)
        print(f"saved {len(merged)} resolutions to {CACHE_FILE}", flush=True)

    # 4. rewrite imageurls.js atomically
    for old, new in fixes.items():
        text = text.replace(old, new)
    if fixes:
        tmp = SRC + ".tmp"
        with open(tmp, "w", encoding="utf-8") as f:
            f.write(text)
        os.replace(tmp, SRC)
        print(f"rewrote imageurls.js with {len(fixes)} fixes", flush=True)

    # 5. verify
    print("verifying ...", flush=True)
    still_dead = []
    still_unverified = []
    for slug, url in load_entries(open(SRC, encoding="utf-8").read()):
        status = head(url)
        if status in (404, 410):
            still_dead.append((slug, url))
        elif status != 200:
            still_unverified.append((slug, url, status))
        time.sleep(HEAD_DELAY)
    print(f"fixed {len(fixes)}, still dead {len(still_dead)}, "
          f"unverified {len(still_unverified)}", flush=True)
    for slug, url in still_dead:
        print(f"  STILL DEAD {slug} {url}", flush=True)
    for slug, url, status in still_unverified:
        print(f"  UNVERIFIED ({status}) {slug} {url}", flush=True)

    sys.exit(1 if (still_dead or still_unverified) else 0)


def load_entries(text):
    return re.findall(r'"([^"]+)":\s*"(https://wiki\.dominionstrategy\.com/images/[^"]+)"', text)


if __name__ == "__main__":
    main()
