"""The 100-question assessment.

Dimension keys
  clusters   : tech health biz design media law gov edu eng sci agri entre
  aptitudes  : a_logic a_num a_verbal a_creative a_tech a_people a_organise a_learn a_calm
  personality: p_logic p_structure p_social p_risk p_adapt p_pressure p_indep p_lead p_detail p_novelty p_empathy p_compete
  orientation: o_hands o_ideas o_people o_visible o_deep o_resp o_start o_improve o_teach
A leading "-" on a key means the answer is reversed (a high answer lowers that dimension).
S = 5-point scale question, C = pick-one question where each option carries its own weights.
"""
SCALE = ["Not at all", "A little", "Somewhat", "Mostly", "Definitely"]


def S(text, w): return {"type": "scale", "text": text, "w": w}


def C(text, opts): return {"type": "choice", "text": text, "options": [{"label": l, "w": w} for l, w in opts]}


ORIENTATION = [
    C("When you have free time, what do you naturally choose to do?", [
        ("Build, fix or try out something with my hands or on a device", {"tech": .6, "eng": 1, "o_hands": 1}),
        ("Read, learn or find out how things work", {"sci": 1, "edu": .5, "o_ideas": 1, "o_deep": .7}),
        ("Draw, write, edit, make videos or music", {"design": 1, "media": 1, "o_ideas": .5}),
        ("Meet, talk to or help people", {"health": .6, "edu": 1, "o_people": 1}),
        ("Go outside, play sports or be around nature", {"agri": 1, "edu": .3, "o_hands": .5}),
        ("Plan something or organise things around me", {"biz": .7, "gov": .6, "entre": .6, "o_resp": .5})]),
    C("Do you prefer fixing a practical problem or discussing an idea?", [
        ("Fixing a practical problem", {"o_hands": 1, "eng": .6, "tech": .4}),
        ("A bit of both", {"o_hands": .5, "o_ideas": .5}),
        ("Discussing an idea", {"o_ideas": 1, "law": .5, "media": .5, "edu": .4})]),
    S("Do you enjoy working with machines, tools, or technology?", {"tech": 1, "eng": 1, "o_hands": .6}),
    S("Do you enjoy planning events, managing people, or organising tasks?", {"biz": .7, "gov": .5, "entre": .6, "o_resp": .6, "a_organise": .3}),
    S("Do you enjoy convincing someone to accept your idea?", {"biz": .8, "law": .8, "media": .4, "entre": .6}),
    S("Do you enjoy creating designs, videos, art, music, or content?", {"design": 1, "media": 1}),
    S("Do you enjoy studying data, patterns, or numbers?", {"tech": .7, "sci": .8, "biz": .6, "o_deep": .7}),
    S("Do you enjoy helping someone who is stressed, sick, or confused?", {"health": 1, "edu": .8, "o_people": .8, "p_empathy": .5}),
    S("Do you enjoy learning about laws, rules, justice, or government?", {"law": 1, "gov": 1}),
    S("Do you enjoy exploring nature, animals, plants, or the environment?", {"agri": 1, "sci": .5}),
    S("Do you prefer a job where you can see a visible result?", {"o_visible": 1, "eng": .5, "design": .3}),
    S("Do you prefer a job where you can think deeply and analyse?", {"o_deep": 1, "sci": .6, "tech": .4, "law": .3}),
    S("Do you prefer a job where you meet many people?", {"o_people": 1, "p_social": .6, "biz": .3, "media": .3}),
    S("Do you prefer a job where you can work independently?", {"p_indep": 1}),
    S("Do you prefer a job where you can lead a team?", {"p_lead": 1, "o_resp": .5, "biz": .3, "gov": .3}),
    C("Do you prefer working in an office, hospital, lab, field, studio, or outdoors?", [
        ("Office", {"biz": 1, "tech": .7, "law": .6, "gov": .6}),
        ("Hospital or clinic", {"health": 1}),
        ("Lab", {"sci": 1, "health": .3}),
        ("Field or site", {"eng": 1, "agri": .6, "gov": .3}),
        ("Studio", {"design": 1, "media": 1}),
        ("Outdoors", {"agri": 1, "eng": .4})]),
    S("Do you enjoy taking responsibility when something goes wrong?", {"o_resp": 1, "p_pressure": .6, "p_lead": .5}),
    S("Do you enjoy starting something new rather than maintaining what already exists?", {"o_start": 1, "entre": 1, "p_novelty": .5}),
    S("Do you enjoy improving a process, product, or system?", {"o_improve": 1, "eng": .4, "tech": .4, "biz": .4}),
    S("Do you enjoy teaching or guiding others?", {"o_teach": 1, "edu": 1, "p_empathy": .3}),
]

