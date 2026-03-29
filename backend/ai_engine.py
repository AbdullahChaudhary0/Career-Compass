from career_data import CAREER_METADATA

# ── Skill Weights ─────────────────────────────────────────────────────────────
# Each skill maps to careers it signals, with a point weight (1-5).
# Higher weight = stronger signal for that career.

SKILL_WEIGHTS = {
    # ── Core Programming ──────────────────────────────────────────────────
    "python": {
        "Software Engineer": 3, "Data Scientist": 2, "AI Engineer": 2,
        "Data Engineer": 2, "FinTech Developer": 2, "Quantitative Analyst": 2,
        "Bioinformatics Scientist": 2, "Machine Learning Research Scientist": 2,
        "Research Scientist": 1,
    },
    "javascript": {
        "Software Engineer": 3, "Frontend Developer": 3,
        "Blockchain Developer": 2, "FinTech Developer": 2,
    },
    "typescript": {"Frontend Developer": 3, "Software Engineer": 1},
    "html/css": {"Frontend Developer": 4, "UX/UI Designer": 1, "SEO Specialist": 1},
    "java":  {"Software Engineer": 3, "Mobile App Developer": 2},
    "c++":   {"Software Engineer": 2, "Game Developer": 3, "Embedded Systems Engineer": 2,
              "Robotics Engineer": 2, "Quantitative Analyst": 2},
    "c programming": {"Embedded Systems Engineer": 3, "Robotics Engineer": 2},
    "r": {
        "Data Scientist": 2, "Actuary": 3, "Bioinformatics Scientist": 3,
        "Clinical Data Analyst": 2, "Quantitative Analyst": 2, "Research Scientist": 2,
    },

    # ── Web Frameworks ────────────────────────────────────────────────────
    "react":    {"Software Engineer": 2, "Frontend Developer": 3},
    "vue.js":   {"Frontend Developer": 3, "Software Engineer": 1},
    "angular":  {"Frontend Developer": 3, "Software Engineer": 1},
    "node.js":  {"Software Engineer": 2, "FinTech Developer": 1},

    # ── Data Science & ML ─────────────────────────────────────────────────
    "machine learning": {
        "Data Scientist": 3, "AI Engineer": 3, "Machine Learning Research Scientist": 3,
    },
    "deep learning": {
        "AI Engineer": 3, "Data Scientist": 2, "Machine Learning Research Scientist": 3,
    },
    "statistics": {
        "Data Scientist": 3, "AI Engineer": 2, "Actuary": 2,
        "Quantitative Analyst": 2, "Clinical Data Analyst": 2, "Research Scientist": 2,
    },
    "data analysis": {
        "Data Scientist": 3, "Data Analyst": 3, "Business Analyst": 2,
        "Research Scientist": 1,
    },
    "pandas":         {"Data Scientist": 3, "Data Analyst": 2, "Data Engineer": 1},
    "numpy":          {"Data Scientist": 2, "AI Engineer": 1},
    "tableau":        {"Data Scientist": 2, "Data Analyst": 3, "Business Intelligence Developer": 3},
    "power bi":       {"Data Analyst": 3, "Business Intelligence Developer": 4, "Business Analyst": 1},
    "business intelligence": {"Business Intelligence Developer": 4, "Data Analyst": 2},
    "tensorflow":     {"AI Engineer": 3},
    "pytorch":        {"AI Engineer": 3, "Machine Learning Research Scientist": 3},
    "nlp":            {"AI Engineer": 3, "Machine Learning Research Scientist": 2},
    "computer vision": {
        "AI Engineer": 3, "Machine Learning Research Scientist": 2,
        "Robotics Engineer": 2, "AR/VR Developer": 2,
    },
    "neural networks": {"AI Engineer": 3, "Machine Learning Research Scientist": 3},
    "research methodology": {
        "Machine Learning Research Scientist": 3, "Research Scientist": 4,
        "University Lecturer": 2,
    },
    "academic writing": {"University Lecturer": 4, "Research Scientist": 3},
    "experimentation": {"Machine Learning Research Scientist": 2, "Research Scientist": 3},

    # ── Data Engineering & BI ─────────────────────────────────────────────
    "sql": {
        "Software Engineer": 1, "Data Scientist": 2, "Data Analyst": 3,
        "Data Engineer": 2, "Business Analyst": 2, "Financial Analyst": 2,
        "Business Intelligence Developer": 2, "Risk Analyst": 1,
    },
    "excel": {
        "Financial Analyst": 2, "Business Analyst": 2, "Data Analyst": 2,
        "Investment Banker": 2, "Risk Analyst": 2, "Management Consultant": 2,
        "Business Intelligence Developer": 1,
    },
    "apache spark": {"Data Engineer": 4, "Data Scientist": 1},
    "kafka":        {"Data Engineer": 3},
    "airflow":      {"Data Engineer": 3},
    "etl":          {"Data Engineer": 3, "Business Intelligence Developer": 2},

    # ── Cybersecurity ─────────────────────────────────────────────────────
    "networking": {
        "Cybersecurity Analyst": 3, "Penetration Tester": 3, "Cloud Engineer": 1,
    },
    "security":          {"Cybersecurity Analyst": 3},
    "ethical hacking":   {"Cybersecurity Analyst": 3, "Penetration Tester": 4},
    "penetration testing": {"Penetration Tester": 4, "Cybersecurity Analyst": 2},
    "firewalls":         {"Cybersecurity Analyst": 2},
    "siem":              {"Cybersecurity Analyst": 3},
    "incident response": {"Cybersecurity Analyst": 3, "Penetration Tester": 1},
    "web application security": {"Penetration Tester": 3, "Cybersecurity Analyst": 2},

    # ── Cloud & DevOps ────────────────────────────────────────────────────
    "linux": {
        "Cybersecurity Analyst": 2, "Cloud Engineer": 2, "DevOps Engineer": 3,
        "Penetration Tester": 3, "Embedded Systems Engineer": 1,
        "Site Reliability Engineer": 3, "Bioinformatics Scientist": 1,
    },
    "aws":   {
        "Cloud Engineer": 3, "DevOps Engineer": 2, "Data Engineer": 1,
        "Site Reliability Engineer": 2, "FinTech Developer": 1,
    },
    "azure":      {"Cloud Engineer": 3, "DevOps Engineer": 2},
    "gcp":        {"Cloud Engineer": 3},
    "docker":     {
        "Cloud Engineer": 3, "DevOps Engineer": 3,
        "Software Engineer": 1, "Site Reliability Engineer": 2,
    },
    "kubernetes": {
        "Cloud Engineer": 3, "DevOps Engineer": 3, "Site Reliability Engineer": 3,
    },
    "devops":     {"DevOps Engineer": 4, "Cloud Engineer": 2, "Software Engineer": 1},
    "terraform":  {"Cloud Engineer": 3, "DevOps Engineer": 3},
    "ci/cd":      {"DevOps Engineer": 4, "Cloud Engineer": 1, "Site Reliability Engineer": 2},
    "jenkins":    {"DevOps Engineer": 3},
    "ansible":    {"DevOps Engineer": 3},
    "monitoring": {
        "Site Reliability Engineer": 4, "DevOps Engineer": 2, "Cloud Engineer": 1,
    },
    "distributed systems": {"Site Reliability Engineer": 3, "Blockchain Developer": 2},
    "automation":          {"DevOps Engineer": 2, "Site Reliability Engineer": 2},

    # ── Mobile ────────────────────────────────────────────────────────────
    "react native": {"Mobile App Developer": 4},
    "flutter":      {"Mobile App Developer": 4},
    "swift":        {"Mobile App Developer": 4},
    "kotlin":       {"Mobile App Developer": 4},

    # ── Game & XR ─────────────────────────────────────────────────────────
    "unity":         {"Game Developer": 4, "AR/VR Developer": 3},
    "unreal engine": {"Game Developer": 4, "AR/VR Developer": 3},
    "game design":   {"Game Developer": 3},
    "xr development":  {"AR/VR Developer": 4},
    "3d modelling":  {"Game Developer": 2, "AR/VR Developer": 2, "Motion Graphics Designer": 2},

    # ── Blockchain ────────────────────────────────────────────────────────
    "solidity":       {"Blockchain Developer": 4, "FinTech Developer": 2},
    "web3":           {"Blockchain Developer": 4, "FinTech Developer": 2},
    "smart contracts": {"Blockchain Developer": 4},
    "cryptography":   {"Blockchain Developer": 2, "Cybersecurity Analyst": 2, "Penetration Tester": 1},

    # ── Design & UX ───────────────────────────────────────────────────────
    "figma":           {"UX/UI Designer": 4, "Product Designer": 3, "Frontend Developer": 1},
    "user research":   {"UX/UI Designer": 3, "Product Designer": 3, "Product Manager": 2},
    "prototyping":     {"UX/UI Designer": 3, "Product Designer": 3},
    "wireframing":     {"UX/UI Designer": 3, "Product Designer": 2},
    "design systems":  {"UX/UI Designer": 3, "Product Designer": 3, "Frontend Developer": 1},
    "ui design":       {"UX/UI Designer": 3, "Product Designer": 3, "Frontend Developer": 1},
    "adobe photoshop": {"Graphic Designer": 4, "Motion Graphics Designer": 2},
    "adobe illustrator": {"Graphic Designer": 4, "Motion Graphics Designer": 2},
    "adobe after effects": {"Motion Graphics Designer": 4},
    "motion design":   {"Motion Graphics Designer": 4},
    "storyboarding":   {"Motion Graphics Designer": 3, "Game Developer": 1},
    "product thinking": {"Product Designer": 3, "Product Manager": 2},
    "interaction design": {"UX/UI Designer": 3, "Product Designer": 3},

    # ── Marketing ─────────────────────────────────────────────────────────
    "seo": {
        "SEO Specialist": 4, "Content Strategist": 2, "Digital Marketing Specialist": 2,
    },
    "google analytics": {
        "Digital Marketing Specialist": 3, "SEO Specialist": 3, "Content Strategist": 2,
    },
    "social media marketing": {
        "Digital Marketing Specialist": 3, "Brand Manager": 3, "Content Strategist": 1,
    },
    "copywriting": {
        "Content Strategist": 3, "Brand Manager": 2, "SEO Specialist": 2,
    },
    "content marketing": {"Content Strategist": 3, "Digital Marketing Specialist": 2},
    "brand strategy":    {"Brand Manager": 4},
    "campaign management": {"Digital Marketing Specialist": 3, "Brand Manager": 2},

    # ── Finance ───────────────────────────────────────────────────────────
    "financial modelling": {
        "Financial Analyst": 4, "Investment Banker": 4,
        "Management Consultant": 2, "FinTech Developer": 1, "Quantitative Analyst": 2,
    },
    "valuation":    {"Investment Banker": 4, "Financial Analyst": 3},
    "bloomberg":    {"Investment Banker": 3, "Financial Analyst": 3, "Quantitative Analyst": 2},
    "risk management": {"Risk Analyst": 4, "Actuary": 2, "Financial Analyst": 1},
    "risk assessment": {
        "Risk Analyst": 3, "Project Manager": 2, "Actuary": 1,
    },
    "probability theory":   {"Actuary": 4, "Quantitative Analyst": 3},
    "stochastic modelling": {"Quantitative Analyst": 4, "Actuary": 3},
    "financial mathematics": {"Quantitative Analyst": 4, "Actuary": 3},
    "actuarial science":    {"Actuary": 5},
    "scenario analysis":    {"Risk Analyst": 3, "Financial Analyst": 2, "Management Consultant": 1},

    # ── Business & Strategy ───────────────────────────────────────────────
    "product management":  {"Product Manager": 3},
    "agile": {
        "Product Manager": 2, "Project Manager": 2,
        "Business Analyst": 2, "Scrum Master": 4,
    },
    "scrum": {
        "Product Manager": 2, "Project Manager": 2, "Scrum Master": 4,
    },
    "roadmapping":           {"Product Manager": 3},
    "stakeholder management": {
        "Product Manager": 3, "Project Manager": 3, "Management Consultant": 2,
    },
    "project management": {
        "Project Manager": 4, "Operations Manager": 2,
    },
    "change management": {
        "Management Consultant": 3, "HR Manager": 2, "Operations Manager": 1,
    },
    "business analysis":     {"Business Analyst": 3, "Management Consultant": 2},
    "process mapping":       {"Business Analyst": 3, "Operations Manager": 2},
    "requirements gathering": {"Business Analyst": 3},
    "strategy":              {"Management Consultant": 3, "Entrepreneur / Startup Founder": 2},
    "presentation skills":   {"Management Consultant": 3, "University Lecturer": 1},
    "problem solving":       {"Management Consultant": 2},
    "business development":  {"Entrepreneur / Startup Founder": 4},
    "lean startup":          {"Entrepreneur / Startup Founder": 4},
    "fundraising":           {"Entrepreneur / Startup Founder": 3},

    # ── Operations & HR ───────────────────────────────────────────────────
    "supply chain management": {"Supply Chain Manager": 4, "Operations Manager": 2},
    "supply chain":     {"Supply Chain Manager": 4, "Operations Manager": 2},
    "erp systems":      {"Supply Chain Manager": 3, "Operations Manager": 3},
    "logistics":        {"Supply Chain Manager": 3},
    "forecasting":      {"Supply Chain Manager": 2, "Financial Analyst": 1},
    "lean / six sigma": {"Operations Manager": 3, "Supply Chain Manager": 2},
    "lean principles":  {"Operations Manager": 3, "Supply Chain Manager": 2},
    "recruiting":       {"HR Manager": 4},
    "employee relations": {"HR Manager": 3},
    "performance management": {"HR Manager": 3},
    "hr analytics":     {"HR Manager": 3},

    # ── Engineering ───────────────────────────────────────────────────────
    "matlab": {
        "Mechanical Engineer": 3, "Electrical Engineer": 2, "Robotics Engineer": 2,
        "Aerospace Engineer": 3, "Biomedical Engineer": 2, "Civil Engineer": 1,
    },
    "cad": {
        "Mechanical Engineer": 3, "Civil Engineer": 2,
        "Aerospace Engineer": 2, "Robotics Engineer": 1,
    },
    "solidworks":     {"Mechanical Engineer": 4, "Robotics Engineer": 2},
    "autocad":        {"Civil Engineer": 4},
    "structural analysis": {
        "Civil Engineer": 3, "Aerospace Engineer": 2, "Mechanical Engineer": 2,
    },
    "control systems": {
        "Electrical Engineer": 3, "Robotics Engineer": 3, "Embedded Systems Engineer": 2,
    },
    "pcb design": {"Electrical Engineer": 3, "Embedded Systems Engineer": 4},
    "ros":         {"Robotics Engineer": 4},
    "arduino":     {"Embedded Systems Engineer": 3, "Robotics Engineer": 2},
    "thermodynamics": {
        "Mechanical Engineer": 3, "Aerospace Engineer": 3, "Chemical Engineer": 3,
    },
    "cfd":         {"Aerospace Engineer": 4, "Mechanical Engineer": 2},
    "signal processing": {"Electrical Engineer": 3, "Biomedical Engineer": 3},
    "microcontrollers": {"Embedded Systems Engineer": 4},
    "rtos":        {"Embedded Systems Engineer": 4},
    "kinematics":  {"Robotics Engineer": 3},
    "aerodynamics": {"Aerospace Engineer": 4},
    "flight mechanics": {"Aerospace Engineer": 3},
    "biomechanics":  {"Biomedical Engineer": 3},
    "medical imaging": {"Biomedical Engineer": 3},
    "chemistry":     {"Chemical Engineer": 3, "Pharmaceutical Researcher": 3},
    "fluid mechanics": {"Mechanical Engineer": 3, "Aerospace Engineer": 2},
    "fea":           {"Mechanical Engineer": 3, "Aerospace Engineer": 2},

    # ── Life Sciences ─────────────────────────────────────────────────────
    "bioinformatics":   {"Bioinformatics Scientist": 5},
    "genomics": {
        "Bioinformatics Scientist": 3, "Pharmaceutical Researcher": 2, "Clinical Data Analyst": 1,
    },
    "clinical research": {"Clinical Data Analyst": 4, "Pharmaceutical Researcher": 3},
    "gis": {"Environmental Scientist": 3, "Civil Engineer": 1},
    "environmental assessment": {"Environmental Scientist": 4, "Sustainability Consultant": 3},
    "laboratory techniques": {"Pharmaceutical Researcher": 3, "Bioinformatics Scientist": 1},
    "pharmacology":     {"Pharmaceutical Researcher": 4},
    "drug discovery":   {"Pharmaceutical Researcher": 4},
    "biostatistics":    {"Clinical Data Analyst": 3, "Bioinformatics Scientist": 2},
    "field research":   {"Environmental Scientist": 3},
    "remote sensing":   {"Environmental Scientist": 3},
    "next-generation sequencing": {"Bioinformatics Scientist": 4},

    # ── Research & Education ──────────────────────────────────────────────
    "curriculum design": {
        "Instructional Designer": 4, "Education Technologist": 2, "University Lecturer": 2,
    },
    "lms": {"Instructional Designer": 3, "Education Technologist": 4},
    "e-learning development": {
        "Instructional Designer": 3, "Education Technologist": 3,
    },
    "teaching": {"University Lecturer": 4, "Instructional Designer": 2},
    "assessment design": {"Instructional Designer": 3, "University Lecturer": 2},
    "instructional technology": {"Education Technologist": 4, "Instructional Designer": 2},

    # ── Sustainability ────────────────────────────────────────────────────
    "sustainability":       {"Sustainability Consultant": 5},
    "carbon analysis":      {"Sustainability Consultant": 4, "Environmental Scientist": 2},
    "esg reporting":        {"Sustainability Consultant": 4},
    "life cycle assessment": {"Sustainability Consultant": 3, "Environmental Scientist": 1},

    # ── General Dev ───────────────────────────────────────────────────────
    "git":          {"Software Engineer": 1, "Frontend Developer": 1, "DevOps Engineer": 1},
    "system design": {"Software Engineer": 2, "Site Reliability Engineer": 2},
    "data structures": {"Software Engineer": 2},
    "algorithms":   {"Software Engineer": 2, "Quantitative Analyst": 1},
    "rest apis":    {"Software Engineer": 2, "Frontend Developer": 2, "Mobile App Developer": 1},
}

