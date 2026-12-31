// Client-side gate only: visible in page source on static hosts like GitHub Pages.
// Keep sensitive personal/financial information out of public repositories.
const ACCESS_USERS = [
  { user: "guest", pass: "3149" }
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
      detail: "School officially states Do Not Rank (DNR). Internal estimate is 15/126 (changed to out of 124 due to students leaving), calculated using weighted GPA and subject to change every semester."
    },
    {
      period: "9th Grade",
      school: "Islamic School of Irving",
      detail: "Honors Class, Section A. Class Rank #3 out of 58."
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
            "AP Chemistry self-study (AP Exam: 3 — planning not to report due to low score)"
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
            "Spanish II (Prerequisite for IB Ab Initio)"
          ]
        },
        {
          heading: "Planned Self-Study & Summer Dual Credit",
          items: [
            "AP Computer Science A (May 2027)",
            "AP Statistics (May 2027)",
            "Macroeconomics — Dual Credit (Summer 2027)",
            "Calculus — Dual Credit (Summer 2027, taking qualification exam to skip prerequisites)"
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
            "IB Language & Literature HL",
            "IB History HL",
            "IB Psychology HL (upgrade from SL)",
            "IB Math AA SL",
            "IB Physics SL",
            "IB Spanish Ab Initio SL",
            "Extended Essay (EE) + TOK + CAS"
          ]
        },
        {
          heading: "Planned AP Bridge Self-Study",
          items: [
            "AP Calculus BC",
            "AP Physics C: Mechanics",
            "AP Physics C: Electricity & Magnetism",
            "(Selected due to lack of IB Math HL, IB Physics HL, and AP course offerings related to intended major at school)"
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
            "SAT 5 (Dec 2026): 1530 — 740 RW / 790 Math (Final, will not reattempt)",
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
      summary: "Low-cost (<$150 BOM) autonomous irrigation and monitoring system built to keep North Texas shrink-swell clay in a steady 20%–35% moisture zone and prevent expansion and home foundation tilt. Developed as a combined engineering, research, and entrepreneurship effort, with plans to pitch and sell the system to Texas foundation repair companies and new-homeowner groups as a preventative safeguard on newly poured residential slabs.",
      specs: [
        { k: "Hardware", v: "915 MHz dielectric soil moisture probe (WH51), Wi-Fi gateway (GW1100), dry-contact relay, 12V solenoid valve, 25 PSI drip array, custom 3D-printed PETG enclosure" },
        { k: "Software", v: "Make.com, Google Sheets, live Vercel homeowner web portal with >40% rain-forecast holds and corner-to-corner tilt tracking" },
        { k: "Testing", v: "5 controlled trials on local Rader sandy loam soil: 100% trigger reliability (+40.6% avg moisture gain vs. 0.0% control)" },
        { k: "Documentation", v: "Full hardware, CAD, and software development process documented on GitHub" },
        { k: "Status", v: "1st place at school (11th & 12th grade); advancing to Uplift Education Charter Science Fair with the intention of winning at the highest level possible (DRSEF and TXSEF), preparing a provisional patent, and pursuing commercial sales to businesses and homeowners" }
      ]
    },
    {
      title: "Autonomous Robot (Unnamed)",
      meta: "11th Grade · Active",
      short: "General-purpose autonomous robot designed from scratch for adaptable real-world tasks.",
      summary: "A modular, general-purpose autonomous platform built from scratch that can be programmed and adapted for a wide range of real-world tasks rather than serving a single fixed purpose—including security, food service, and shelving. Developed as a combined engineering, research, and entrepreneurship effort with the long-term goal of launching a startup with interested local businesses as clients.",
      specs: [
        { k: "Target Tasks", v: "Security, food service, and shelving" },
        { k: "Documentation", v: "Full development process tracked on GitHub and Docs" },
        { k: "Interest", v: "Local businesses have expressed interest in exploring real-world pilot testing and applications" }
      ]
    },
    {
      title: "Sensory Fidget Ring",
      meta: "10th Grade · MYP Personal Project",
      short: "A quiet print-in-place mechanical fidget ring designed in Fusion 360.",
      summary: "Built to provide discreet tactile feedback for autism and neurodivergence awareness and support without the noise of typical fidget toys. Learned 3D modelling and design as a result. Selected to present my project at the Uplift Education Personal Project Exhibition.",
      specs: [
        { k: "CAD", v: "Fusion 360 (self-taught)" },
        { k: "Design", v: "0.2 mm clearance print-in-place gap with 20 rounded ridges" },
        { k: "Iteration", v: "Rebuilt from bulky two-material version into one material, cutting prototype bulk by 42%" }
      ]
    },
    {
      title: "Prevention of Orthopedic Implant Infections by Using a Novel Chitosan-Essential Oil Coating to Combat S. epidermidis and E. coli Infections",
      meta: "10th Grade · Science Fair",
      short: "Natural antibacterial dip-coating for orthopedic steel and titanium implants.",
      summary: "Group of 2 research inspired by biomedical engineering, formulating and evaluating a novel natural coating combining chitosan with clove, oregano, and cinnamon essential oils to combat biofilm-forming bacteria (S. epidermidis and E. coli) without relying on traditional antibiotics.",
      specs: [
        { k: "Substrates", v: "Stainless steel and titanium (dip-coated)" },
        { k: "Validation", v: "Zone of inhibition assays standardized to 0.5 McFarland turbidity vs. S. epidermidis & E. coli; coating structural integrity verified via Scanning Electron Microscopy (SEM)" },
        { k: "Result", v: "Significant growth inhibition — up to 20 mm ZOI with 2% clove oil; DRSEF Beal Bank 4th Prize (Microbiology)" }
      ]
    },
    {
      title: "CHIMERA",
      meta: "9th Grade · ROS2 & Ubuntu 22.04",
      short: "Multi-role home robot covering caretaking, security, tutoring, and companionship.",
      summary: "Multi-functional robot functioning as a daytime elderly caretaker (medication reminders, alerts, wellness checks), a night security robot (intruder detection, instant phone alerts, emergency calling), a student tutor, and a playmate (Gemini AI integration).",
      specs: [
        { k: "Compute & OS", v: "Ubuntu 22.04, Python, ROS2, Raspberry Pi 4B, Arduinos for motor control" },
        { k: "Sensors & AI", v: "LiDAR and IMU for mapping, depth camera vision, facial recognition, Gemini AI for emotional support and voice assistance, wireless controller teleoperation" },
        { k: "Result", v: "DRSEF Honorable Mention & Terracon Engineering Excellence Award" }
      ]
    },
    {
      title: "AssistBot (Service and Companion Robot for the Elderly, Lonely, and Impaired)",
      meta: "8th Grade · ROS Companion Robot",
      short: "Autonomous companion robot checking on seniors and stroke/aphasia patients.",
      summary: "Service and companion robot designed to assist seniors and stroke/aphasia patients living alone by running autonomous well-being checks with facial recognition, condition inquiries via text-to-speech, physical non-verbal distress emergency buttons, and automated emergency calls.",
      specs: [
        { k: "Hardware", v: "ROS, LiDAR mapping, depth camera vision, Raspberry Pi, physical non-verbal distress emergency buttons" },
        { k: "Integrations", v: "Python Twilio API (emergency calls) + Alexa APIs (medication reminders, appointment alerts, cognitive engagement through stories and jokes)" },
        { k: "Result", v: "TXSEF 1st Place ($500 ExxonMobil Award), DRSEF Beal Bank 1st Place, TI Best Engineering Project Award, Raspberry Pi Foundation Feature" }
      ],
      links: [
        { label: "Read the Raspberry Pi Foundation Feature!", url: "https://www.raspberrypi.com/news/do-you-know-a-young-person-who-could-enter-this-years-coolest-projects/" }
      ]
    },
    {
      title: "CopBot (School Security Robot using AI-based Facial Recognition, DNN-based Weapon Identification, and Live Streaming)",
      meta: "7th Grade · Raspberry Pi & OpenCV",
      short: "School security prototype with facial recognition and weapon detection.",
      summary: "Motivated by the Uvalde school shooting—where a Border Patrol tactical team did not breach the classroom until more than 70 minutes after the attack began—this prototype was built to help identify school security threats earlier, stream real-time video, and provide 2-way communication for emergency response authorities.",
      specs: [
        { k: "Stack", v: "Raspberry Pi, Python, OpenCV, ImageMagick" },
        { k: "Accuracy", v: "AI facial recognition (99.38% accuracy) for intruder detection · DNN model for weapon detection (90% accuracy for guns, rifles, knives)" },
        { k: "Result", v: "TXSEF 3rd Place & DRSEF Beal Bank 2nd Place (Robotics & Intelligent Machines)" }
      ]
    }
  ],

  patentBook: [
    {
      title: "Patent Pending: Itchy Casts",
      meta: "2026 · Co-Inventor (DiscoverSTEM)",
      body: "Co-invented a patent-pending medical cast device using internal water cooling, coin vibration motors, and motorized air dampers with five fellow students and two mentors to relieve itching under casts safely."
    },
    {
      title: "Book: Whispers of the Erased",
      meta: "2024 (9th Grade) · Self-Published on Amazon",
      body: "Mystery/fiction novel written for NaNoWriMo following a character-driven story about uncovering buried secrets and holding onto what matters when the truth is hidden. Managed the full publishing process end-to-end: writing, editing, digital formatting, cover design, and self-publishing distribution on Amazon."
    }
  ],

  clubs: [
    {
      title: "Robotics Club — President (Oct 2026)",
      meta: "Competitions & Hands-On Projects",
      body: "In progress: preparing to compete in the American Rocketry Competition while focusing on community initiatives with school youth through workshops, programs, teaching, and school events. Teaching inexperienced members robotics through hands-on projects including RC cars for fundraising, a Student ID reader for bathrooms or passes, and a school -grams delivery system that circles the recipient and sings Happy Birthday or a custom message."
    },
    {
      title: "Futurestars Toastmasters Youth Club",
      meta: "Member since 8th Grade · 11th: Treasurer · 11th–12th: Treasurer + Co-President",
      body: "Participate in weekly 2-hour instructional and practice sessions focused on mastering public speaking, vocal variety, and formal speech structure. Newly appointed Co-President in 11th grade to lead club meetings, mentor newer members, and coordinate club activities. Serving as Treasurer managing club expenses and maintaining detailed registration, attendance, and fee-collection databases for 39 members. Regularly present prepared and impromptu speeches while fulfilling rotating roles (Table Topics Master, General Evaluator). Earned 2nd place in the club’s annual Humorous Speech Contest with a structured 5-to-7-minute speech."
    },
    {
      title: "Announcements Crew",
      meta: "Writer Understudy (Current) · Promoted to Lead Writer (Second Semester)",
      body: "Currently serving as Writer Understudy—in charge of writing daily scripts in tandem with the crew to showcase their personalities. Duties include completing the script by 8:30 PM the night before, compiling updates from Schoology posts, Panther Pause, and the Teacher Requests for Announcements spreadsheet, checking submitted announcements, and double-checking grammar and spelling. Will be promoted to Lead Writer in second semester, overseeing and reviewing scripts, managing understudies, filling in when needed, making final night-before adjustments, and organizing scripts according to the Notion format."
    },
    {
      title: "Academic & Honor Activities",
      meta: "Phi Theta Kappa · Bloomberg",
      body: "Phi Theta Kappa Honor Society (9th Grade): Inducted member of the international honor society recognizing academic excellence among two-year/dual-credit college students. Bloomberg Finance Fundamentals (2025): Completed interactive e-learning certification covering markets, asset classes, financial decision-making, real-world scenario evaluation, and personal money management."
    }
  ],

  teaching: [
    {
      title: "DiscoverSTEM — Assistant Mentor",
      meta: "Current · Teen Leadership & Entrepreneurship",
      summary: "Mentors teens in leadership and entrepreneurship, including public speaking, negotiation, and nonverbal communication skills learned through Toastmasters."
    },
    {
      title: "Young Engineers E² — Lead Teacher",
      meta: "9th Grade · 10 hrs/week",
      summary: "Primary instructor dedicating 10 hours per week leading mechanical engineering and coding workshops for ages 5–10. Designed and delivered lessons on gear ratios, structural integrity, pulleys, and simple levers, guiding students through translating mechanics into physical builds and introductory block-based programming."
    },
    {
      title: "VR Coding Teacher’s Assistant",
      meta: "Volunteer · Grades 3–5",
      summary: "Volunteered as a teacher’s assistant for Grades 3–5 helping with hands-on coding lessons using VR headsets. Supported classroom instruction in an interactive 3D environment, managed VR equipment, and provided one-on-one troubleshooting."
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
      summary: "Completed 6-day residential program focused on advanced mathematics coursework at Rice University."
    },
    {
      title: "Rice ELITE Tech Camp",
      meta: "July 2025 · 43 Hours",
      summary: "Completed 43 hours applying computational modeling, data science, and engineering prototyping."
    },
    {
      title: "Mark Cuban Foundation AI Bootcamp",
      meta: "2024 · 36 Hours",
      summary: "Completed 36 hours on LLMs, computer vision, recommender systems, and AI bias."
    },
    {
      title: "MITES Summer & Semester / CMU SAMS",
      meta: "Currently Applying",
      summary: "Applications in progress for MITES Summer, MITES Semester, and CMU SAMS."
    }
  ],

  honorsStats: [
    { big: "14", label: "Honors & Milestones" },
    { big: "2×", label: "TXSEF State Podiums" },
    { big: "1", label: "Patent Pending" },
    { big: "1", label: "Global Pi Feature" }
  ],

  honors: [
    { year: "2026", title: "1st Place (11th & 12th Grade Science Fair)", detail: "Uplift North Hills — Slabsitter" },
    { year: "2026", title: "DRSEF Beal Bank 4th Prize, Microbiology", detail: "Prevention of Orthopedic Implant Infections by Using a Novel Chitosan-Essential Oil Coating to Combat S. epidermidis and E. coli Infections" },
    { year: "2026", title: "Patent Pending (Co-Inventor)", detail: "DiscoverSTEM — Itchy Casts" },
    { year: "2026", title: "AP Scholar Award", detail: "College Board" },
    { year: "2025", title: "DRSEF Honorable Mention & Terracon Award", detail: "Engineering Excellence — CHIMERA" },
    { year: "2025", title: "ISNA Science Jummah Science Fair", detail: "2nd Place" },
    { year: "2025", title: "Bloomberg Finance Fundamentals", detail: "Certification" },
    { year: "2024", title: "TXSEF 1st Place & $500 ExxonMobil Award", detail: "Robotics & Intelligent Machines — AssistBot" },
    { year: "2024", title: "DRSEF Beal Bank 1st Place & TI Best Engineering Project Award", detail: "AssistBot" },
    {
      year: "2024",
      title: "Raspberry Pi Foundation Feature",
      detail: "Coolest Projects — AssistBot",
      link: { label: "Read article", url: "https://www.raspberrypi.com/news/do-you-know-a-young-person-who-could-enter-this-years-coolest-projects/" }
    },
    { year: "2024", title: "ISNA Science Jummah Science Fair", detail: "1st Place" },
    { year: "2024", title: "Phi Theta Kappa Honor Society", detail: "Member (9th Grade)" },
    { year: "2023", title: "TXSEF 3rd Place & DRSEF Beal Bank 2nd Place", detail: "Robotics & Intelligent Machines — CopBot" }
  ]
};