INTEREST = [
    C("Which activity would you choose if all options were equally paid?", [
        ("Building apps, software or machines", {"tech": 1, "eng": .6}),
        ("Treating or caring for people", {"health": 1}),
        ("Designing, filming or creating", {"design": 1, "media": .8}),
        ("Handling money, selling or running a business", {"biz": 1, "entre": .7}),
        ("Teaching, counselling or guiding", {"edu": 1}),
        ("Working on law, justice or public service", {"law": .8, "gov": 1}),
        ("Farming, animals or the environment", {"agri": 1}),
        ("Research and discovery", {"sci": 1})]),
    S("Would you enjoy building an app or website?", {"tech": 1, "design": .3}),
    S("Would you enjoy conducting a science experiment?", {"sci": 1, "health": .3}),
    S("Would you enjoy treating or caring for patients?", {"health": 1}),
    S("Would you enjoy designing a logo, poster, or product?", {"design": 1}),
    S("Would you enjoy writing an article, script, or story?", {"media": 1, "edu": .2}),
    S("Would you enjoy managing money, investments, or accounts?", {"biz": 1}),
    S("Would you enjoy selling a product or service?", {"biz": .8, "entre": .8}),
    S("Would you enjoy arguing a case in front of people?", {"law": 1, "gov": .3, "media": .2}),
    S("Would you enjoy investigating a crime or solving a mystery?", {"law": .8, "sci": .5, "gov": .4}),
    S("Would you enjoy cooking, baking, or food presentation?", {"entre": .6, "design": .4}),
    S("Would you enjoy working with children?", {"edu": 1, "health": .2}),
    S("Would you enjoy working with animals?", {"agri": 1, "health": .4}),
    S("Would you enjoy working with plants, farming, or environment projects?", {"agri": 1, "sci": .3}),
    S("Would you enjoy working in films, media, or entertainment?", {"media": 1, "design": .5}),
    S("Would you enjoy working in sports, fitness, or coaching?", {"edu": .6, "health": .5}),
    S("Would you enjoy working in travel, hotels, or tourism?", {"biz": .5, "entre": .4, "p_social": .3}),
    S("Would you enjoy working in fashion, beauty, or lifestyle?", {"design": 1, "entre": .3}),
    S("Would you enjoy working in government, public service, or policy?", {"gov": 1, "law": .3}),
    S("Would you enjoy working in engineering, construction, or manufacturing?", {"eng": 1}),
    S("Would you enjoy working in psychology, counselling, or human behaviour?", {"edu": .8, "health": .6, "sci": .3}),
    S("Would you enjoy working with AI, robotics, or automation?", {"tech": 1, "eng": .6, "sci": .3}),
    S("Would you enjoy working in cybersecurity or protecting digital systems?", {"tech": 1, "law": .2}),
    S("Would you enjoy working in research or discovery?", {"sci": 1}),
    S("Would you enjoy working in a startup environment?", {"entre": 1, "tech": .3, "p_risk": .4}),
    S("Would you enjoy working with international clients or teams?", {"biz": .5, "tech": .3, "media": .2, "p_social": .3}),
    S("Would you enjoy creating a business from an idea?", {"entre": 1, "biz": .5}),
    S("Would you enjoy making educational videos or teaching online?", {"edu": .8, "media": .8}),
    S("Would you enjoy working behind the camera rather than in front of it?", {"media": .8, "design": .4, "p_indep": .3}),
    S("Would you enjoy a job where you can create something people use daily?", {"tech": .5, "design": .5, "eng": .5, "entre": .5, "o_visible": .5}),
]