# ── Interest Weights ──────────────────────────────────────────────────────────
INTEREST_WEIGHTS = {
    "AI":         {
        "AI Engineer": 4, "Data Scientist": 2, "Machine Learning Research Scientist": 4,
    },
    "Data":       {
        "Data Scientist": 4, "AI Engineer": 2, "Data Analyst": 3,
        "Data Engineer": 2, "Business Intelligence Developer": 2,
    },
    "Technology": {
        "Software Engineer": 3, "Cloud Engineer": 2,
        "Frontend Developer": 2, "DevOps Engineer": 1,
    },
    "Business":   {
        "Product Manager": 4, "Management Consultant": 3,
        "Business Analyst": 3, "Entrepreneur / Startup Founder": 3,
    },
    "Security":   {
        "Cybersecurity Analyst": 4, "Penetration Tester": 4,
    },
    "Cloud":      {
        "Cloud Engineer": 4, "DevOps Engineer": 3, "Site Reliability Engineer": 2,
    },
    "Research":   {
        "AI Engineer": 2, "Data Scientist": 2,
        "Machine Learning Research Scientist": 4, "Research Scientist": 4,
        "University Lecturer": 2,
    },
    "Management": {
        "Product Manager": 4, "Project Manager": 3,
        "Operations Manager": 3, "HR Manager": 2,
    },
    "Design":     {
        "UX/UI Designer": 4, "Graphic Designer": 3,
        "Product Designer": 4, "Motion Graphics Designer": 3,
    },
    "Finance":    {
        "Financial Analyst": 4, "Investment Banker": 4, "Actuary": 3,
        "Risk Analyst": 3, "Quantitative Analyst": 4, "FinTech Developer": 2,
    },
    "Healthcare": {
        "Biomedical Engineer": 4, "Clinical Data Analyst": 4,
        "Pharmaceutical Researcher": 4, "Bioinformatics Scientist": 3,
    },
    "Engineering": {
        "Mechanical Engineer": 4, "Civil Engineer": 4, "Electrical Engineer": 4,
        "Robotics Engineer": 4, "Aerospace Engineer": 4, "Embedded Systems Engineer": 3,
    },
    "Science":    {
        "Bioinformatics Scientist": 3, "Environmental Scientist": 3,
        "Pharmaceutical Researcher": 3, "Machine Learning Research Scientist": 2,
        "Research Scientist": 4,
    },
    "Marketing":  {
        "Digital Marketing Specialist": 4, "Content Strategist": 4,
        "SEO Specialist": 3, "Brand Manager": 4,
    },
    "Education":  {
        "University Lecturer": 4, "Instructional Designer": 4,
        "Education Technologist": 4,
    },
    "Environment": {
        "Environmental Scientist": 5, "Sustainability Consultant": 5,
    },
    "Creative":   {
        "Graphic Designer": 3, "Motion Graphics Designer": 4,
        "Game Developer": 3, "AR/VR Developer": 3, "Content Strategist": 2,
    },
    "Blockchain": {
        "Blockchain Developer": 5, "FinTech Developer": 3,
    },
    "Mobile":     {"Mobile App Developer": 5},
    "Gaming":     {"Game Developer": 5, "AR/VR Developer": 3},
}

