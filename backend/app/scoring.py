"""Turns the 100 answers into dimension scores (0-100)."""
from collections import defaultdict
from .questions import QUESTIONS, SCALE


def value_of(q, a):
    """How strongly the answer points at each dimension -> {dim: (points, max_points)}."""
    out = {}
    if q["type"] == "scale":
        for key, w in q["w"].items():
            d = key.lstrip("-")
            v = 4 - a if key.startswith("-") else a
            out[d] = (v * w, 4 * w)
    else:
        opts = q["options"]
        for d in {k for o in opts for k in o["w"]}:
            out[d] = (4 * opts[a]["w"].get(d, 0), 4 * max(o["w"].get(d, 0) for o in opts))
    return out


def valid_answers(raw):
    """Keep only well-formed answers; returns {question_id: int}."""
    ans = {}
    for q in QUESTIONS:
        v = raw.get(str(q["id"]), raw.get(q["id"]))
        n = len(SCALE) if q["type"] == "scale" else len(q["options"])
        if isinstance(v, int) and not isinstance(v, bool) and 0 <= v < n:
            ans[q["id"]] = v
    return ans


def dimension_scores(ans):
    got, mx = defaultdict(float), defaultdict(float)
    for q in QUESTIONS:
        if q["id"] not in ans:
            continue
        for d, (p, m) in value_of(q, ans[q["id"]]).items():
            got[d] += p
            mx[d] += m
    return {d: round(got[d] / mx[d] * 100) for d in mx if mx[d] > 0}


def evidence(ans, dim, n=3):
    """The student's own answers that pushed `dim` up the most, as quotable lines."""
    rows = []
    for q in QUESTIONS:
        if q["id"] not in ans:
            continue
        p, m = value_of(q, ans[q["id"]]).get(dim, (0, 0))
        if m and p / m >= 0.75:
            a = ans[q["id"]]
            text = q["text"].rstrip("?")
            line = f"You said “{text}” → {SCALE[a]}" if q["type"] == "scale" else f"{text}? You chose: {q['options'][a]['label']}"
            rows.append((p, line))
    rows.sort(key=lambda r: -r[0])
    return [r[1] for r in rows[:n]]
