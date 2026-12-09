// =====================================================================
// === HƯỚNG DẪN CHỈNH SỬA (EDITING GUIDE) ===
// Sửa trực tiếp các giá trị trong dấu "..." rồi Commit trên GitHub.
// Không xóa dấu phẩy (,) hoặc ngoặc {} []. Mỗi mục trong [ ] là một khối.
// Thêm Publication/Project: copy nguyên một khối { ... } rồi sửa nội dung.
// Hoặc mở index.html?edit=1 (Ctrl+Shift+E) -> "Download Updated data.js".
// =====================================================================
const PORTFOLIO_DATA = {

  // === HỒ SƠ CÁ NHÂN (PROFILE) ===
  profile: {
    name: "Phu Thanh Nguyen",
    nameVi: "Nguyễn Phú Thành",
    title: "Prospective MS–PhD Researcher in Mechanical Engineering | Mechanical Design & CAE/FEA Engineer (CSWP Certified)",
    tagline: "Bridging Compliant Mechanisms, Finite Element Simulation, and AI-Driven Optimization for Next-Generation Precision Manufacturing.",
    badge: "Open to Fall 2027 MS–PhD Supervision in South Korea",
    targetProgram: "Integrated Master's – Ph.D. Program in Mechanical Engineering in South Korea (Fall / September 2027 Intake)",
    institution: "Senior Undergraduate Student in Machine Manufacturing Technology, Faculty of Mechanical Engineering, Ho Chi Minh City University of Technology and Engineering (HCMUTE), Vietnam (2023 – 2027)",
    gpa: "3.40 / 4.00 (8.19 / 10.0 across 143 credits) — 5-Time Consecutive Academic Encouragement Scholarship Recipient",
    thesisStatus: "Graduation thesis defense: January 2027",
    english: "TOEIC 510 (May 2025); preparing for IELTS 6.5–7.0 by June 2027",
    availability: "September 2027",
    orcid: "0009-0001-8647-6469",
    orcidUrl: "https://orcid.org/0009-0001-8647-6469",
    wos: "RRJ-6269-2026",
    email: "nguyenphuthanh07@gmail.com",
    location: "Ho Chi Minh City, Vietnam",
    github: "https://github.com/phuthanhnguyen", // <-- sửa link GitHub thật
    avatar: "avatar.jpg",
    cv: "CV_Phu_Thanh_Nguyen.pdf",
    interests: [
      "Compliant Mechanisms & Flexure Hinges",
      "Low-Frequency Vibration-Assisted Machining (LF-VAD)",
      "Finite Element Analysis (FEA)",
      "Surrogate Modeling & Metaheuristic Optimization (RSM-GA, ANN-MFO)",
      "Precision CNC Turning & Drilling"
    ]
  },

  // === GIỚI THIỆU (ABOUT) ===
  about: "I am a senior undergraduate in Machine Manufacturing Technology at the Faculty of Mechanical Engineering, HCMUTE, with a solid foundation in mechanical design, manufacturing processes, and precision metrology. My research focuses on flexure-based compliant mechanisms for low-frequency vibration-assisted machining (LF-VAD), where I combine ANSYS finite element analysis with hybrid AI and metaheuristic optimization (ANN-MFO and RSM-GA). This work has produced a first-author SCIE/Scopus Q2 paper in Machines (MDPI) and a co-authored Q1 article, alongside an experimental graduation thesis on piezoelectric-driven CNC face turning. I complement my research with industry CAD/CAM experience, CSWP certification, and leadership in international conference organization. I am ready to contribute immediately to a South Korean mechanical engineering laboratory starting September 2027.",

  // === CHỈ SỐ (METRICS) === value số sẽ chạy hiệu ứng đếm; chữ thì hiển thị nguyên
  metrics: [
    { value: "3.40", suffix: " / 4.00", label: "Cumulative GPA (8.19/10 across 143 Credits)" },
    { value: "2", suffix: "", label: "Peer-Reviewed SCIE/Scopus Papers (Q1 & Q2)" },
    { value: "15", suffix: "+", label: "National & City Honors / Merit Scholarships" },
    { value: "CSWP", suffix: "", label: "Dassault Systèmes Certified SOLIDWORKS Professional" }
  ],

  // === CÔNG BỐ (PUBLICATIONS) === category: journal | thesis | grant
  publications: [
    {
      category: "journal", badge: "SCIE / Scopus Q2 – First Author", gold: true,
      title: "Design Optimization and Prediction of a New Compliant Mechanism for Vibration-Assisted Drilling by a Hybrid Approach of RSM-GA and ANN-MFO",
      authors: "Phu Thanh Nguyen, Van Khoa Le, Hieu Giang Le, and Minh Phung Dang*",
      venue: "Machines (MDPI), 2026, 14(12), 1459",
      doi: "https://doi.org/10.3390/machines14121459",
      highlights: "Reduced parasitic motion error to 0.195%; increased 1st natural frequency by 12.5% (from 748.76 Hz to 842.46 Hz); hybrid ANN-MFO surrogate model achieved R² = 0.9787 (RMSE = 1.618 Hz) on five held-out exploratory FEA test cases (25 FEA observations in total; descriptive, not independent validation). Published 7 December 2026; funded by HCMUTE project grant T2025-75.",
      bibtex: "@article{nguyen2026compliant,\n  author  = {Nguyen, Phu Thanh and Le, Van Khoa and Le, Hieu Giang and Dang, Minh Phung},\n  title   = {Design Optimization and Prediction of a New Compliant Mechanism for Vibration-Assisted Drilling by a Hybrid Approach of {RSM-GA} and {ANN-MFO}},\n  journal = {Machines},\n  publisher = {MDPI},\n  year    = {2026},\n  volume  = {14},\n  number  = {12},\n  pages   = {1459},\n  doi     = {10.3390/machines14121459}\n}"
    },
    {
      category: "journal", badge: "SCIE / Scopus Q1 – Co-Author", gold: true,
      title: "Linear-sensitivity conductive gels via one-pot synthesis for wearable strain sensors and triboelectric nanogenerators",
      authors: "Phu Thanh Nguyen, et al. (edit full author list here)",
      venue: "Journal of Science: Advanced Materials and Devices (Elsevier – SCIE/Scopus Q1), 2026",
      doi: "https://doi.org/10.1016/j.jsamd.2026.101308",
      highlights: "",
      bibtex: "@article{nguyen2026gels,\n  author  = {Nguyen, Phu Thanh and others},\n  title   = {Linear-sensitivity conductive gels via one-pot synthesis for wearable strain sensors and triboelectric nanogenerators},\n  journal = {Journal of Science: Advanced Materials and Devices},\n  publisher = {Elsevier},\n  year    = {2026},\n  doi     = {10.1016/j.jsamd.2026.101308}\n}"
    },
    {
      category: "thesis", badge: "Undergraduate Graduation Thesis – Defense Jan 2027", gold: false,
      title: "Experimental and Statistical Investigation of Low-Frequency Vibration-Assisted CNC Face Turning (0–1000 Hz) on Al 6061-T6 and SUS 316L Using a Piezoelectric-Driven Compliant Mechanism",
      authors: "Phu Thanh Nguyen",
      venue: "Advisor: Dr. Minh Phung Dang (HCMUTE)",
      doi: "",
      highlights: "Methods: LeadWell-T5 CNC Lathe, Taguchi L27, ANOVA, RSM.",
      bibtex: ""
    },
    {
      category: "grant", badge: "Student Research Grant – Completed Dec 2024", gold: false,
      title: "Recycling Waste Paper into Food Packaging Bags",
      authors: "Phu Thanh Nguyen",
      venue: "HCMUTE Student Research Grant, Dec 2024",
      doi: "",
      highlights: "Certified by HCMUTE Office of Science and Technology (Cert. No. 238_A/GCN-KHCN).",
      bibtex: ""
    }
  ],

  // === DỰ ÁN (PROJECTS) === category: research | cad | robotics
  projects: [
    {
      category: "research", title: "1-DOF Spatial Compliant Mechanism for Low-Frequency Vibration-Assisted Drilling (LF-VAD)",
      summary: "Monolithic two-stage structure with right-circular flexure hinges (AL7075-T6, 230×230×205 mm³), static & modal FEA in ANSYS Workbench 2026, achieving safety factor > 2.02 and fatigue life > 3.17×10⁶ cycles.",
      image: "fig-compliant-fea.png", tags: ["ANSYS 2026", "AL7075-T6", "Flexure Hinges", "Modal FEA"],
      objective: "Design a monolithic 1-DOF spatial compliant mechanism that delivers low-frequency vibration for assisted drilling with minimal parasitic motion.",
      methodology: "Two-stage monolithic structure with right-circular flexure hinges in AL7075-T6 (230×230×205 mm³); static structural, modal and fatigue analysis in ANSYS Workbench 2026.",
      results: "Optimized design: minimum safety factor 2.0244; minimum fatigue life 3.17×10⁶ cycles; max von Mises stress 249.46 MPa; parasitic motion error 0.195% over 5–300 μm input."
    },
    {
      category: "research", title: "Hybrid ANN-MFO & RSM-GA Surrogate Modeling Framework",
      summary: "Artificial Neural Network coupled with Moth-Flame Optimization (MFO) and Genetic Algorithm (GA) in MATLAB & ANSYS DesignXplorer to optimize resonant frequency (R² = 0.9787, RMSE = 1.618 Hz).",
      image: "fig-ann-mfo.png", tags: ["MATLAB", "ANN", "MFO", "GA", "DesignXplorer"],
      objective: "Build an accurate surrogate-based optimization framework to maximize the resonant frequency of the compliant mechanism.",
      methodology: "ANN coupled with Moth-Flame Optimization and a Genetic Algorithm, benchmarked against RSM-GA, using MATLAB and ANSYS DesignXplorer.",
      results: "R² = 0.9787, RMSE = 1.618 Hz on five exploratory test cases (25 FEA observations; final network: 2–3–1 ANN with inputs P2, P3); GA optimum 844.25 Hz confirmed by FEA at 842.46 Hz (0.2% error); 1st natural frequency raised 12.5% (748.76 Hz to 842.46 Hz); parasitic motion error 0.195%; ANOVA: groove radius P3 contributes 68.71% of variance."
    },
    {
      category: "cad", title: "Piezoelectric-Actuated LF-VAD in CNC Face Turning (Graduation Thesis)",
      summary: "Experimental surface roughness (Ra) investigation on Al 6061-T6 and biomedical SUS 316L using a LeadWell-T5 CNC lathe, Taguchi L27 orthogonal array, ANOVA, and RSM.",
      image: "fig-cnc-turning.png", tags: ["LeadWell-T5", "Taguchi L27", "ANOVA", "RSM", "Minitab"],
      objective: "Quantify how low-frequency (0–1000 Hz) vibration assistance affects surface roughness (Ra) in face turning of Al 6061-T6 and SUS 316L.",
      methodology: "Piezoelectric-driven compliant mechanism on a LeadWell-T5 CNC lathe; Taguchi L27 orthogonal array; ANOVA and Response Surface Methodology in Minitab.",
      results: "Thesis defense January 2027; statistical models relate vibration and cutting parameters to Ra."
    },
    {
      category: "cad", title: "Automotive Protective Cover CAD/CAM Design (Industry Internship at SSPACE)",
      summary: "18-week engineering internship at SSPACE Solutions & Services Co., Ltd. (Nov 2026); parametric 3D modeling and standardized 2D engineering drafting for Ford vehicle protective cover projects.",
      image: "fig-sspace-cad.png", tags: ["SOLIDWORKS", "Parametric CAD", "2D Drafting", "GD&T"],
      objective: "Deliver production-ready CAD data for Ford vehicle protective covers in an industrial setting.",
      methodology: "Parametric 3D modeling and standardized 2D engineering drafting over an 18-week internship (Nov 2026).",
      results: "Completed 18-week internship at SSPACE Solutions & Services Co., Ltd."
    },
    {
      category: "robotics", title: "FME Robogladiators – Mechatronic Combat Robot Design",
      summary: "Mechanical chassis design, drivetrain calculation, and fabrication of a combat robot for FEEE Robogladiators (HCMUTE, Nov 2024).",
      image: "fig-robogladiators.png", tags: ["Chassis Design", "Drivetrain", "Fabrication", "Mechatronics"],
      objective: "Design and build a competitive combat robot for FEEE Robogladiators at HCMUTE.",
      methodology: "Mechanical chassis design, drivetrain calculation, and hands-on fabrication.",
      results: "Competed at FEEE Robogladiators, HCMUTE, November 2024."
    },
    {
      category: "robotics", title: "Undergraduate Teaching Assistantship in Tolerances & Metrology",
      summary: "Teaching Assistant under Assoc. Prof. Dr. Do Thanh Trung at HCMUTE; guided students in precision mechanical measurement labs and graded technical coursework.",
      image: "fig-metrology-ta.png", tags: ["Metrology", "Tolerances", "Teaching", "Lab Instruction"],
      objective: "Support instruction in Tolerances & Metrology for undergraduate mechanical engineering students.",
      methodology: "Guided precision mechanical measurement labs and graded technical coursework under Assoc. Prof. Dr. Do Thanh Trung.",
      results: "Teaching Assistant at HCMUTE."
    }
  ],

  // === KỸ NĂNG (SKILLS) ===
  skills: [
    { icon: "fa-cube", title: "3D CAD & Mechanical Design", items: ["SOLIDWORKS 2018–2026 (CSWP Certified)", "AutoCAD 2D (Certified)", "Creo Parametric 12.4", "Siemens NX 12", "GD&T & Engineering Drafting"] },
    { icon: "fa-wave-square", title: "CAE / FEA & Structural Optimization", items: ["ANSYS Workbench (19.2, 2024 R2, 2026 R1)", "Static Structural, Modal & Fatigue Analysis", "Kriging Metamodeling", "Genetic Algorithm (GA)"] },
    { icon: "fa-brain", title: "AI, Data Science & Statistical DOE", items: ["MATLAB (ANN, Moth-Flame Optimization – MFO)", "Python", "Minitab (Taguchi Orthogonal Arrays, ANOVA, Response Surface Methodology – RSM)"] },
    { icon: "fa-gears", title: "CAM, CNC Machining & Automation", items: ["Mastercam", "CIMCO Edit", "SinuTrain", "LeadWell-T5 CNC Lathe Operation", "Mitsubishi PLC FX3U (GX Works 2)"] }
  ],

  // === HONORS (cột trái) === mỗi mục: title + detail
  honors: [
    { title: "'Student of 5 Merits' (Sinh viên 5 tốt) – National, City & University Levels", detail: "National level 2024–2025 (Central Committee of Vietnam Students' Association, Dec 2025); Ho Chi Minh City level 2025; University level 2023–2024." },
    { title: "Student Leadership & Research Recognition (HCMUTE)", detail: "'Typical Student Model in Scientific Research' 2023–2024; Exemplary Youth Union–Association Cadre (2023–2024, 2025, 2026); 'Advanced Youth Following Uncle Ho's Teachings' 2025." },
    { title: "Certificates of Merit – Ho Chi Minh City Students' Association", detail: "Outstanding work as Faculty Student Association President (AY 2024–2025 and AY 2025–2026), Executive Committee member, and Spring Volunteer Campaign 2025." },
    { title: "35th National Olympiad in Mechanics", detail: "Competed in Mechanics of Materials (Vietnam Association for Mechanics, April 2025)." },
    { title: "Corporate & Merit Scholarships", detail: "GELEX Talent Scholarship (GELEX Group, Feb 2026); PTSC 'Niềm Tin' Engineering Scholarship (PetroVietnam Technical Services Corp., 2024–2025 round 2); Vietnamese Goodwill Scholarship Program (VGSP); HCMUTE Alumni Scholarship; 5x Consecutive Academic Encouragement Scholarships." },
    { title: "Student Research", detail: "HCMUTE Student Research Grant, completed Dec 2024 (Cert. No. 238_A/GCN-KHCN); Encouragement Prize, online quiz contest on border, sea and island traditions (HCMUTE Students' Association, 2024)." },
    { title: "Professional Certifications", detail: "Certified SOLIDWORKS Professional (CSWP – ID: C-2BNMZPU9WL, 10 Sept 2026); AutoCAD 2D Fundamentals, 36 hours (HCMUTE, 11 Nov 2024, No. 38/2024/GCN-ĐHSPKT-ĐTNH)." },
    { title: "Language & Training Credentials", detail: "ETS TOEIC Listening & Reading 510 (L 310 / R 200; 16 May 2025, valid to 16 May 2027), preparing for IELTS 6.5–7.0 by June 2027; Online Intensive English Course (Mindanao State University, Philippines, 23 Jun – 25 Jul 2025); CPSC International Webinar on AI-Ready TVET (28 Oct 2026); Youth Union–Association Cadre Training Program 2025." }
  ],

  // === LEADERSHIP (cột phải) ===
  leadership: [
    { title: "Student Association Leadership", detail: "President of Faculty Student Association (Liên chi hội trưởng Khoa Cơ khí Chế tạo máy, 04/2025 – 10/2026) & Vice President (until 03/2025); Executive Committee Member of HCMUTE Student Association; Deputy Secretary of Faculty Youth Union — Multiple Certificates of Merit from Ho Chi Minh City Students' Association and HCMUTE Youth Union." },
    { title: "International Conference & National Event Organizing Support", detail: "The 28th International Conference on Mechatronics Technology (ICMT 2025, 12–13 Nov 2025, certificate signed by the General Co-Chair); 7th National Student Entrepreneurship Day (May 2025, commended by the Rector); UN Day of Vesak 2025 Volunteer." },
    { title: "Community Service Leadership", detail: "Campaign Commander (Spring Volunteer 2025 – Binh Phuoc) and outstanding volunteer (Spring Volunteer 2026); Deputy Commander (Green Summer Campaigns 2024 in Phu Yen, 2025 in Dak Lak, 2026) — commended by Provincial Youth Unions and local authorities." },
    { title: "Health & Civic Service", detail: "Certified First Aid Responder (Thu Duc Regional General Hospital, 2024 & 2025); 3x Voluntary Blood Donor (350 ml)." }
  ]
};
