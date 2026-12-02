"""Turns answers into dimension scores (0-100). All functions take the question list in use
(100 general questions, plus 30 stream questions when a stream was chosen)."""
from collections import defaultdict
from .questions import SCALE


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


def option_count(q):
    return len(SCALE) if q["type"] == "scale" else len(q["options"])


def answer_label(q, a):
    return SCALE[a] if q["type"] == "scale" else q["options"][a]["label"]


def valid_answers(raw, qs):
    """Keep only well-formed answers; returns {question_id: int}."""
    ans = {}
    for q in qs:
        v = raw.get(str(q["id"]), raw.get(q["id"]))
        if isinstance(v, int) and not isinstance(v, bool) and 0 <= v < option_count(q):
            ans[q["id"]] = v
    return ans


def dimension_scores(ans, qs):
    got, mx = defaultdict(float), defaultdict(float)
    for q in qs:
        if q["id"] not in ans:
            continue
        for d, (p, m) in value_of(q, ans[q["id"]]).items():
            got[d] += p
            mx[d] += m
    return {d: round(got[d] / mx[d] * 100) for d in mx if mx[d] > 0}


def evidence(ans, qs, dim, n=3, min_ratio=0.6):
    """The student's own answers that pushed `dim` up the most: [{question, answer, no, strength}]."""
    rows = []
    for q in qs:
        if q["id"] not in ans:
            continue
        p, m = value_of(q, ans[q["id"]]).get(dim, (0, 0))
        if m and p / m >= min_ratio:
            rows.append((p, {"no": q["id"] + 1, "question": q["text"], "answer": answer_label(q, ans[q["id"]]), "kind": q.get("kind", "")}))
    rows.sort(key=lambda r: -r[0])
    return [r[1] for r in rows[:n]]


def answers_of_kind(ans, qs, kind):
    return [{"no": q["id"] + 1, "question": q["text"], "answer": answer_label(q, ans[q["id"]])}
            for q in qs if q.get("kind") == kind and q["id"] in ans]