PERSONALITY = [
    C("When a difficult task is given, what is your first reaction?", [
        ("Break it into small steps and start", {"a_organise": .6, "p_structure": 1}),
        ("Look for a smarter way or research it first", {"a_logic": .6, "p_logic": 1}),
        ("Ask someone for help or ideas", {"p_social": 1, "a_people": .5}),
        ("Feel nervous, but try anyway", {"p_pressure": .5, "a_calm": .4}),
        ("Want to delay it or avoid it", {})]),
    C("Do you usually make decisions using logic or feelings?", [
        ("Mostly logic", {"p_logic": 1}),
        ("Logic first, then feelings", {"p_logic": .7, "p_empathy": .3}),
        ("Both equally", {"p_logic": .5, "p_empathy": .5}),
        ("Feelings first, then logic", {"p_logic": .3, "p_empathy": .7}),
        ("Mostly feelings", {"p_empathy": 1})]),
    C("Do you prefer clear instructions or freedom to decide?", [
        ("Clear instructions", {"p_structure": 1}),
        ("Mostly instructions, with some freedom", {"p_structure": .7, "p_indep": .3}),
        ("Mostly freedom, with some guidance", {"p_structure": .3, "p_indep": .7}),
        ("Full freedom to decide", {"p_indep": 1, "p_risk": .3})]),
    C("Do you get energy from being around people or being alone?", [
        ("Around people", {"p_social": 1}),
        ("A mix of both", {"p_social": .5, "p_indep": .3}),
        ("Being alone", {"p_indep": 1})]),
    C("Do you prefer speaking first or listening first in a group?", [
        ("Speaking first", {"p_lead": 1, "p_social": .7, "a_verbal": .4}),
        ("Depends on the group", {"p_lead": .4, "p_social": .4}),
        ("Listening first", {"p_empathy": .6, "p_detail": .4})]),
    C("Do you like taking risks or playing it safe?", [
        ("I like taking risks", {"p_risk": 1, "entre": .3}),
        ("Calculated risks", {"p_risk": .6, "p_logic": .3}),
        ("I prefer to play it safe", {"p_structure": .5, "gov": .2})]),
    S("Do you get upset when plans change suddenly?", {"-p_adapt": 1}),
    C("Do you prefer detailed planning or adjusting as you go?", [
        ("Detailed planning", {"p_structure": 1, "p_detail": .5}),
        ("A rough plan, then adjust", {"p_structure": .5, "p_adapt": .5}),
        ("Adjusting as I go", {"p_adapt": 1, "p_novelty": .4})]),
    S("Do you like competition?", {"p_compete": 1}),
    S("Do you like routine?", {"p_structure": 1}),
    S("Do you like surprises?", {"p_adapt": .7, "p_novelty": 1}),
    S("Do you prefer finishing one task completely before starting another?", {"p_structure": .6, "p_detail": .6}),
    S("Do you handle pressure well?", {"p_pressure": 1, "a_calm": .4}),
    S("Do you get bored easily with repeated work?", {"p_novelty": 1, "-p_structure": .4}),
    C("Do you prefer praise, independence, money, or impact as motivation?", [
        ("Praise and recognition", {"p_compete": .5, "media": .3}),
        ("Independence", {"p_indep": 1, "entre": .3}),
        ("Money and security", {"biz": .4, "p_structure": .3}),
        ("Impact on people or society", {"health": .5, "edu": .5, "gov": .5, "p_empathy": .5})]),
    S("Do you feel comfortable speaking to unfamiliar people?", {"p_social": 1, "a_verbal": .3}),
    C("Do you prefer following rules or questioning them?", [
        ("Following rules", {"p_structure": .6, "gov": .3, "law": .2}),
        ("Following rules, but asking why", {"p_structure": .3, "p_logic": .3}),
        ("Questioning them", {"p_novelty": .6, "p_risk": .4, "entre": .3})]),
    S("Do you like being recognised for your work?", {"p_compete": .5, "media": .3}),
    C("Do you prefer stability or variety?", [
        ("Stability", {"p_structure": 1, "gov": .3}),
        ("A bit of both", {"p_structure": .4, "p_novelty": .4}),
        ("Variety", {"p_novelty": 1, "p_adapt": .5})]),
    C("Do you prefer leading, supporting, or working alone?", [
        ("Leading", {"p_lead": 1}),
        ("Supporting the team", {"p_empathy": .6, "p_social": .4}),
        ("Working alone", {"p_indep": 1})]),
    S("Do you get stressed when many people depend on you?", {"-p_pressure": 1, "-p_lead": .4}),
    S("Do you like solving conflicts between people?", {"p_empathy": 1, "a_people": .5, "p_lead": .3}),
    C("Do you pay more attention to big ideas or small details?", [
        ("Big ideas", {"p_novelty": .5, "design": .2, "entre": .3}),
        ("Both", {"p_detail": .5}),
        ("Small details", {"p_detail": 1})]),
    C("Do you prefer practical results or creative possibilities?", [
        ("Practical results", {"o_hands": .5, "o_visible": .5, "eng": .3}),
        ("A mix of both", {"o_ideas": .3, "o_visible": .3}),
        ("Creative possibilities", {"o_ideas": 1, "design": .3, "media": .3})]),
    S("Do you feel confident trying something you have never done before?", {"p_novelty": 1, "p_risk": .5}),
]

