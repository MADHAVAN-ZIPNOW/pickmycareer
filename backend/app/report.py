"""Builds the personalised career-guidance report (14 sections) from a student's answers.

Rule-based: no paid or external AI service is used. Every sentence is chosen from the student's
own scores, quoted answers and selected stream, following the counsellor brief."""
from .careers_data import CLUSTERS, APT, TRAIT, ORIENT, CAREERS, GUIDE
from .guide_data import (OPEN, CODE, STREAM_PRIORITY, STREAM_LABEL, STREAM_EDU, STREAM_DIRECTIONS, WHAT, FIELD_WHY,
                         APT_WHY, TRAIT_WHY, STEP, bridge_text)
from .scoring import dimension_scores, evidence, answers_of_kind

NOT_SHARED = "Not shared"
CLOSING = "You do not need to have everything figured out today. Use this report to test 2–3 directions, build one skill, and take one small step this month."
APT_BUILD = {
    "a_logic": "solve one logic or maths puzzle a day", "a_num": "practise 10 mental-maths questions daily and track your own budget",
    "a_verbal": "write one paragraph and speak for 2 minutes on a topic every day", "a_creative": "sketch or design one small thing every day",
    "a_tech": "learn one free tool or repair one small thing each week", "a_people": "talk with new people and practise listening without interrupting",
    "a_organise": "plan your week on paper and review it every Sunday", "a_learn": "teach what you learned to someone else after each study session",
    "a_calm": "practise slow breathing and make a backup plan before important tasks", "a_detail": "re-check your work once before submitting it",
}


def _mean(vals, default=50):
    vals = list(vals)
    return sum(vals) / len(vals) if vals else default


def _level(p):
    return "High" if p >= 62 else "Low" if p <= 38 else "Balanced"


def _band(p):
    return "very strong" if p >= 80 else "strong" if p >= 65 else "moderate" if p >= 45 else "still developing"


def stream_fit(c, stream):
    if not stream:
        return "open"
    if c["id"] in STREAM_PRIORITY[stream]:
        return "match"
    return "cross" if STREAM_LABEL[stream] in OPEN.get(c["id"], []) else "bridge"


FIT_LABEL = {"match": "Matches your stream", "cross": "Cross-stream, possible", "bridge": "Needs a bridge route", "open": "Stream not chosen"}
FIT_BONUS = {"match": 8, "cross": 0, "bridge": -10, "open": 0}


def career_scores(pct, stream):
    out = []
    for c in CAREERS:
        ci = pct.get(c["cluster"], 50)
        ap = _mean(pct.get(a, 50) for a in c["apts"])
        tr = _mean(pct.get(t, 50) for t in c["traits"])
        sf = stream_fit(c, stream)
        score = min(97, round(.55 * ci + .30 * ap + .15 * tr))
        out.append({**c, "interest": round(ci), "aptitude": round(ap), "traits_fit": round(tr), "score": score, "fit": sf,
                    "rank": score + FIT_BONUS[sf]})
    return sorted(out, key=lambda c: -c["rank"])


def _pick_distinct(ranked, n=8):
    """One career per field (cluster), so the same field is never repeated in the top 8."""
    picked, seen = [], set()
    for c in ranked:
        if c["cluster"] in seen:
            continue
        picked.append(c)
        seen.add(c["cluster"])
        if len(picked) == n:
            break
    return picked


def _stream_text(c, stream):
    if not stream:
        return {"key": "open", "fit": "Stream not chosen", "text": "You have not chosen a stream yet, so this career is shown on interest and skills only. Check its subject needs before you decide."}
    sf = c["fit"]
    if sf == "match":
        return {"key": sf, "fit": FIT_LABEL[sf], "text": f"This is a natural route for a {STREAM_LABEL[stream]} student. Subjects: {c['stream']}."}
    if sf == "cross":
        return {"key": sf, "fit": FIT_LABEL[sf], "text": f"Possible from {STREAM_LABEL[stream]}, though it is not the most common route. Subjects: {c['stream']}."}
    return {"key": sf, "fit": FIT_LABEL[sf], "text": bridge_text(CODE.get(c["id"], "12th"), stream) + f" (Subjects: {c['stream']}.)"}


