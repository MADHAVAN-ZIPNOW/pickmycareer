"""Question bank = 100 general questions (ids 0-99, shown as 1-100) + 30 stream questions
(ids 100-129, shown as 101-130) for Science / Commerce / Arts / Diploma / ITI.
English and Tamil text are both kept so the browser can show either."""
import json, pathlib
from .questions import QUESTIONS as MAIN, SCALE

DATA = pathlib.Path(__file__).parent / "data"
SCALE_TA = ["இல்லவே இல்லை", "கொஞ்சம்", "ஓரளவு", "பெரும்பாலும்", "நிச்சயமாக"]
STD4 = ["Definitely", "Mostly", "Sometimes", "Not really"]
STD4_TA = ["நிச்சயமாக", "பெரும்பாலும்", "சில நேரங்களில்", "அவ்வளவாக இல்லை"]
STD4_FRAC = [1, 0.67, 0.33, 0]
STREAMS = ["SCIENCE", "COMMERCE", "ARTS", "DIPLOMA", "ITI"]
SECTION_TA = {"Orientation": "பணி நாட்டம்", "Interest": "ஆர்வம்", "Personality": "ஆளுமை", "Aptitude": "திறன்", "Your Stream": "உன் பிரிவு"}


def _read(name):
    p = DATA / name
    return json.loads(p.read_text(encoding="utf-8")) if p.exists() else None


_ta = _read("main_ta.json") or {"scale": SCALE_TA, "q": {}}
if len(_ta.get("scale", [])) == 5:
    SCALE_TA = _ta["scale"]


def _main():
    out = []
    for q in MAIN:
        t = _ta["q"].get(str(q["id"]), {})
        q = dict(q)
        q["ta"] = t.get("text", "")
        if q["type"] == "choice":
            q["options"] = [{**o, "ta": (t.get("options") or [""] * 99)[k] if k < len(t.get("options") or []) else ""} for k, o in enumerate(q["options"])]
        out.append(q)
    return out


def _stream(stream):
    d = _read(f"stream_{stream.lower()}.json")
    if not d:
        return []
    out = []
    for r in d["questions"]:
        q = {"id": r["question_id"] - 1, "section": "Your Stream", "text": r["question"], "ta": r.get("question_ta", ""), "kind": r.get("kind", "interest")}
        if "scale" in r:
            q["type"], q["style"] = "choice", "scale4"
            q["options"] = [{"label": STD4[k], "ta": STD4_TA[k], "w": {d_: round(w * STD4_FRAC[k], 3) for d_, w in r["scale"].items()}} for k in range(4)]
        else:
            q["type"], q["style"] = "choice", "pick"
            q["options"] = [{"label": o["en"], "ta": o.get("ta", ""), "w": o.get("w", {})} for o in r["options"]]
        out.append(q)
    return sorted(out, key=lambda x: x["id"])


_MAIN = _main()
_STREAM = {s: _stream(s) for s in STREAMS}


def norm_stream(s):
    s = (s or "").strip().upper()
    return s if s in STREAMS else ""


def get_questions(stream=""):
    return _MAIN + _STREAM.get(norm_stream(stream), [])


def public_questions(stream=""):
    out = []
    for q in get_questions(stream):
        if q["type"] == "scale":
            opts, style = [{"en": e, "ta": t} for e, t in zip(SCALE, SCALE_TA)], "scale5"
        else:
            opts, style = [{"en": o["label"], "ta": o.get("ta", "")} for o in q["options"]], q.get("style", "pick")
        out.append({"id": q["id"], "no": q["id"] + 1, "section": q["section"], "section_ta": SECTION_TA.get(q["section"], ""),
                    "text": q["text"], "ta": q.get("ta", ""), "style": style, "options": opts})
    return out
