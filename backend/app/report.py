"""Builds the personalised career-guidance report (13 sections) from a student's answers.

It is rule-based: no paid or external AI service is used. Every sentence is chosen from the
student's own scores and quoted answers, following the counsellor brief."""
from .careers_data import CLUSTERS, APT, TRAIT, ORIENT, CAREERS, GUIDE
from .questions import QUESTIONS
from .scoring import dimension_scores, evidence

NOT_SHARED = "Not shared"
SCIENCE_NEED = {"health", "sci", "eng", "agri"}


def _mean(vals, default=50):
    vals = list(vals)
    return sum(vals) / len(vals) if vals else default


def _level(p):
    return "high" if p >= 62 else "low" if p <= 38 else "balanced"


def _band(p):
    return "very strong" if p >= 80 else "strong" if p >= 65 else "moderate" if p >= 45 else "still developing"


def career_scores(pct):
    out = []
    for c in CAREERS:
        ci = pct.get(c["cluster"], 50)
        ap = _mean(pct.get(a, 50) for a in c["apts"])
        tr = _mean(pct.get(t, 50) for t in c["traits"])
        out.append({**c, "interest": round(ci), "aptitude": round(ap), "traits_fit": round(tr),
                    "score": min(97, round(.55 * ci + .30 * ap + .15 * tr))})
    return sorted(out, key=lambda c: -c["score"])


def _pick(ranked, n_best=4, n_alt=4):
    """Best-fit then alternatives, with no more than 2 careers per cluster in best-fit and 3 overall."""
    picked, count = [], {}
    for c in ranked:
        cap = 2 if len(picked) < n_best else 3
        if count.get(c["cluster"], 0) >= cap:
            continue
        picked.append(c)
        count[c["cluster"]] = count.get(c["cluster"], 0) + 1
        if len(picked) == n_best + n_alt:
            break
    return picked[:n_best], picked[n_best:]


def _why(c, pct, ans):
    cl = CLUSTERS[c["cluster"]]
    top_apts = sorted(c["apts"], key=lambda a: -pct.get(a, 0))[:2]
    apt_txt = " and ".join(APT[a][0].lower() for a in top_apts)
    parts = [f"Your interest in {cl} scored {c['interest']}% and your {apt_txt} came out {_band(_mean(pct.get(a, 50) for a in top_apts))}."]
    ev = evidence(ans, c["cluster"], 1)
    if ev:
        parts.append(ev[0] + ".")
    return " ".join(parts)


def _card(c, pct, ans, tier):
    return {"name": c["name"], "cluster": CLUSTERS[c["cluster"]], "score": c["score"], "tier": tier,
            "why": _why(c, pct, ans), "stream": c["stream"], "skills": c["skills"], "path": c["path"],
            "style": c["style"], "growth": c["growth"] + " (approximate; varies by city, college and skill)"}