def _evidence(c, pct, ans, qs, ranked):
    cl = c["cluster"]
    seen, answers = set(), []
    for e in evidence(ans, qs, cl, 4) or evidence(ans, qs, cl, 3, 0.4):
        if e["no"] not in seen and len(answers) < 2:
            seen.add(e["no"])
            answers.append({**e, "why": FIELD_WHY[cl]})
    top_apt = max(c["apts"], key=lambda a: pct.get(a, 0))
    for e in evidence(ans, qs, top_apt, 3, 0.5):
        if e["no"] not in seen:
            answers.append({**e, "why": f"{APT[top_apt][0]}: {APT_WHY[top_apt]}"})
            break
    strengths = [{"name": APT[a][0], "pct": pct.get(a, 50), "why": f"{c['name']} needs this. {APT_WHY[a]}"} for a in c["apts"] if pct.get(a, 50) >= 50]
    to_build = [{"name": APT[a][0], "pct": pct.get(a, 50), "tip": APT_BUILD[a]} for a in c["apts"] if pct.get(a, 50) < 50]
    traits = [{"name": TRAIT[t][0], "level": _level(pct.get(t, 50)), "pct": pct.get(t, 50), "why": TRAIT_WHY[t]} for t in c["traits"] if pct.get(t, 50) >= 40]
    return {"answers": answers, "strengths": strengths, "to_build": to_build, "traits": traits}


def _why_lines(c, ev, pct):
    lines = [f"You showed interest in {CLUSTERS[c['cluster']]} ({c['interest']}%), the field this career belongs to."]
    for a in ev["answers"][:2]:
        lines.append(f"You answered “{a['question'].rstrip('?')}” with: {a['answer']}.")
    if ev["strengths"]:
        s = ev["strengths"][:2]
        lines.append("Your " + " and ".join(f"{x['name'].lower()} score is {x['pct']}%" for x in s) + ".")
    return lines


def _related(c, ranked):
    sib = [x for x in ranked if x["cluster"] == c["cluster"] and x["id"] != c["id"]][:2]
    return {"this": WHAT.get(c["id"], ""), "others": [{"name": x["name"], "what": WHAT.get(x["id"], "")} for x in sib]}


def _card(c, pct, ans, qs, ranked, tier, stream):
    ev = _evidence(c, pct, ans, qs, ranked)
    return {"id": c["id"], "name": c["name"], "cluster": CLUSTERS[c["cluster"]], "cluster_key": c["cluster"], "score": c["score"], "tier": tier,
            "why": _why_lines(c, ev, pct), "evidence": ev, "stream_fit": _stream_text(c, stream), "related": _related(c, ranked),
            "stream": c["stream"], "skills": c["skills"], "path": c["path"], "style": c["style"],
            "growth": c["growth"] + " (Approximate; it varies by city, college and skill.)",
            "step": STEP.get(c["id"]) or GUIDE[c["cluster"]][5]}


def _personality_summary(pct):
    g = lambda k: pct.get(k, 50)
    out = []
    out.append("How you work: " + ("you like clear steps, plans and finishing one thing before the next." if g("p_structure") >= 62 else "you like flexibility and changing your plan as you go." if g("p_structure") <= 38 else "you can follow a plan and also adjust when needed."))
    out.append("How you decide: " + ("mostly with logic and facts." if g("p_logic") >= 62 else "mostly with feelings and what matters to people." if g("p_logic") <= 38 else "with a mix of logic and feelings."))
    out.append("Under pressure: " + ("you stay steady, even when many people depend on you." if g("p_pressure") >= 62 else "heavy pressure can stress you, so build calm habits and choose supportive workplaces." if g("p_pressure") <= 38 else "you manage pressure fairly well with some preparation."))
    out.append("Leading: " + ("you are happy to lead and speak first." if g("p_lead") >= 62 else "you prefer supporting a team to leading it." if g("p_lead") <= 38 else "you can lead or support depending on the situation."))
    out.append("Preferred setting: " + ("independent work, deciding how to do the task." if g("p_indep") >= g("p_social") + 10 else "work with people around you." if g("p_social") >= g("p_indep") + 10 else "a mix of teamwork and independent work."))
    return out


