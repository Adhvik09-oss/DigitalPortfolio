// ---------------------------------------------------------------------------
// All portfolio content lives here — edit freely without touching layout code.
// ---------------------------------------------------------------------------

export const profile = {
  name: "Adhvik Balamurugan",
  tagline: "Physician-Scientist in Training | Computational Biology & AI Researcher",
  headshot: "/headshot.jpg",
  email: "adhvikbalamurugan442@gmail.com",
  phone: "(469) 428-2693",
  location: "Frisco, TX",
  linkedin: "https://www.linkedin.com/in/adhvik-balamurugan-baa2933b4/",
  github: "https://github.com/Adhvik09-oss",
  resumeFile: "/resume.pdf",
};

export const pcis = {
  heading: "What is PCIS?",
  body:
    "Prosper Career Independent Study (PCIS) is a unique learning experience designed for Prosper ISD juniors and " +
    "seniors. Students begin by focusing their study on a career topic of their choosing and conducting interviews " +
    "with professionals in their chosen field, then select a mentor to work with for the remainder of the year. " +
    "Course expectations include building a research portfolio, written assessments of interviews and observations, " +
    "and participation in an end-of-year showcase.",
  goal:
    "The goal of PCIS is to pair students with real mentors in their target field so they can build the research " +
    "skills, professional habits, and portfolio needed to pursue that career with confidence — long before college.",
};

export const quote = {
  text: "Nothing in life is to be feared, it is only to be understood. Now is the time to understand more, so that we may fear less.",
  author: "Marie Curie",
};

export const mission = {
  heading: "Personal Mission Statement",
  body:
    "I want to bridge computational science and translational medicine — building tools and biomarkers that catch " +
    "disease earlier and make diagnosis more equitable. Whether I'm developing a serum biomarker panel for liver " +
    "cancer or auditing racial bias in AI systems used in clinical diagnosis, my goal is the same: rigorous research " +
    "that actually reaches the patients who need it. I'm working toward becoming a physician-scientist who moves " +
    "discoveries from the bench to the bedside, not just to a publication.",
};

// Career Exploration / Forecast infographic data
export const career = {
  pathway: "Physician-Scientist & Computational Biology Research",
  outlook: [
    { label: "Median Salary", value: "$100,890" },
    { label: "Job Growth", value: "+10%" },
    { label: "Education Needed", value: "M.D. / Ph.D." },
    { label: "Openings / yr", value: "~9,300" },
  ],
  skills: [
    "Python & Machine Learning (XGBoost, SHAP, PyTorch)",
    "Proteomics & Bioinformatics (DIA-MS, scRNA-seq)",
    "Wet-Lab Assay Design (ELISA / pELISA)",
    "Scientific Writing & Public Speaking",
  ],
  timeline: [
    { year: "Now", milestone: "10th grade, Rock Hill HS — PCIS mentorship & independent HCC biomarker research" },
    { year: "+2", milestone: "Graduate & begin undergrad in Bioengineering / Computational Biology" },
    { year: "+6", milestone: "Complete B.S.; begin M.D./Ph.D. or Ph.D. in Computational Biology" },
    { year: "+12", milestone: "Physician-scientist / principal investigator in translational biomarker research" },
  ],
};

export const nav = [
  { id: "hero", label: "Home" },
  { id: "pcis", label: "PCIS" },
  { id: "quote", label: "Quote" },
  { id: "career", label: "Career" },
  { id: "mission", label: "Mission" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];
