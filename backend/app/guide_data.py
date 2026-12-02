"""Extra careers, stream rules and plain-language reasons used by the report."""
from .careers_data import CAREERS, CLUSTERS, GUIDE

_NEW = [
    ("cs", "Company Secretary", "biz", "Commerce preferred; open to any stream after 12th",
     "Reading rules closely, writing, accuracy, ethics, long-term study",
     "CS Foundation after 12th (ICSI) → Executive → Professional with training; B.Com / BBA alongside",
     "Office-based; company law, compliance and meetings",
     "Steady demand in companies for compliance roles; the course needs regular study.",
     ["a_detail", "a_verbal", "a_organise"], ["p_structure", "p_detail"]),
    ("bizan", "Business Analyst", "biz", "Any stream; Maths/Commerce helps",
     "Excel, spotting problems, communication, simple data analysis",
     "B.Com / BBA / BCA / B.Tech → MBA or analytics certificates (Excel, SQL, Power BI)",
     "Office-based; works between business teams and technical teams",
     "Good demand as companies use more data; projects and certificates help freshers.",
     ["a_logic", "a_num", "a_verbal"], ["p_logic", "p_social"]),
    ("digi", "Digital Marketing Professional", "media", "Any stream",
     "Writing, social media, basic design, tracking results with numbers, creativity",
     "Any degree or diploma + certificates (Google Digital Garage, Meta Blueprint); build a small page or blog",
     "Office or remote; fast-changing and result-driven",
     "Many entry options and freelance work; pay grows with proven results.",
     ["a_creative", "a_verbal", "a_tech"], ["p_novelty", "p_compete"]),
    ("webdev", "Web Developer", "tech", "Any stream; Diploma/ITI (computer) students can start directly",
     "HTML/CSS/JavaScript, problem solving, patience, learning online",
     "Diploma in Computer / BCA / B.Sc CS / B.Tech, or free online courses + a portfolio of small websites",
     "Desk-based or remote; project-based",
     "Many small business and startup jobs; a portfolio matters more than marks.",
     ["a_tech", "a_logic", "a_learn"], ["p_novelty", "p_indep"]),
    ("itsup", "Software / IT Support Technician", "tech", "Any stream; Diploma/ITI (COPA/IT) are good starts",
     "Troubleshooting computers and networks, patience, talking to users",
     "ITI COPA / Diploma / BCA + certificates (CompTIA A+, Networking basics, Microsoft)",
     "Office or on-site; helping users solve problems",
     "Easy entry and steady jobs; growth into networking or cloud with more certificates.",
     ["a_tech", "a_people", "a_calm"], ["p_structure", "p_pressure"]),
    ("cad", "CAD Designer / Draftsman", "eng", "Diploma/ITI (Draughtsman, Mechanical, Civil) or Science",
     "Reading drawings, accuracy, CAD software (AutoCAD, SolidWorks), visualising",
     "ITI Draughtsman / Diploma / B.E, then CAD certificates (AutoCAD, Revit, SolidWorks)",
     "Desk-based in design offices or factories",
     "Steady in manufacturing, construction and design firms; skills in 3D software help.",
     ["a_creative", "a_detail", "a_tech"], ["p_detail", "p_structure"]),
    ("eltech", "Electrical / Mechanical Technician", "eng", "ITI or Diploma (Science students can join diploma/ITI too)",
     "Hands-on repair, safety, reading circuits/drawings, accuracy",
     "ITI (Electrician/Fitter/Mechanic) or Diploma in EEE/Mechanical; apprenticeships; later lateral entry into B.E/B.Tech",
     "Workshop, plant or site work; practical and physically active",
     "Quick path to work with steady demand; supervisors, contractors and business owners come from here.",
     ["a_tech", "a_detail", "a_calm"], ["p_structure", "p_pressure"]),
    ("govtech", "Government Technical Jobs (TNEB, Railways, PSUs, ITI/Diploma posts)", "gov", "ITI or Diploma (Science for some posts)",
     "Technical skill, exam preparation, discipline",
     "ITI/Diploma → apprenticeship (Apprentices Act) → exams for TNEB, Railways (RRB), PSUs and state technical posts",
     "Plant, depot or office; fixed hours and stable pay",
     "Secure jobs with benefits; competition is high, so keep a skill-based backup.",
     ["a_tech", "a_learn", "a_detail"], ["p_structure", "p_pressure"]),
    ("cert", "Skill-Certification Careers (Solar, EV, HVAC, CNC, Networking)", "eng", "Any stream; ITI/Diploma give a strong base",
     "Hands-on learning, safety, using modern tools, staying updated",
     "Short certified courses (NSDC / Skill India, company training, ITI add-on courses)",
     "Field or workshop work; project and service based",
     "Growing with solar, EV and automation; income grows with certified skills and experience.",
     ["a_tech", "a_learn", "a_calm"], ["p_novelty", "p_adapt"]),
    ("biotech", "Biotechnology Professional", "sci", "Science with Biology (and Chemistry)",
     "Biology and chemistry, lab accuracy, patience, data skills",
     "B.Sc / B.Tech Biotechnology → M.Sc / M.Tech; labs, pharma, food and research firms",
     "Labs and research units; careful, step-by-step work",
     "Growing but research-heavy; higher studies improve opportunities.",
     ["a_detail", "a_logic", "a_learn"], ["p_detail", "p_logic"]),
    ("social", "Social Worker", "gov", "Any stream (Arts/Sociology common)",
     "Empathy, listening, patience, community work, writing reports",
     "BSW / BA Sociology → MSW; NGOs, hospitals, schools, government welfare schemes",
     "Field visits and community work; emotionally demanding",
     "Modest pay at the start; meaningful work with steady demand in NGOs and welfare departments.",
     ["a_people", "a_calm", "a_verbal"], ["p_empathy", "p_social"]),
    ("event", "Event Manager", "biz", "Any stream",
     "Planning, handling people, budgets, staying calm, quick decisions",
     "BBA / Event Management / Hotel Management degree or diploma; start by volunteering at college and local events",
     "On-site, deadline-driven, long irregular hours",
     "Good scope in weddings, corporate and cultural events; income depends on your network and reputation.",
     ["a_organise", "a_people", "a_calm"], ["p_lead", "p_adapt"]),
    ("trans", "Language / Translation Professional", "media", "Arts or any stream with strong languages",
     "Two or more languages, writing, accuracy, cultural understanding",
     "BA English/Tamil/Hindi or foreign languages, translation certificates; freelance or agency work",
     "Desk-based or freelance; independent and detail-heavy",
     "Steady freelance and company work in subtitling, content and government translation; strong writers do best.",
     ["a_verbal", "a_detail", "a_learn"], ["p_indep", "p_detail"]),
]
_KEYS = ("id", "name", "cluster", "stream", "skills", "path", "style", "growth", "apts", "traits")
CAREERS.extend(dict(zip(_KEYS, c)) for c in _NEW)
BY_ID = {c["id"]: c for c in CAREERS}
BY_ID["hr"]["name"] = "HR / Operations Manager"
BY_ID["policy"]["name"] = "Public Policy Analyst"