def _snapshot(profile, stream, top3, top_cl, ans, qs, spread, first):
    name = profile["name"]
    missing = [lbl for lbl, v in (("marks", profile["marks"]), ("family expectations", profile["family"]), ("career concerns", profile["concerns"])) if not v]
    reveal = [f"“{e['question'].rstrip('?')}” → {e['answer']}" for e in evidence(ans, qs, top_cl, 2)]
    if stream:
        supports = f"Your selected stream is {STREAM_LABEL[stream]}. It gives you a direct route to some careers below and bridge routes to others. You do not have to change it."
    else:
        supports = "You have not chosen a stream yet. Section 6 shows three directions you can explore, so you do not have to decide in a hurry."
    return {
        "name": name, "class": profile["cls"] or NOT_SHARED, "location": profile["location"] or NOT_SHARED,
        "stream": STREAM_LABEL.get(stream, profile["stream_raw"] or "Not decided yet"), "subjects": profile["subjects"] or NOT_SHARED,
        "marks": profile["marks"] or NOT_SHARED, "family": profile["family"] or NOT_SHARED, "concerns": profile["concerns"] or NOT_SHARED,
        "top_clusters": [{"name": CLUSTERS[k], "pct": p} for k, p in top3],
        "reveal": reveal, "stream_support": supports,
        "summary": f"{first}, your answers point most towards {CLUSTERS[top3[0][0]]}, then {CLUSTERS[top3[1][0]]} and {CLUSTERS[top3[2][0]]}. This is a starting point, not a final decision. Interests can change and skills can be built.",
        "notes": ([f"You did not share your {', '.join(missing)}. These may change the advice, so please discuss them with a counsellor."] if missing else [])
                 + (["Many of your interest scores are close together. That usually means you have wide interests, which is normal. Use the action plan to test two or three of them."] if spread < 25 else []),
    }