# ── Work Environment Weights ──────────────────────────────────────────────────
WORK_ENV_WEIGHTS = {
    "Research":  {
        "AI Engineer": 3, "Data Scientist": 3, "Machine Learning Research Scientist": 4,
        "Research Scientist": 4, "University Lecturer": 3, "Bioinformatics Scientist": 2,
        "Pharmaceutical Researcher": 2,
    },
    "Corporate": {
        "Cybersecurity Analyst": 2, "Cloud Engineer": 2, "Product Manager": 2,
        "Financial Analyst": 3, "Risk Analyst": 2, "Management Consultant": 2,
        "Investment Banker": 2, "Supply Chain Manager": 2, "HR Manager": 2,
    },
    "Startup":   {
        "Software Engineer": 3, "Product Manager": 3,
        "Entrepreneur / Startup Founder": 5, "Frontend Developer": 2,
        "FinTech Developer": 2, "Blockchain Developer": 2, "Mobile App Developer": 1,
    },
    "Freelance": {
        "Software Engineer": 2, "Graphic Designer": 3, "Content Strategist": 3,
        "SEO Specialist": 2, "UX/UI Designer": 2, "Motion Graphics Designer": 3,
        "Web Developer": 1,
    },
}

# ── Work Type Weights ─────────────────────────────────────────────────────────
WORK_TYPE_WEIGHTS = {
    "Analytical": {
        "Data Scientist": 3, "AI Engineer": 2, "Cybersecurity Analyst": 2,
        "Financial Analyst": 3, "Risk Analyst": 3, "Data Analyst": 3,
        "Business Intelligence Developer": 2, "Quantitative Analyst": 3,
        "Business Analyst": 2,
    },
    "Creative":   {
        "Software Engineer": 2, "Product Manager": 2, "Graphic Designer": 4,
        "UX/UI Designer": 3, "Content Strategist": 3, "Motion Graphics Designer": 4,
        "Game Developer": 3, "AR/VR Developer": 2, "Brand Manager": 2,
    },
    "Management": {
        "Product Manager": 4, "Project Manager": 4, "Operations Manager": 4,
        "HR Manager": 3, "Supply Chain Manager": 2, "Management Consultant": 3,
        "Entrepreneur / Startup Founder": 3,
    },
    "Technical":  {
        "Mechanical Engineer": 4, "Civil Engineer": 4, "Electrical Engineer": 4,
        "Robotics Engineer": 4, "Embedded Systems Engineer": 4, "Aerospace Engineer": 4,
        "Biomedical Engineer": 3, "DevOps Engineer": 3, "Site Reliability Engineer": 3,
        "Cloud Engineer": 2, "Penetration Tester": 3,
    },
    "Scientific": {
        "Research Scientist": 4, "Bioinformatics Scientist": 4,
        "Pharmaceutical Researcher": 4, "Environmental Scientist": 4,
        "Machine Learning Research Scientist": 4, "Clinical Data Analyst": 3,
        "Actuary": 2, "University Lecturer": 2,
    },
}