# Which streams can reach a career directly. Anything not listed here is reachable by a bridge route.
_ALL = ["Science", "Commerce", "Arts", "Diploma", "ITI"]
_NOITI = ["Science", "Commerce", "Arts"]  # needs a 12th pass; Diploma/ITI reach it via NIOS 12th
OPEN = {k: _ALL for k in ("uiux anim fashion journal film edtube pr coach mkt founder chef govjob digi webdev itsup cert event").split()}
OPEN.update({k: _NOITI for k in ("swdev data cyber psych teacher ca fin hotel hr lawyer legal ias policy cs bizan social trans").split()})
OPEN.update({k: _NOITI + ["Diploma"] for k in ("swdev data cyber").split()})
OPEN.update({k: ["Science", "Diploma"] for k in ("ai mech robot agriofficer").split()})
OPEN.update({k: ["Science"] for k in ("arch doctor nurse pharma forensic research vet env biotech").split()})
OPEN.update({k: ["Diploma", "ITI", "Science"] for k in ("trade cad eltech govtech").split()})
CODE = {}
for _k, _v in OPEN.items():
    CODE[_k] = "tech" if _v == ["Diploma", "ITI", "Science"] else "dip" if _v == ["Science", "Diploma"] else "sci" if _v == ["Science"] else "any" if _v == _ALL else "12th"