def build_report(profile, ans, qs, stream=""):
    """profile keys: name cls location stream_raw subjects marks family concerns. `stream` is SCIENCE/COMMERCE/... or ''."""
    pct = dimension_scores(ans, qs)
    first = (profile["name"].split() or ["Student"])[0]
    clusters = sorted(((k, pct.get(k, 0)) for k in CLUSTERS), key=lambda x: -x[1])
    top3, top_cl = clusters[:3], clusters[0][0]
    spread = clusters[0][1] - clusters[-1][1]
    apts = sorted(((k, pct[k]) for k in APT if k in pct), key=lambda x: -x[1])
    traits = [(k, pct[k]) for k in TRAIT if k in pct]
    orient = sorted(((k, pct[k]) for k in ORIENT if k in pct), key=lambda x: -x[1])

    ranked = career_scores(pct, stream)
    top8 = _pick_distinct(ranked, 8)
    best, alt = top8[:4], top8[4:]
    chosen = {c["id"] for c in top8}
    rest = [c for c in ranked if c["id"] not in chosen]

    strengths = []
    for k, p in apts[:4]:
        strengths.append({"title": APT[k][0], "pct": p, "text": APT[k][1], "helps": APT_WHY[k]})
    for k, p in sorted((x for x in traits if x[1] >= 60), key=lambda x: -x[1])[:2]:
        strengths.append({"title": TRAIT[k][0], "pct": p, "text": TRAIT[k][1], "helps": TRAIT_WHY[k]})

    interest = {
        "bars": [{"label": CLUSTERS[k], "pct": p} for k, p in clusters],
        "areas": [{"name": CLUSTERS[k], "pct": p, "answers": evidence(ans, qs, k, 2, 0.5)} for k, p in top3],
        "orientation": [f"You lean towards {ORIENT[k]}." for k, p in orient[:3] if p >= 55] or ["Your work-style preferences are quite balanced right now."],
    }
    persona = {"summary": _personality_summary(pct),
               "bars": [{"label": TRAIT[k][0], "pct": p, "level": _level(p), "text": TRAIT[k][1] if _level(p) == "High" else TRAIT[k][2] if _level(p) == "Low" else "You sit in the middle, so you can adapt either way."} for k, p in traits]}
    aptitude = [{"label": APT[k][0], "pct": p, "band": _band(p), "text": APT[k][1]} for k, p in apts]

    # ---- 6. stream + career fitment
    streamfit = {"stream": STREAM_LABEL.get(stream, "Not decided yet"), "chosen": bool(stream)}
    if stream:
        by = lambda f: [c for c in ranked if c["fit"] == f]
        streamfit["text"] = (f"You selected {STREAM_LABEL[stream]}. We used it to put realistic routes first, but we did not limit your options. "
                             "Careers are grouped by how easily your stream leads to them.")
        streamfit["match"] = [{"name": c["name"], "score": c["score"]} for c in by("match")[:5]]
        streamfit["cross"] = [{"name": c["name"], "score": c["score"], "note": f"Possible with subjects: {c['stream']}"} for c in by("cross")[:5]]
        streamfit["bridge"] = [{"name": c["name"], "score": c["score"], "route": bridge_text(CODE.get(c["id"], "12th"), stream)} for c in by("bridge")[:4]]
    else:
        dirs = []
        for label, s in STREAM_DIRECTIONS.items():
            pr = _pick_distinct([c for c in ranked if c["id"] in STREAM_PRIORITY[s]], 3)
            avg = round(_mean(c["score"] for c in pr))
            dirs.append({"label": label, "avg": avg, "careers": [c["name"] for c in pr],
                         "why": f"Your answers fit {' and '.join(CLUSTERS[c['cluster']] for c in pr[:2])} here (average match {avg}%).",
                         "explore": f"Next: read about {pr[0]['name']} and try this: {GUIDE[pr[0]['cluster']][3]}"})
        streamfit["text"] = "You have not chosen a stream yet, and we will not force one. Here are three directions your answers could fit. Explore them before you decide."
        streamfit["directions"] = sorted(dirs, key=lambda d: -d["avg"])

    fitment = [{"rank": i + 1, "name": c["name"], "score": c["score"], "interest": c["interest"], "aptitude": c["aptitude"], "fit": FIT_LABEL[c["fit"]], "fit_key": c["fit"]}
               for i, c in enumerate(ranked[:10])]
    recommended = [_card(c, pct, ans, qs, ranked, "Best fit", stream) for c in best] + [_card(c, pct, ans, qs, ranked, "Good alternative", stream) for c in alt]

    # ---- 9. careers to explore (always 2-3)
    top_fields = {c["cluster"] for c in top8}
    cand = sorted(rest, key=lambda c: (-c["interest"], -c["score"]))
    explore, used = [], set()
    for want_new in (True, False):
        for c in cand:
            if len(explore) == 3:
                break
            if c["id"] in used or (want_new and c["cluster"] in top_fields):
                continue
            weak = min(c["apts"], key=lambda a: pct.get(a, 50))
            if pct.get(weak, 50) >= 60 and len(explore) >= 2:
                continue
            used.add(c["id"])
            explore.append({"name": c["name"], "score": c["score"], "skill": APT[weak][0], "tip": APT_BUILD[weak], "fit": FIT_LABEL[c["fit"]],
                            "text": f"You show some interest in {CLUSTERS[c['cluster']]} ({c['interest']}%). To make it work, build one skill first: {APT[weak][0].lower()} (now {pct.get(weak, 50)}%). Try this: {APT_BUILD[weak]}."})
        if len(explore) >= 2:
            break
    # ---- 10. careful
    careful = []
    for c in sorted([x for x in rest if x["id"] not in used], key=lambda c: c["score"])[:3]:
        weak = min(c["apts"], key=lambda a: pct.get(a, 50))
        careful.append({"name": c["name"], "score": c["score"], "fit": FIT_LABEL[c["fit"]],
                        "text": f"Lower current interest, not a permanent no. Your interest in {CLUSTERS[c['cluster']]} is {c['interest']}% and {APT[weak][0].lower()} is {pct.get(weak, 50)}%.",
                        "change": f"What would need to change: your interest in this field would need to grow (try a small test first: {GUIDE[c['cluster']][5]}), and you would build {APT[weak][0].lower()}."})

    # ---- 11. education
    se = STREAM_EDU[stream]
    top_keys = [k for k, _ in top3]
    education = {"stream": streamfit["stream"], "subjects": se["subjects"], "courses": se["courses"], "exams": se["exams"], "free": se["free"], "cross": se["cross"],
                 "fields": [{"cluster": CLUSTERS[k], "subjects": GUIDE[k][0], "note": GUIDE[k][1], "free": GUIDE[k][2]} for k in top_keys],
                 "told_us": answers_of_kind(ans, qs, "path")}

    # ---- 12. plan
    g, g2 = GUIDE[top_keys[0]], GUIDE[top_keys[1]]
    tb = best[0]
    gap = min(tb["apts"], key=lambda a: pct.get(a, 50))
    step = STEP.get(tb["id"]) or g[5]
    plan = {
        "improve": [f"Build {APT[gap][0].lower()} (now {pct.get(gap, 50)}%), which {tb['name']} needs. Try this: {APT_BUILD[gap]}.", f"Keep up your school or course subjects: {g[0]}.", "Write one short page a week about what you learned, to practise clear writing."],
        "months": [
            {"when": "Months 1–2: Explore", "tasks": [f"Free course: {g[2]}", f"Read about {best[0]['name']} and {best[1]['name']}. Write what excites you and what worries you.", f"Speak to: {g[4]}."]},
            {"when": "Months 3–4: Try", "tasks": [f"Small project: {g[3]}", f"Real-world activity: {step}", f"Second direction ({CLUSTERS[top_keys[1]]}): {g2[3]}"]},
            {"when": "Months 5–6: Decide", "tasks": [f"Test without spending money: {g[5]}", "Compare what you enjoyed, what was hard and what you want to go deeper into.", "Retake this assessment and see what changed. Discuss it with a counsellor."]},
        ],
        "course": g[2], "project": g[3], "person": g[4], "activity": step,
        "free_test": f"Before paying for any course or coaching, use free material first ({g[2].split(',')[0].replace('Free: ', '')}) and finish one small project. Spend money only after you still enjoy it.",
    }

    # ---- 13. parents
    pressure = answers_of_kind(ans, qs, "pressure")
    parents = [
        ("Career choice", (f"You said your family expects: “{profile['family']}”. " if profile["family"] else "") + f"{best[0]['name']} and {best[1]['name']} came up as good matches for me. What do you think of them, and what worries you?"),
        ("Budget", "What can our family spend on studies, and which scholarships, government colleges or education loans could we use?"),
        ("Location", "Which of these careers are possible near our home, and which would need me to study or work in another city?"),
        ("Backup plan", "If my first choice does not work out, what is our backup option, and how can I keep learning in the meantime?"),
        ("Counselling", "Can we meet a career counsellor or someone who works in these fields before we decide?"),
    ]
    next_steps = [f"Read this report with a parent or counsellor and pick two careers to explore first: {best[0]['name']} and {best[1]['name']}.",
                  f"Start your first small project this month: {g[3]}", f"Talk to one real professional this month: {g[4]}."]

    # ---- 14. final
    avg_note = "Marks show only one side of you. This report also looked at your interests, personality and skills." + (f" You told us your marks: “{profile['marks']}”. Many careers depend more on skills, practice and steady effort than on a single mark." if profile["marks"] else "")
    means = [
        ("What if I choose the wrong career?", "Very few choices are final. Many skills carry over between careers, and people change direction at 25, 30 and 40. A small trial, an internship or a short course will tell you more than worrying will."),
        ("My parents want another path.", "Their concern usually comes from wanting you to be safe. Show them this report and your plan, ask what worries them, and look for options that respect their worries and your strengths. A counsellor can help both sides."),
        ("I do not know my passion.", "Passion usually grows after you try things; it rarely arrives first. Your high-scoring areas are a good place to start experimenting."),
        ("I am average in studies.", avg_note),
        ("I like many things.", f"That is a strength. Your top areas were {CLUSTERS[top_keys[0]]}, {CLUSTERS[top_keys[1]]} and {CLUSTERS[top_keys[2]]}. Use the 6-month plan to test two of them and see which one you enjoy when it gets hard."),
        ("I am afraid of failure.", "Fear of failure is normal, and it means you care. Start small, treat mistakes as practice, and measure progress against your own last month, not against others."),
    ]
    if profile["concerns"]:
        means.insert(0, (f"You told us: “{profile['concerns']}”", "Thank you for sharing this. Please discuss it with a counsellor or a trusted adult too. This report cannot know your full situation, but it can be a starting point."))
    final = ("Nothing in this report is a guarantee. It is based on how you answered today, and you may answer differently next year. "
             f"{first}, you have strengths to build on and several directions worth testing.")

    return {
        "meta": {"answered": len(ans), "total": len(qs), "stream": streamfit["stream"]},
        "sections": {"snapshot": _snapshot(profile, stream, top3, top_cl, ans, qs, spread, first), "strengths": strengths, "interest": interest,
                     "personality": persona, "aptitude": aptitude, "streamfit": streamfit, "fitment": fitment, "recommended": recommended,
                     "explore": explore, "careful": careful, "education": education, "plan": plan, "parents": parents, "pressure": pressure,
                     "next_steps": next_steps, "means": means, "final": final, "closing": CLOSING},
        "top": [{"name": CLUSTERS[k], "pct": p} for k, p in top3],
    }