# ── Experience Bonus ─────────────────────────────────────────────────────────
EXPERIENCE_BONUS = {
    "Advanced": {
        "AI Engineer": 2, "Machine Learning Research Scientist": 3,
        "Cybersecurity Analyst": 2, "Penetration Tester": 2,
        "Cloud Engineer": 2, "Site Reliability Engineer": 3,
        "Data Scientist": 2, "Data Engineer": 2,
        "Investment Banker": 2, "Quantitative Analyst": 2,
        "Management Consultant": 2, "Product Manager": 2,
        "Research Scientist": 2, "University Lecturer": 3,
    },
    "Intermediate": {
        "Software Engineer": 1, "DevOps Engineer": 1, "Business Analyst": 1,
        "Financial Analyst": 1, "Data Analyst": 1, "Project Manager": 1,
    },
    "Beginner": {},
}

ALL_CAREERS = [
    # Software & Web
    "Software Engineer", "Frontend Developer", "DevOps Engineer", "Embedded Systems Engineer",
    # Data & Analytics
    "Data Scientist", "Data Analyst", "Data Engineer", "Business Intelligence Developer",
    # AI & ML
    "AI Engineer", "Machine Learning Research Scientist",
    # Cybersecurity
    "Cybersecurity Analyst", "Penetration Tester",
    # Cloud & Infrastructure
    "Cloud Engineer", "Site Reliability Engineer",
    # Mobile & Emerging
    "Mobile App Developer", "Game Developer", "Blockchain Developer", "AR/VR Developer",
    # Product & Strategy
    "Product Manager", "Project Manager", "Business Analyst", "Management Consultant",
    # Operations & HR
    "Operations Manager", "Supply Chain Manager", "HR Manager",
    "Entrepreneur / Startup Founder",
    # Finance
    "Financial Analyst", "Investment Banker", "Actuary", "Risk Analyst",
    "FinTech Developer", "Quantitative Analyst",
    # Design & UX
    "UX/UI Designer", "Graphic Designer", "Product Designer", "Motion Graphics Designer",
    # Marketing & Content
    "Digital Marketing Specialist", "Content Strategist", "SEO Specialist", "Brand Manager",
    # Engineering
    "Mechanical Engineer", "Civil Engineer", "Electrical Engineer", "Robotics Engineer",
    "Aerospace Engineer", "Biomedical Engineer",
    # Life Sciences & Environment
    "Environmental Scientist", "Bioinformatics Scientist",
    "Clinical Data Analyst", "Pharmaceutical Researcher",
    # Research & Education
    "Research Scientist", "University Lecturer", "Instructional Designer",
    "Education Technologist",
    # Sustainability
    "Sustainability Consultant",
]


