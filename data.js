// Client-side gate only: visible in page source on static hosts like GitHub Pages.
// Keep sensitive personal/financial information out of public repositories.
const ACCESS_USERS = [
  { user: "sunfish", pass: "3149" }
];

const SITE_DATA = {
  general: [
    {
      title: "Basic Info",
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
        { k: "Intended Degree", v: "BS Mechanical / Computer / Electrical & Computer Engineering (ECE)" },
        { k: "Focus", v: "Robotics & Mechatronics" },
        { k: "Target Colleges", v: "Aiming for top engineering programs (e.g., MIT, CMU, Rice, Stanford) alongside strong Texas schools (e.g., UT Austin, Texas A&M, UT Dallas)." }
      ]
    }
  ],

  history: [
    {
      period: "10th - Present",
      school: "Uplift North Hills",
      detail: "School officially states Do Not Rank (DNR). Internal estimate is 15/126, calculated using weighted GPA and subject to change every semester."
    },
    {
      period: "9th Grade",
      school: "Islamic School of Irving",
      detail: "Class Rank #3 out of 58."
    }
  ],

  academics: [
    {
      title: "9th Grade — Islamic School of Irving",
      meta: "Rank 3/58 · AVG 97.0588 · CUM GPA 4.6563 · WT 8.5",
      groups: [
        {
          heading: "High School Coursework",
          items: [
            "AP Human Geography (98 · AP Exam: 5)",
            "Pre-AP Biology (98)",
            "Geometry (97)",
            "Computer Science (99)",
            "English I (97)",
            "Arabic I (96)",
            "Honors Quran I (99)",
            "Islamic Studies (97)"
          ]
        },
        {
          heading: "Dual Credit (Dallas College)",
          items: [
            "Art Appreciation (A)",
            "Intro to Computing (A)",
            "Learning Framework (A)",
            "Texas Government (A)",
            "US History (A)"
          ]
        }
      ]
    },
    {
      title: "10th Grade — Uplift North Hills",
      meta: "UW GPA 3.98 · W GPA ~4.29",
      groups: [
        {
          heading: "High School Coursework",
          items: [
            "English II Honors MYP (99)",
            "CTE Capstone I (100)",
            "Spanish I MYP (98)",
            "Digital Design (97)",
            "Chemistry MYP Honors (96)",
            "Art I MYP (95)",
            "Algebra II MYP Honors (95)",
            "World History AP (93 · AP Exam: 4)",
            "AP Chemistry self-study (AP Exam: 3)"
          ]
        },
        {
          heading: "Dual Credit (Dallas College)",
          items: [
            "Federal Government (A)"
          ]
        }
      ]
    },
    {
      title: "11th Grade — Uplift North Hills (Current)",
      meta: "UW GPA 3.99 · W GPA ~4.28 · IB Diploma Year 1",
      groups: [
        {
          heading: "Current Coursework",
          items: [
            "IB Language & Literature HL",
            "IB History of the Americas HL",
            "IB Psychology SL",
            "IB Math AA SL",
            "IB Physics SL",
            "Theory of Knowledge (TOK)",
            "Spanish II"
          ]
        },
        {
          heading: "Planned Self-Study & Summer Dual Credit",
          items: [
            "AP Computer Science A (May 2027)",
            "AP Statistics (May 2027)",
            "Macroeconomics — Dual Credit (Summer 2027)"
          ]
        }
      ]
    },
    {
      title: "12th Grade — Planned",
      meta: "IB Diploma Year 2 + AP Bridge Self-Study",
      groups: [
        {
          heading: "IB Coursework",
          items: [
            "IB Psychology HL (upgrade from SL)",
            "IB Spanish Ab Initio SL",
            "Extended Essay (EE) + TOK + CAS"
          ]
        },
        {
          heading: "Planned AP Bridge Self-Study",
          items: [
            "AP Calculus BC",
            "AP Physics C: Mechanics",
            "AP Physics C: Electricity & Magnetism"
          ]
        }
      ]
    },
    {
      title: "Standardized Testing",
      meta: "SAT Complete · ACT Scheduled",
      highlights: [
        { num: "1530", lbl: "Final SAT (Dec 2026)" },
        { num: "740", lbl: "Reading & Writing" },
        { num: "790", lbl: "Math" },
        { num: "Mar 2027", lbl: "ACT (School Requirement)" }
      ],
      groups: [
        {
          heading: "SAT Attempt History",
          items: [
            "SAT 5 (Dec 2026): 1530 — 740 RW / 790 Math (Final)",
            "SAT 4 (Nov 2026): 1470 — 720 RW / 750 Math",
            "SAT 3 (Sep 2026): 1460 — 730 RW / 730 Math",
            "SAT 2 (Aug 2026): 1390 — 730 RW / 660 Math",
            "SAT 1 (Mar 2026): 1370 — 710 RW / 660 Math"
          ]
        }
      ]
    }
  ],

  projects: [
    {
      title: "Slabsitter",
      meta: "11th Grade · Active",
      short: "Closed-loop IoT soil-moisture and temperature system stabilizing North Texas clay around house foundations.",
      summary: "Low-cost (<$150 BOM) autonomous irrigation and monitoring system built to keep North Texas shrink-swell clay in a steady 20%–35% moisture zone and prevent expansion and home foundation tilt.",
      specs: [
        { k: "Hardware", v: "915 MHz WH51 probe, GW1100 gateway, dry-contact relay, 12V solenoid valve, 25 PSI drip array, custom PETG enclosure" },
        { k: "Software", v: "Make.com, Google Sheets, Vercel homeowner portal with >40% rain-forecast holds and corner-to-corner tilt tracking" },
        { k: "Testing", v: "5 controlled trials on Rader sandy loam: 100% trigger reliability (+40.6% avg moisture gain vs. 0.0% control)" },
        { k: "Status", v: "1st place at school; advancing to Uplift Charter fair, DRSEF, TXSEF, and provisional patent prep" }
      ]
    },
    {
      title: "Unnamed Autonomous Robot",
      meta: "11th Grade · Active",
      short: "General-purpose autonomous robot designed from scratch for adaptable real-world tasks.",
      summary: "A modular autonomous platform aimed at small businesses that can be easily repurposed according to the business across security, food service, and shelving.",
      specs: [
        { k: "Target Tasks", v: "Security, food service, and shelving" },
        { k: "Documentation", v: "Tracked on GitHub and Docs" },
        { k: "Interest", v: "Local businesses interested in exploring real-world pilot testing" }
      ]
    },
    {
      title: "Sensory Fidget Ring",
      meta: "10th Grade · MYP Personal Project",
      short: "A quiet print-in-place mechanical fidget ring designed in Fusion 360.",
      summary: "Built to provide discreet tactile feedback for autism and neurodivergence support without the noise of typical fidget toys. Learned 3D modelling and design as a result. Selected to present my project at the Uplift Education Personal Project Exhibition.",
      specs: [
        { k: "CAD", v: "Fusion 360 (self-taught)" },
        { k: "Design", v: "0.2 mm clearance print-in-place gap with 20 rounded ridges" },
        { k: "Iteration", v: "Rebuilt from bulky two-material version into one material, cutting prototype bulk by 42%" }
      ]
    },
    {
      title: "Chitosan Implant Coating",
      meta: "10th Grade · Science Fair",
      short: "Natural antibacterial dip-coating for orthopedic steel and titanium implants.",
      summary: "Group of 2 research testing chitosan blended with clove, oregano, and cinnamon essential oils to prevent biofilm infections without ineffective traditional antibiotics.",
      specs: [
        { k: "Substrates", v: "Stainless steel and titanium (dip-coated)" },
        { k: "Validation", v: "0.5 McFarland turbidity ZOI assays vs. S. epidermidis & E. coli; verified via SEM" },
        { k: "Result", v: "Up to 20 mm ZOI with 2% clove oil; DRSEF 4th Prize (Microbiology)" }
      ]
    },
    {
      title: "CHIMERA",
      meta: "9th Grade · ROS2 & Ubuntu 22.04",
      short: "Multi-role home robot covering caretaking, security, tutoring, and companionship.",
      summary: "Combined daytime wellness reminders, night intruder detection, tutoring, and voice assistance inside a single ROS2 platform.",
      specs: [
        { k: "Compute & OS", v: "Ubuntu 22.04, ROS2, Raspberry Pi 4B, Arduino motor control" },
        { k: "Sensors & AI", v: "LiDAR, IMU, depth camera, facial recognition, Gemini AI voice, wireless teleoperation" },
        { k: "Result", v: "DRSEF Honorable Mention & Terracon Engineering Excellence Award" }
      ]
    },
    {
      title: "AssistBot",
      meta: "8th Grade · ROS Companion Robot",
      short: "Autonomous companion robot checking on seniors and stroke/aphasia patients.",
      summary: "Designed to run wellness checks, respond to non-verbal distress buttons, place emergency calls, and offer medication reminders and stories.",
      specs: [
        { k: "Hardware", v: "ROS, LiDAR, depth camera, Raspberry Pi, physical distress buttons" },
        { k: "Integrations", v: "Python Twilio API (emergency calls) + Alexa API (reminders, stories, jokes)" },
        { k: "Result", v: "TXSEF 1st Place ($500 ExxonMobil), DRSEF 1st Place, TI Best Engineering, Raspberry Pi Feature" }
      ],
      links: [
        { label: "Read the Raspberry Pi Foundation Feature!", url: "https://www.raspberrypi.com/news/do-you-know-a-young-person-who-could-enter-this-years-coolest-projects/" }
      ]
    },
    {
      title: "CopBot",
      meta: "7th Grade · Raspberry Pi & OpenCV",
      short: "School security prototype with facial recognition and weapon detection.",
      summary: "Built to identify threats earlier and stream live video with two-way communication for faster situational awareness.",
      specs: [
        { k: "Stack", v: "Raspberry Pi, Python, OpenCV, ImageMagick" },
        { k: "Accuracy", v: "99.38% facial recognition · 90% DNN weapon detection (guns, rifles, knives)" },
        { k: "Result", v: "TXSEF 3rd Place & DRSEF 2nd Place (Robotics & Intelligent Machines)" }
      ]
    }
  ],

  patentBook: [
    {
      title: "Patent Pending: Itchy Casts",
      meta: "2026 · Co-Inventor (DiscoverSTEM)",
      body: "Co-invented a medical cast relief system combining internal water cooling, coin vibration motors, and motorized air dampers with five fellow students and two mentors to help patients avoid unsafe scratching inside casts."
    },
    {
      title: "Book: Whispers of the Erased",
      meta: "2024 (9th Grade) · Self-Published on Amazon",
      body: "Mystery/fiction novel written for NaNoWriMo about memory, identity, loss, and hidden truths. Handled writing, editing, formatting, cover design, and self-publishing."
    }
  ],

  clubs: [
    {
      title: "Robotics Club — President (Oct 2026)",
      meta: "Competition & Member Builds",
      body: "Preparing for the American Rocketry Competition, running youth workshops, and guiding members through RC cars, student ID readers, and a singing-grams delivery build."
    },
    {
      title: "Futurestars Toastmasters Youth Club",
      meta: "Member since 8th Grade · Treasurer & Co-President",
      body: "Weekly speech practice, Table Topics Master, and General Evaluator; earned 2nd place in the annual Humorous Speech Contest."
    },
    {
      title: "Announcements Crew",
      meta: "Main Writer (10th–11th) · Lead Writer (11th–12th)",
      body: "Writes and edits daily morning broadcast scripts and coordinates student writers, anchors, and social media workflows."
    },
    {
      title: "Academic & Honor Activities",
      meta: "Scholastic Art & Writing · PTK · Bloomberg",
      body: "Submitted poetry to Scholastic Art & Writing Awards; selected for Uplift writing exhibit (missed due to illness). Phi Theta Kappa member (9th) and Bloomberg Finance Fundamentals (2025)."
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
      summary: "Taught ages 5–10 gear ratios, structures, pulleys, levers, and introductory block coding through hands-on builds."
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
      summary: "Computational modeling, data science, and engineering prototyping."
    },
    {
      title: "Mark Cuban Foundation AI Bootcamp",
      meta: "2024 · 36 Hours",
      summary: "LLMs, computer vision, recommender systems, and AI bias."
    }
  ],

  honorsStats: [
    { big: "12", label: "Honors & Milestones" },
    { big: "2×", label: "TXSEF State Podiums" },
    { big: "1", label: "Patent Pending" },
    { big: "1", label: "Global Pi Feature" }
  ],

  honors: [
    { year: "2026", title: "1st Place (11th & 12th Grade Science Fair)", detail: "Uplift North Hills — Slabsitter" },
    { year: "2026", title: "DRSEF Beal Bank 4th Prize, Microbiology", detail: "Chitosan–Essential Oil Implant Coating" },
    { year: "2026", title: "Patent Pending (Co-Inventor)", detail: "DiscoverSTEM — Itchy Casts" },
    { year: "2026", title: "AP Scholar Award", detail: "College Board" },
    { year: "2025", title: "DRSEF Honorable Mention & Terracon Award", detail: "Engineering Excellence — CHIMERA" },
    { year: "2025", title: "ISNA Science Jummah Science Fair", detail: "2nd Place" },
    { year: "2025", title: "Bloomberg Finance Fundamentals", detail: "Certification" },
    { year: "2024", title: "TXSEF 1st Place & $500 ExxonMobil Award", detail: "Robotics & Intelligent Machines — AssistBot" },
    { year: "2024", title: "DRSEF Beal Bank 1st Place & TI Best Engineering", detail: "AssistBot" },
    {
      year: "2024",
      title: "Raspberry Pi Foundation Feature",
      detail: "Coolest Projects — AssistBot",
      link: { label: "Read article", url: "https://www.raspberrypi.com/news/do-you-know-a-young-person-who-could-enter-this-years-coolest-projects/" }
    },
    { year: "2024", title: "ISNA Science Jummah Science Fair", detail: "1st Place" },
    { year: "2023", title: "TXSEF 3rd Place & DRSEF Beal Bank 2nd Place", detail: "Robotics & Intelligent Machines — CopBot" }
  ]
};
