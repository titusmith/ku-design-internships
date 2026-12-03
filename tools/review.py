#!/usr/bin/env python3
"""List or apply Suggested-queue decisions for the KU boards, exactly like the
board's own Approve / Dismiss buttons.

  python3 tools/review.py list  jobs|comps <board.html>
  python3 tools/review.py apply jobs|comps <board.html> <out.html> --approve N,N,... --dismiss N,N,...
                                                                    (or --approve all)

Numbers are positions in the `list` output (1-based), which is stable for a
given board file: queued items sorted by suggested_at (oldest first), then id.
Only the board-data block changes; the page code is copied byte for byte.
"""
import json, re, sys
from datetime import datetime, timezone

def load(path):
    s = open(path, encoding="utf-8").read()
    m = re.search(r'(<script type="application/json" id="board-data">)(.*?)(</script>)', s, re.S)
    if not m:
        sys.exit("board-data block not found")
    return s, m, json.loads(m.group(2))

def queued(board, data):
    L = data.get("listings", [])
    if board == "jobs":
        q = [l for l in L if l.get("status") == "suggested"]
    else:  # comps: new suggestions, plus live listings with a proposed update
        q = [l for l in L if l.get("status") == "suggested" or (not l.get("status") and not l.get("archived_at") and l.get("proposed"))]
    return sorted(q, key=lambda l: (l.get("suggested_at") or "", l.get("id")))

def label(board, l):
    if board == "jobs":
        bits = [l.get("company", ""), l.get("role_title", "")]
        extra = [x for x in [l.get("job_type"), l.get("term"), l.get("location"), l.get("pay"),
                             ("closes " + l["deadline"]) if l.get("deadline") not in ("", "Rolling", None) else ""] if x]
        line = "%s: %s" % tuple(bits) + (" (" + ", ".join(extra) + ")" if extra else "")
    else:
        if l.get("status") == "suggested":
            line = "NEW %s: %s%s" % (l.get("kind", ""), l.get("name", ""), (" (deadline " + l["deadline"] + (" est." if l.get("deadline_est") else "") + ")") if l.get("deadline") else "")
        else:
            ch = ", ".join("%s %s → %s" % (k, json.dumps(l.get(k), ensure_ascii=False), json.dumps(v, ensure_ascii=False)) for k, v in (l.get("proposed") or {}).items() if k != "tiers")
            if "tiers" in (l.get("proposed") or {}):
                ch = (ch + ", " if ch else "") + "new deadline tiers"
            line = "UPDATE %s: %s" % (l.get("name", ""), ch)
    notes = l.get("scout_notes") or []
    notes = [n["text"] if isinstance(n, dict) else str(n) for n in notes]
    if notes:
        line += " | Note: " + " ".join(notes)
    if l.get("link_url") or l.get("url"):
        line += " | " + (l.get("link_url") or l.get("url"))
    return line

def nums(arg, n):
    if not arg:
        return set()
    if arg.strip().lower() == "all":
        return set(range(1, n + 1))
    out = set()
    for part in re.split(r"[,\s]+", arg.strip()):
        if not part:
            continue
        if "-" in part:
            a, b = part.split("-", 1); out.update(range(int(a), int(b) + 1))
        else:
            out.add(int(part))
    bad = [x for x in out if x < 1 or x > n]
    if bad:
        sys.exit("numbers out of range 1-%d: %s" % (n, sorted(bad)))
    return out

def main():
    if len(sys.argv) < 4:
        sys.exit(__doc__)
    cmd, board, src = sys.argv[1], sys.argv[2], sys.argv[3]
    assert board in ("jobs", "comps"), "board must be jobs or comps"
    s, m, data = load(src)
    q = queued(board, data)
    if cmd == "list":
        if not q:
            print("Nothing waiting for review.")
        for i, l in enumerate(q, 1):
            print("%d. %s" % (i, label(board, l)))
        return
    if cmd != "apply":
        sys.exit(__doc__)
    out = sys.argv[4]
    args = sys.argv[5:]
    get = lambda flag: args[args.index(flag) + 1] if flag in args else ""
    ap, di = nums(get("--approve"), len(q)), nums(get("--dismiss"), len(q))
    if ap & di:
        sys.exit("both approved and dismissed: %s" % sorted(ap & di))
    now = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z")
    pick = {q[i - 1]["id"]: ("approve" if i in ap else "dismiss") for i in ap | di}
    done = []
    for idx, l in enumerate(data["listings"]):
        act = pick.get(l.get("id"))
        if not act:
            continue
        if board == "jobs":
            rec = dict(l, status="", created_at=now, updated_at=now) if act == "approve" else dict(l, status="dismissed", updated_at=now)
        else:
            if l.get("status") == "suggested":
                rec = dict(l, status="", scout_notes=[], updated_at=now) if act == "approve" else dict(l, status="dismissed", updated_at=now)
            else:
                rec = dict(l, **(l.get("proposed") or {})) if act == "approve" else dict(l)
                rec.update(proposed=None, scout_notes=[], found_via="", updated_at=now)
        data["listings"][idx] = rec
        done.append("%s %s" % ("Approved" if act == "approve" else "Dismissed", label(board, l).split(" | ")[0]))
    body = json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")
    open(out, "w", encoding="utf-8").write(s[:m.start(2)] + body + s[m.end(2):])
    print("\n".join(done) or "No changes.")
    left = len(q) - len(pick)
    print("%d still waiting." % left)

if __name__ == "__main__":
    main()