STREAM_PRIORITY = {
    "COMMERCE": ["legal", "lawyer", "ca", "cs", "bizan", "digi", "hr", "fin", "founder", "swdev", "cyber", "data"],
    "SCIENCE": ["swdev", "ai", "cyber", "data", "mech", "doctor", "nurse", "research", "biotech", "arch", "env"],
    "ARTS": ["lawyer", "psych", "teacher", "journal", "uiux", "social", "ias", "hotel", "event", "trans"],
    "DIPLOMA": ["eltech", "trade", "itsup", "cad", "webdev", "digi", "founder", "govtech", "cert", "mech"],
    "ITI": ["eltech", "trade", "itsup", "cad", "webdev", "digi", "founder", "govtech", "cert"],
}
STREAM_LABEL = {"SCIENCE": "Science", "COMMERCE": "Commerce", "ARTS": "Arts", "DIPLOMA": "Diploma", "ITI": "ITI"}


def bridge_text(code, stream):
    s = STREAM_LABEL.get(stream, "")
    if code == "sci":
        base = "This path normally needs Science subjects (Maths/Physics/Chemistry or Biology)."
        if s in ("Diploma", "ITI"):
            return base + " You do not have to leave your stream: complete 12th through NIOS (open school) with these subjects, or use diploma-to-degree routes where they exist, then join the degree. A counsellor can confirm the exact rules."
        return base + " You do not have to change your stream. Realistic routes: add the missing subjects through NIOS, take a bridge/foundation course, or choose a related degree open to your stream. Ask which subjects your target course accepts."
    if code == "dip":
        return ("This path is easiest with Science subjects or a Diploma. " + ("Diploma holders can often join B.E/B.Tech in the 2nd year (lateral entry)." if s == "Diploma" else "ITI students can move to a diploma or finish 12th via NIOS, then continue.")
                if s in ("Diploma", "ITI") else "This path is easiest with Science subjects or a Diploma. From your stream, the realistic route is a polytechnic diploma followed by lateral entry to B.E/B.Tech, or a related degree like BCA/B.Sc.")
    if code == "12th":
        return "Usually needs a 12th pass and then a degree. " + ("You can complete 12th through NIOS (open school) and then join the degree course." if s in ("Diploma", "ITI") else "Check the eligibility of the course you want.")
    if code == "tech":
        return "This career needs hands-on technical training. Realistic routes: join an ITI trade or a polytechnic diploma, or a short skill-certification course, and build practical experience."
    return ""


# One-line "what this job really is" (used to tell similar careers apart)
WHAT = {
    "swdev": "builds apps and software products by writing code", "data": "studies numbers and data to help organisations decide",
    "cyber": "protects computers and networks from attacks", "ai": "builds smart machines and AI systems (needs strong maths and coding)",
    "mech": "designs and manages machines, buildings or power systems, with site and plant visits", "robot": "builds robots and electronic automation systems",
    "trade": "uses trade skills to install, repair and maintain machines and electrical systems", "arch": "designs buildings and spaces",
    "uiux": "designs how apps, websites and brands look and feel", "anim": "creates animation, games and visual effects",
    "fashion": "designs clothes, accessories and products", "journal": "researches and writes news and stories", "film": "makes films, videos and edits visual content",
    "edtube": "teaches or entertains an online audience through videos and courses", "pr": "builds an organisation's public image and handles communication",
    "doctor": "diagnoses and treats patients (long study, high responsibility)", "nurse": "cares for patients and supports doctors, or works in allied health fields like physio and lab",
    "pharma": "prepares and advises on medicines, or works in pharma production and research", "psych": "helps people with emotions and behaviour through counselling and therapy",
    "teacher": "teaches students in a school or college", "coach": "trains people in sports and fitness", "ca": "handles accounts, tax and audit for businesses",
    "fin": "works with banks, loans, investments and financial analysis", "mkt": "sells and promotes products and services to customers", "hotel": "runs hotels, travel and tourism services",
    "hr": "manages people and daily operations in a company", "founder": "starts and runs their own business", "chef": "cooks and builds food businesses",
    "lawyer": "does court work, handles clients and cases, and argues in front of a judge", "legal": "gives office-based legal advice and contract work for companies",
    "forensic": "studies evidence in labs and investigations", "ias": "runs government administration and public policy at district and state level",
    "govjob": "works in government offices and banks through competitive exams", "policy": "researches problems and suggests government or NGO policies",
    "research": "runs experiments and creates new scientific knowledge", "agriofficer": "supports farmers and runs agriculture schemes or agri-businesses",
    "vet": "treats animals and protects animal health", "env": "protects forests, water and the environment through science and fieldwork",
    "cs": "keeps a company following company-law rules (compliance, meetings, filings)", "bizan": "finds business problems using data and explains solutions to managers",
    "digi": "promotes brands online using social media, ads and content", "webdev": "builds websites and web apps", "itsup": "fixes computer and network problems for users",
    "cad": "makes technical drawings and 3D models for machines and buildings", "eltech": "repairs and maintains electrical and mechanical equipment on site",
    "govtech": "works in government technical departments, mostly selected through exams", "cert": "uses short, certified skills in fast-growing areas like solar, EV and CNC",
    "biotech": "works with living cells and biology in labs for medicine, food and farming", "social": "supports poor or vulnerable people and communities directly",
    "event": "plans and runs weddings, functions and corporate events", "trans": "converts text and speech between languages",
}