def get_recommendations(cgpa, skills, interests, experience, work_preference,
                        preferred_work_type, degree, qualification):
    scores = {career: 0 for career in ALL_CAREERS}

    skills_lower = [s.strip().lower() for s in skills]
    for skill in skills_lower:
        if skill in SKILL_WEIGHTS:
            for career, weight in SKILL_WEIGHTS[skill].items():
                if career in scores:
                    scores[career] += weight

    for interest in interests:
        if interest in INTEREST_WEIGHTS:
            for career, weight in INTEREST_WEIGHTS[interest].items():
                if career in scores:
                    scores[career] += weight

    if work_preference in WORK_ENV_WEIGHTS:
        for career, weight in WORK_ENV_WEIGHTS[work_preference].items():
            if career in scores:
                scores[career] += weight

    if preferred_work_type in WORK_TYPE_WEIGHTS:
        for career, weight in WORK_TYPE_WEIGHTS[preferred_work_type].items():
            if career in scores:
                scores[career] += weight

    if experience in EXPERIENCE_BONUS:
        for career, weight in EXPERIENCE_BONUS[experience].items():
            if career in scores:
                scores[career] += weight

    try:
        cgpa_val = float(cgpa)
        if cgpa_val >= 3.5:
            for c in ["AI Engineer", "Data Scientist", "Machine Learning Research Scientist",
                      "Research Scientist", "Actuary", "Quantitative Analyst"]:
                scores[c] += 2
        elif cgpa_val >= 3.0:
            for c in ["Software Engineer", "Data Scientist", "Bioinformatics Scientist"]:
                scores[c] += 1
    except (ValueError, TypeError):
        pass

    max_score = max(scores.values()) if scores else 1
    if max_score == 0:
        max_score = 1

    sorted_careers = sorted(scores.items(), key=lambda x: x[1], reverse=True)
    top_3 = sorted_careers[:3]

    results = []
    for career_name, score in top_3:
        raw_pct = round((score / max_score) * 100)
        match_pct = min(max(raw_pct, 40), 98)
        meta = CAREER_METADATA.get(career_name, {})
        results.append({
            "career_name": career_name,
            "match_percentage": match_pct,
            "short_description": meta.get("short_description", ""),
            "required_skills": meta.get("required_skills", []),
            "salary_range": meta.get("salary_range", ""),
            "job_growth": meta.get("job_growth", ""),
        })

    return results