APTITUDE = [
    S("Can you understand a new concept quickly after one explanation?", {"a_learn": 1, "a_logic": .3}),
    S("Are you good at spotting mistakes or errors?", {"a_detail": 1, "p_detail": .7}),
    S("Are you good at mental calculations?", {"a_num": 1}),
    S("Are you good at remembering information?", {"a_learn": 1}),
    S("Are you good at understanding maps, diagrams, or charts?", {"a_logic": .6, "a_num": .3, "a_creative": .3}),
    S("Are you good at visualising how something will look before making it?", {"a_creative": 1, "a_tech": .3}),
    S("Are you good at identifying patterns?", {"a_logic": 1, "a_num": .4}),
    S("Are you good at logical reasoning?", {"a_logic": 1}),
    S("Are you good at verbal communication?", {"a_verbal": 1, "a_people": .3}),
    S("Are you good at writing clearly?", {"a_verbal": 1}),
    S("Are you good at public speaking?", {"a_verbal": .7, "p_social": .5, "p_lead": .4}),
    S("Are you good at drawing or visual design?", {"a_creative": 1}),
    S("Are you good at physical coordination or sports?", {"a_calm": .2, "a_tech": .2}),
    S("Are you good at understanding emotions and body language?", {"a_people": 1, "p_empathy": .5}),
    S("Are you good at negotiating or persuading?", {"a_people": .7, "a_verbal": .5, "p_lead": .3}),
    S("Are you good at organising information?", {"a_organise": 1, "p_structure": .3}),
    S("Are you good at learning software or digital tools?", {"a_tech": 1, "a_learn": .4}),
    S("Are you good at repairing or assembling things?", {"a_tech": 1}),
    S("Are you good at noticing sounds, rhythm, or music?", {"a_creative": .6, "media": .3}),
    S("Are you good at multitasking?", {"a_organise": .8, "p_adapt": .3}),
    S("Are you good at staying calm in an emergency?", {"a_calm": 1, "p_pressure": .6}),
    S("Are you good at explaining a difficult topic to someone else?", {"a_verbal": .7, "a_people": .5, "o_teach": .6}),
    S("Are you good at finding alternative solutions when the first plan fails?", {"a_logic": .6, "a_calm": .5, "p_adapt": .5}),
    S("Are you good at observing small changes around you?", {"a_detail": .7, "a_people": .3, "a_logic": .3}),
    S("Are you good at turning an idea into an action plan?", {"a_organise": 1, "o_start": .4, "p_lead": .3}),
]

SECTIONS = [("Orientation", ORIENTATION), ("Interest", INTEREST), ("Personality", PERSONALITY), ("Aptitude", APTITUDE)]
QUESTIONS = []
for _name, _qs in SECTIONS:
    for _q in _qs:
        QUESTIONS.append({**_q, "id": len(QUESTIONS), "section": _name})
assert len(QUESTIONS) == 100, len(QUESTIONS)


def public_questions():
    """What the browser sees: no scoring weights."""
    out = []
    for q in QUESTIONS:
        o = {"id": q["id"], "section": q["section"], "text": q["text"], "type": q["type"]}
        o["options"] = SCALE if q["type"] == "scale" else [x["label"] for x in q["options"]]
        out.append(o)
    return out