# Why the student's answers matter for each field
FIELD_WHY = {
    "tech": "Technology work is about solving problems with computers and building things people use.",
    "health": "Healthcare work needs care for people, patience and calm under pressure.",
    "biz": "Business and finance work is about numbers, planning, customers and decisions.",
    "design": "Design careers reward imagination, a good eye and turning ideas into visuals.",
    "media": "Media careers are about telling stories and communicating clearly to an audience.",
    "law": "Law and justice work involves rules, reasoning, reading and speaking up for people.",
    "gov": "Public service work is about serving society, following systems and steady responsibility.",
    "edu": "Education and counselling are about guiding people and explaining things patiently.",
    "eng": "Engineering and technical trades are about building, repairing and making things work.",
    "sci": "Research and science work needs curiosity, patience and careful experiments.",
    "agri": "Agriculture and environment work is hands-on, outdoors and linked to nature.",
    "entre": "Entrepreneurship is about spotting a need, taking initiative and building something of your own.",
}
APT_WHY = {
    "a_logic": "Step-by-step thinking is used daily in this work.", "a_num": "Working comfortably with numbers is a daily part of this career.",
    "a_verbal": "Clear speaking and writing are used constantly with clients, teams or the public.", "a_creative": "Fresh ideas and a good sense of how things look matter in this work.",
    "a_tech": "Picking up tools, software and machines quickly is a core part of this job.", "a_people": "Understanding people helps you work with clients, patients, students or teams.",
    "a_organise": "Planning and keeping many things in order keeps projects and people on track.", "a_learn": "Learning and remembering new things quickly helps because this field keeps changing.",
    "a_calm": "Staying calm and finding another way when plans fail is needed in real work situations.", "a_detail": "Noticing small mistakes prevents big problems in this work.",
}
TRAIT_WHY = {
    "p_logic": "Many decisions here are made with facts and reasoning.", "p_structure": "Work in this field often follows clear steps, rules and deadlines.",
    "p_social": "You will meet and talk to many people, so liking people helps.", "p_risk": "Some uncertainty is part of this work, so being comfortable with risk helps.",
    "p_adapt": "Plans change often, and adapting quickly keeps you effective.", "p_pressure": "Deadlines and responsibility are part of this job, so handling pressure matters.",
    "p_indep": "You will often work on your own, deciding how to do the task.", "p_lead": "You will guide people or speak up first in many situations.",
    "p_detail": "Accuracy and finishing things properly matter a lot here.", "p_novelty": "The field keeps changing, so enjoying new things keeps you motivated.",
    "p_empathy": "Understanding people's feelings makes your work more effective and kind.", "p_compete": "Targets and competition are common, so enjoying them can keep you motivated.",
}
# Career-specific first steps (fall back to the field's general test)
STEP = {
    "lawyer": "Attend one mock-court session or visit a court hearing (open to the public), and speak to one lawyer.",
    "legal": "Speak to one corporate lawyer or company secretary and ask what a normal day of contract work looks like.",
    "swdev": "Build one tiny web page or app this month with a free course and show it to a friend.",
    "ca": "Keep your family's monthly accounts in an Excel sheet for 4 weeks and talk to a CA or accountant.",
    "doctor": "Spend a day at a clinic or health camp as a volunteer and note how you feel about long hours and responsibility.",
    "nurse": "Volunteer at a health camp or speak to a nurse about their daily work.",
}