def build_report(profile, answers):
    ans = answers
    pct = dimension_scores(ans)
    name = (profile.get("name") or "Student").strip() or "Student"
    first = name.split()[0]
    stream = (profile.get("stream") or "").strip()
    marks, family, concerns = (profile.get(k, "").strip() for k in ("marks", "family", "concerns"))

    clusters = sorted(((k, pct.get(k, 0)) for k in CLUSTERS), key=lambda x: -x[1])
    top3 = clusters[:3]
    spread = clusters[0][1] - clusters[-1][1]
    apts = sorted(((k, pct[k]) for k in APT if k in pct), key=lambda x: -x[1])
    traits = [(k, pct[k]) for k in TRAIT if k in pct]
    orient = sorted(((k, pct[k]) for k in ORIENT if k in pct), key=lambda x: -x[1])

    ranked = career_scores(pct)
    best, alt = _pick(ranked)
    chosen = {c["id"] for c in best + alt}
    rest = [c for c in ranked if c["id"] not in chosen]

    # --- 1. snapshot
    missing = [lbl for lbl, v in (("stream", stream), ("marks", marks), ("family expectations", family), ("career concerns", concerns)) if not v]
    snapshot = {
        "name": name, "class": profile.get("cls") or NOT_SHARED, "location": profile.get("location") or NOT_SHARED,
        "stream": stream or NOT_SHARED, "marks": marks or NOT_SHARED, "family": family or NOT_SHARED, "concerns": concerns or NOT_SHARED,
        "top_clusters": [{"name": CLUSTERS[k], "pct": p} for k, p in top3],
        "summary": (f"{first}, your answers point most towards {CLUSTERS[top3[0][0]]}, then {CLUSTERS[top3[1][0]]} and {CLUSTERS[top3[2][0]]}. "
                    f"This is a picture of who you are today, not a final verdict. Interests can change and skills can be built."),
        "notes": ([f"You did not share: {', '.join(missing)}. We did not guess these. Add them when you discuss this report with a counsellor, because they can change the advice."] if missing else [])
                 + (["Many of your interest scores are close together. That usually means you have a wide range of interests, which is normal. Use the action plan to test two or three of them."] if spread < 25 else []),
    }

    # --- 2. strengths
    strengths = []
    for k, p in apts[:3]:
        strengths.append({"title": APT[k][0], "pct": p, "text": APT[k][1]})
    for k, p in sorted(traits, key=lambda x: -abs(x[1] - 50))[:2]:
        strengths.append({"title": TRAIT[k][0], "pct": p, "text": TRAIT[k][1] if p >= 50 else TRAIT[k][2]})

    # --- 3. interest
    interest = {
        "bars": [{"label": CLUSTERS[k], "pct": p} for k, p in clusters],
        "likes": [e for k, _ in top3 for e in evidence(ans, k, 2)][:6],
        "orientation": [f"You lean towards {ORIENT[k]}." for k, p in orient[:3] if p >= 55] or ["Your work-style preferences are quite balanced right now."],
    }

    # --- 4. personality
    persona = [{"label": TRAIT[k][0], "pct": p,
                "text": TRAIT[k][1] if _level(p) == "high" else TRAIT[k][2] if _level(p) == "low" else "You sit in the middle, so you can adapt either way."}
               for k, p in traits]
    # --- 5. aptitude
    aptitude = [{"label": APT[k][0], "pct": p, "band": _band(p), "text": APT[k][1]} for k, p in apts]

    # --- 6/7. fitment + recommended
    fitment = [{"name": c["name"], "score": c["score"], "interest": c["interest"], "aptitude": c["aptitude"]} for c in ranked[:10]]
    recommended = [_card(c, pct, ans, "Best fit") for c in best] + [_card(c, pct, ans, "Good alternative") for c in alt]

    # --- 8. explore: real interest, but a needed skill is not there yet
    med_interest = _mean(v for _, v in clusters)
    explore = []
    for c in rest:
        if c["interest"] >= med_interest and len(explore) < 3:
            weak = min(c["apts"], key=lambda a: pct.get(a, 50))
            if pct.get(weak, 50) < 60:
                explore.append({"name": c["name"], "score": c["score"], "skill": APT[weak][0],
                                "text": f"You show interest in {CLUSTERS[c['cluster']]} ({c['interest']}%), but {APT[weak][0].lower()} is {_band(pct.get(weak, 50))} for you right now ({pct.get(weak, 50)}%), "
                                        f"and this career needs it. If you practise it over the next year, this could become a good option."})
    # --- 9. be careful
    careful = []
    for c in sorted(rest, key=lambda c: c["score"])[:3]:
        weak = min(c["apts"], key=lambda a: pct.get(a, 50))
        careful.append({"name": c["name"], "score": c["score"],
                        "text": f"Your interest in {CLUSTERS[c['cluster']]} scored {c['interest']}% and {APT[weak][0].lower()} was {pct.get(weak, 50)}%, so this may feel like a poor match at present. "
                                f"This is not a “never”. If your interests or skills change, check again."})

    # --- 10. education & subject guidance
    top_keys = [k for k, _ in top3]
    edu = []
    for k in top_keys:
        subj, note, *_ = GUIDE[k]
        edu.append({"cluster": CLUSTERS[k], "subjects": subj, "note": note})
    notes = []
    if stream and stream not in ("Not decided yet", "Other") and any(k in SCIENCE_NEED for k in top_keys) and stream != "Science":
        notes.append(f"You are in {stream}, but some of your top areas (such as medicine, science or engineering) usually need Science subjects. Talk to your school counsellor early about options such as changing stream, bridge courses, or related degrees open to your stream.")
    if stream == "Science" and top_keys[0] in ("biz", "law", "media", "design", "gov"):
        notes.append(f"You are in Science, but your strongest area is {CLUSTERS[top_keys[0]]}. Science keeps many doors open, and these fields accept students from any stream, so you do not need to switch.")
    if not stream or stream == "Not decided yet":
        notes.append("You have not chosen a stream yet. Use the subjects above as a guide, and ask a counsellor to review them before you decide.")
    education = {"items": edu, "notes": notes}

    # --- 11. 6-month plan
    g = GUIDE[top_keys[0]]
    g2 = GUIDE[top_keys[1]]
    top_career = best[0]
    gap = min(top_career["apts"], key=lambda a: pct.get(a, 50))
    plan = {
        "improve": [f"Build {APT[gap][0].lower()} (currently {pct.get(gap, 50)}%), which {top_career['name']} needs. Practise a little every day.",
                    f"Keep up your school subjects: {g[0]}.", "Practise clear speaking and writing with a weekly one-page summary of what you learned."],
        "months": [
            {"when": "Months 1–2: Explore", "tasks": [g[2], g2[2], "Read about your top 3 careers and write down what excites you and what worries you."]},
            {"when": "Months 3–4: Try", "tasks": [f"Project for {CLUSTERS[top_keys[0]]}: {g[3]}", f"Small test for {CLUSTERS[top_keys[1]]}: {g2[3]}"]},
            {"when": "Months 5–6: Decide", "tasks": [g[5], "Compare what you enjoyed, what was hard, and what you want to explore further.", "Retake this assessment and see what changed."]},
        ],
        "project": g[3],
        "people": [f"{g[4]}.", f"{g2[4]}.", "Your school counsellor or a trusted teacher."],
        "test": [g[5], g2[5], "Do not commit to a big course or an expensive coaching class until you have tried it for yourself."],
    }

    # --- 12. parents + next steps
    next_steps = [f"Read this report with a parent or counsellor and pick two careers from the 'Best fit' list to explore first: {best[0]['name']} and {best[1]['name']}.",
                  f"Start the first project in your plan this month: {g[3]}",
                  "Talk to one real professional this month and ask what a normal day looks like."]
    parents = [f"{best[0]['name']} and {best[1]['name']} came up as good matches for me. What do you think of them, and what worries you?",
               "What is our budget for studies, and which scholarships, government colleges or loans could we use?",
               "Which of these careers would be possible near our home, and which would need me to move?",
               "If my first choice does not work out, what are our backup options and how can I keep learning in the meantime?",
               "Can we meet a counsellor or someone who works in these fields before we decide?"]
    if family:
        parents.insert(0, f"You said your family expects: “{family}”. Ask them what is behind this hope, and share what your answers showed.")
        parents = parents[:5]

    # --- 13. friendly note + final message
    avg_note = "Marks show only one side of you. This report looked at your interests, personality and skills as well." + (f" You told us your marks: “{marks}”. Many successful careers depend more on skill-building, practice and consistency than on a single mark." if marks else "")
    means = [
        ("What if I choose the wrong career?", "Very few choices are final. Many skills carry over between careers, and people change direction at 25, 30 and 40. A trial, an internship or a short course will tell you more than worrying will."),
        ("My parents want me to choose another path.", "Their concern usually comes from wanting you to be safe. Show them this report and your plan, ask what worries them, and look for options that respect their worries and your strengths. A counsellor can help both sides."),
        ("I do not know what I am passionate about.", "Passion usually grows after you try things; it rarely arrives first. Your high-scoring areas are a good place to start experimenting."),
        ("I am average in studies.", avg_note),
        ("I like many things.", f"That is a strength. Your top areas were {CLUSTERS[top3[0][0]]}, {CLUSTERS[top3[1][0]]} and {CLUSTERS[top3[2][0]]}. Use the 6-month plan to test two of them and see which one you enjoy when it gets hard."),
        ("I am afraid of failure.", "Fear of failure is normal, and it means you care. Start small, treat mistakes as practice, and measure progress against your own last month, not against others."),
    ]
    if concerns:
        means.insert(0, (f"You told us: “{concerns}”", "Thank you for sharing this. Please discuss it with a counsellor or a trusted adult as well. This report cannot understand your full situation, but you can use it as a starting point."))
    final = ("Nothing in this report is a guarantee. It is based on how you answered 100 questions today, and you may answer differently next year. "
             "What it can do is give you a place to start, a few good ideas to test and a plan for the next 6 months. "
             f"{first}, you do not need to have everything figured out. Take the first small step, keep learning, and ask for help when you need it.")

    return {
        "meta": {"questions": len(QUESTIONS), "answered": len(ans)},
        "sections": {"snapshot": snapshot, "strengths": strengths, "interest": interest, "personality": persona,
                     "aptitude": aptitude, "fitment": fitment, "recommended": recommended, "explore": explore,
                     "careful": careful, "education": education, "plan": plan, "means": means,
                     "next_steps": next_steps, "parents": parents, "final": final},
        "top": [{"name": CLUSTERS[k], "pct": p} for k, p in top3],
    }
