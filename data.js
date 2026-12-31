// Client-side gate only: visible in page source on static hosts like GitHub Pages.
// Keep sensitive personal/financial information out of public repositories.
const ACCESS_USERS = [
  { user: "sunfish", pass: "3149" }
];

const SITE_DATA = {
  general: [
    {
      title: "Identity & Location",
      rows: [
        { k: "Name", v: "Hiba Taimoor" },
        { k: "Location", v: "Irving, TX (Dallas-Fort Worth)" },
        { k: "Status", v: "US Citizen, Texas Resident" },
        { k: "Current Grade", v: "11th Grade" },
        { k: "School", v: "Uplift North Hills" }
      ]
    },
    {
      title: "Academic Direction",
      rows: [
        { k: "Intended Degree", v: "BS Mechanical / Computer Engineering" },
        { k: "Focus", v: "Robotics & Mechatronics" },
        { k: "Target Schools", v: "UT Dallas, UT Arlington, UT Austin, Texas A&M, Rice, MIT, Stanford, CMU, Northwestern, UPenn, Columbia, Johns Hopkins, Princeton" },
        { k: "Household Context", v: "Family of 6; autistic younger sibling & elderly grandmother" }
      ]
    }
  ],

  history: [
    {
      period: "10th - 12th Grade",
      school: "Uplift North Hills",
      detail: "Rank 15/126 (DNR on Common App and portals unless requested)."
    },
    {
      period: "9th Grade",
      school: "Islamic School of Irving",
      detail: "Class Rank #3 out of 58."
    }
  ],

  academics: [
    {
      title: "GPA & Coursework Summary",
      meta: "9th - 11th + Planned 12th",
      bullets: [
        "9th Grade (Islamic School of Irving): Rank 3/58, AVG 97.0588, CUM GPA 4.6563, WT 8.5. AP Human Geography (98, AP exam: 5), Pre-AP Biology (98), Geometry (97), Computer Science (99), English I (97), Arabic I (96), Honors Quran I (99), Islamic Studies (97). Dual Credit (Dallas College): Art Appreciation (A), Intro to Computing (A), Learning Framework (A), Texas Government (A), US History (A).",
        "10th Grade (Uplift North Hills): UW GPA 3.98, W GPA ~4.29. English II Honors MYP (99), CTE Capstone I (100), Spanish I MYP (98), Digital Design (97), Chemistry MYP Honors (96), Art I MYP (95), Algebra II MYP Honors (95), World History AP (93, AP exam: 4), AP Chemistry self-study (3). Dual Credit (Dallas College): Federal Government (A).",
        "11th Grade (Current): 4.0 UW GPA, ~4.28 W GPA. IB Diploma Year 1: IB Language & Literature HL, IB History of the Americas HL, IB Psychology SL, IB Math AA SL, IB Physics SL, TOK; Spanish II elective. Planned AP self-study (May 2027): AP Computer Science A, AP Statistics. Planned Dual Credit (Summer 2027): Macroeconomics.",
        "12th Grade (Planned): IB Diploma Year 2 with IB Psychology HL upgrade, IB Spanish Ab Initio SL, EE + TOK + CAS; AP bridge self-study for AP Calculus BC, AP Physics C: Mechanics, and AP Physics C: E&M (due to school IB/AP course limits)."
      ]
    },
    {
      title: "Standardized Testing",
      meta: "SAT Complete at 1530 · ACT Planned",
      bullets: [
        "SAT 5 (Dec 2026): 1530 (740 RW / 790 Math) — final attempt.",
        "Earlier SAT scores: 1470 (Nov 2026: 720 RW / 750 Math), 1460 (Sep 2026: 730 RW / 730 Math), 1390 (Aug 2026: 730 RW / 660 Math), 1370 (Mar 2026: 710 RW / 660 Math).",
        "ACT: Scheduled for March 2027 (school requirement)."
      ]
    }
  ],

  projects: [
    {
      title: "Slabsitter",
      meta: "11th Grade · In Progress",
      summary: "Closed-loop IoT foundation moisture system (<$150 BOM) using a 915 MHz WH51 probe, GW1100 gateway, relay, 12V solenoid valve, 25 PSI drip array, custom PETG housing, and a Make.com / Google Sheets / Vercel pipeline with >40% rain holds and tilt tracking. Five trials on Rader sandy loam reached 100% trigger reliability (+40.6% moisture gain vs. 0.0% control). 1st place at school; advancing toward Uplift Charter fair, DRSEF, TXSEF, and provisional patent prep."
    },
    {
      title: "Unnamed Autonomous Robot",
      meta: "11th Grade · In Progress",
      summary: "General-purpose autonomous robot built from scratch for adaptable tasks such as security, food service, and shelving. Documented on GitHub and Docs, with local businesses interested in pilot testing."
    },
    {
      title: "Sensory Fidget Ring (MYP Personal Project)",
      meta: "10th Grade · Fusion 360",
      summary: "Print-in-place ring with a 0.2 mm gap and 20 rounded ridges for discreet neurodivergent/autism support. Rebuilt from a bulky two-material version into a single material, cutting prototype bulk by 42%."
    },
    {
      title: "Chitosan - Essential Oil Implant Coating",
      meta: "10th Grade · Group Biomedical Project",
      summary: "Dip-coated chitosan with clove, oregano, and cinnamon oils onto stainless steel and titanium. Tested against S. epidermidis and E. coli at 0.5 McFarland turbidity (up to 20 mm ZOI with 2% clove oil) and checked via SEM."
    },
    {
      title: "CHIMERA",
      meta: "9th Grade · ROS2 & Ubuntu 22.04",
      summary: "Multi-role robot on Raspberry Pi 4B and Arduinos with LiDAR, IMU, depth camera, facial recognition, teleoperation, and Gemini voice/support for caretaking, night security, tutoring, and companionship."
    },
    {
      title: "AssistBot",
      meta: "8th Grade · ROS Companion Robot",
      summary: "LiDAR, depth camera, and Raspberry Pi robot for seniors and stroke/aphasia patients living alone, featuring wellness checks, non-verbal distress buttons, Twilio calls, and Alexa reminders/stories."
    },
    {
      title: "CopBot",
      meta: "7th Grade · Raspberry Pi & OpenCV",
      summary: "Security prototype using Python, OpenCV, and ImageMagick with facial recognition (99.38% accuracy), DNN weapon detection (90% accuracy for guns, rifles, and knives), live video, and two-way audio."
    }
  ],

  patentBook: [
    {
      title: "Patent Pending: Itchy Casts",
      meta: "2026 · Co-Inventor (DiscoverSTEM)",
      summary: "Co-invented a medical cast relief system combining internal water cooling, coin vibration motors, and motorized air dampers with five fellow students and two mentors."
    },
    {
      title: "Book: Whispers of the Erased",
      meta: "2024 (9th Grade) · Self-Published on Amazon",
      summary: "Mystery/fiction novel written for NaNoWriMo about memory, identity, loss, and hidden truths, covering writing, editing, formatting, cover design, and publishing."
    }
  ],

  clubs: [
    {
      title: "Robotics Club (President, Oct 2026)",
      meta: "Competition & Member Builds",
      summary: "Preparing for the American Rocketry Competition, running youth workshops, and guiding members through RC cars, student ID readers, and a singing -grams delivery build."
    },
    {
      title: "Futurestars Toastmasters Youth Club",
      meta: "Member since 8th Grade · Treasurer & Co-President",
      summary: "Weekly speech practice, Table Topics Master, and General Evaluator; 2nd place in the annual Humorous Speech Contest."
    },
    {
      title: "Announcements Crew",
      meta: "Main Writer (10th-11th) · Lead Writer (11th-12th)",
      summary: "Writes and edits daily morning broadcast scripts and coordinates student writers, anchors, and social media workflows."
    },
    {
      title: "Academic & Honor Activities",
      meta: "Scholastic Art & Writing · PTK · Bloomberg",
      summary: "Submitted poetry to Scholastic Art & Writing Awards; selected for Uplift writing exhibit (missed due to illness). Phi Theta Kappa member (9th) and Bloomberg Finance Fundamentals (2025)."
    }
  ],

  teaching: [
    {
      title: "DiscoverSTEM — Assistant Mentor",
      meta: "Current · Teen Leadership & Entrepreneurship",
      summary: "Mentors teens in leadership, public speaking, negotiation, and nonverbal communication."
    },
    {
      title: "Young Engineers E² — Lead Teacher",
      meta: "9th Grade · 10 hrs/week",
      summary: "Taught ages 5-10 gear ratios, structures, pulleys, levers, and introductory block coding through hands-on builds."
    },
    {
      title: "Robotics Club Youth Outreach",
      meta: "Ongoing · School & Community",
      summary: "Leads beginner builds, workshops, and youth engineering sessions."
    }
  ],

  programs: [
    {
      title: "Tapia STEM Camp at Rice University",
      meta: "July 2026 · 6-Day Residential",
      summary: "Completed advanced mathematics coursework at Rice University."
    },
    {
      title: "Rice ELITE Tech Camp",
      meta: "July 2025 · 43 Hours",
      summary: "Worked on computational modeling, data science, and engineering prototyping."
    },
    {
      title: "Mark Cuban Foundation AI Bootcamp",
      meta: "2024 · 36 Hours",
      summary: "Covered LLMs, computer vision, recommender systems, and AI bias."
    }
  ],

  honors: [
    "2026 — 1st Place (11th & 12th Grade Science Fair), Uplift North Hills (Slabsitter)",
    "2026 — DRSEF Beal Bank 4th Prize, Microbiology (Chitosan - Essential Oil Implant Coating)",
    "2026 — Patent Pending, DiscoverSTEM (Itchy Casts, co-inventor)",
    "2026 — AP Scholar Award, College Board",
    "2025 — DRSEF Honorable Mention & Terracon Engineering Excellence Award (CHIMERA)",
    "2025 — ISNA Science Jummah Science Fair, 2nd Place",
    "2025 — Bloomberg Finance Fundamentals Certification",
    "2024 — TXSEF 1st Place & $500 ExxonMobil Award, Robotics & Intelligent Machines (AssistBot)",
    "2024 — DRSEF Beal Bank 1st Place & Texas Instruments Best Engineering Project (AssistBot)",
    "2024 — Raspberry Pi Foundation Feature, Coolest Projects (AssistBot)",
    "2024 — ISNA Science Jummah Science Fair, 1st Place",
    "2023 — TXSEF 3rd Place & DRSEF Beal Bank 2nd Place, Robotics & Intelligent Machines (CopBot)"
  ]
};