STREAM_EDU = {
    "SCIENCE": {"subjects": "Maths, Physics, Chemistry (PCM) or Biology (PCB), English, Computer Science",
                "courses": "B.E / B.Tech, MBBS / BDS / B.Sc Nursing / B.Pharm, B.Sc (Physics, Chemistry, CS, Biotechnology), BCA, B.Arch, integrated M.Sc",
                "exams": "JEE Main / TNEA (engineering), NEET-UG (medical, nursing in some states), NATA (architecture), CUET / IISER-IAT (science degrees)",
                "free": "NPTEL, SWAYAM, Khan Academy, freeCodeCamp, CS50, DIKSHA",
                "cross": "Science keeps many doors open: Commerce-side careers (BBA, CA, finance), law (CLAT) and design (UCEED/NID) are also possible with your marks and interest."},
    "COMMERCE": {"subjects": "Accountancy, Economics, Business Studies, Maths (if available), English, Computer Applications",
                 "courses": "B.Com, BBA, BCA, CA / CMA / CS (professional courses), B.A. LLB (5-year integrated law), BBA Analytics, Banking and Finance degrees",
                 "exams": "CA Foundation, CS Foundation (ICSI), CLAT / TN law entrance (for law), CUET, bank exams after a degree",
                 "free": "NPTEL commerce/management courses, Khan Academy finance, SWAYAM, Excel and SQL on YouTube, Google Digital Garage",
                 "cross": "You can also reach IT (BCA, data and cyber certificates) and law without changing stream. Careers that need Biology or heavy Physics (like MBBS) would need a bridge route."},
    "ARTS": {"subjects": "English, Tamil/regional language, History, Political Science, Economics, Psychology, Sociology (whatever your school offers)",
             "courses": "BA (Psychology, English, Journalism, Sociology, Political Science), 5-year B.A. LLB, B.Ed, BSW / MSW, B.Des, Hotel Management, BCA",
             "exams": "CLAT (law), CUET (central universities), TNPSC / UPSC (later), NID DAT / UCEED (design), NCHMCT JEE (hotel management)",
             "free": "NPTEL humanities, SWAYAM, DIKSHA, Khan Academy, Google News Initiative, Coursera audit",
             "cross": "Arts leads to law, teaching, media, psychology and public service. Tech and design are open through BCA, design courses and short certificates, and Science careers need a bridge route."},
    "DIPLOMA": {"subjects": "Your diploma core subjects (EEE / Mechanical / Civil / Computer), Maths, Engineering Drawing, English",
                "courses": "Diploma → B.E / B.Tech through lateral entry (2nd year), BCA / B.Sc after 12th (NIOS if needed), skill certifications (AutoCAD, PLC, solar, networking)",
                "exams": "TNEA lateral entry (TANCET / LEET-type entry), RRB / TNEB / state technical exams, apprenticeship selections",
                "free": "NPTEL, SWAYAM, NSDC / Skill India, YouTube CAD and PLC tutorials, freeCodeCamp",
                "cross": "A diploma is a strong base. You can go up (B.E via lateral entry), sideways (IT, CAD, digital marketing) or into your own service business."},
    "ITI": {"subjects": "Your ITI trade theory and practical, basic Maths, Workshop Science, Engineering Drawing, English",
            "courses": "Apprenticeship, Diploma after ITI (lateral entry options), 12th through NIOS then BCA / B.Sc / B.Com, NSDC skill certifications",
            "exams": "Apprenticeship selection, RRB / TNEB / state technical posts, NIOS 12th exams for higher studies",
            "free": "Skill India Digital, NSDC, NPTEL basics, YouTube trade tutorials, Spoken English free classes",
            "cross": "ITI gets you working fast. If you want higher studies later, NIOS 12th and diploma routes are possible. Certifications can add IT, CAD or solar skills."},
    "": {"subjects": "Keep English, Maths and one science or commerce subject strong until you decide",
         "courses": "Look at B.Sc / B.Com / B.A. / BCA / Diploma options for the careers listed above",
         "exams": "Depends on the career: JEE / NEET (science), CA Foundation / CUET (commerce), CLAT / CUET (arts and law)",
         "free": "NPTEL, SWAYAM, Khan Academy, DIKSHA, freeCodeCamp",
         "cross": "Do not decide the stream in a hurry. Explore two directions with the 6-month plan below and talk to a counsellor."},
}
STREAM_DIRECTIONS = {"Science-oriented": "SCIENCE", "Commerce-oriented": "COMMERCE", "Arts-oriented": "ARTS"}
