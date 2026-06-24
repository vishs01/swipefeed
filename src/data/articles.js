const articles = [
  // ── AI & MACHINE LEARNING ──
  {
    id: 1,
    headline: "GPT-5 Passes the Turing Test in Double-Blind Study",
    source: "MIT Technology Review",
    category: "AI & Machine Learning",
    timestamp: "2h ago",
    readTimeMinutes: 3,
    image: "/hero_ai.png",
    relevanceGoals: ["career", "general", "current"],
    trending: true,
    discoverReason: "Trending globally",
    summary: [
      "Researchers conducted a 1,500-participant study where the newest LLM model fooled 54% of judges into thinking it was human, surpassing the Turing threshold.",
      "The model excels at sustained context, subtle humor, and emotional nuance, which were historical failure points for conversational AI.",
      "Critics argue the test methodology is outdated and doesn't measure true understanding, reigniting debates about consciousness."
    ]
  },
  {
    id: 2,
    headline: "Anthropic Publishes Full Interpretability Map of Claude's Reasoning",
    source: "Nature Machine Intelligence",
    category: "AI & Machine Learning",
    timestamp: "18h ago",
    readTimeMinutes: 4,
    image: "/hero_ai.png",
    relevanceGoals: ["skills", "career", "general"],
    trending: false,
    discoverReason: "Broaden your perspective",
    summary: [
      "Anthropic mapped reasoning circuits at the neuron level, showing how LLMs form logic sequences during mathematical proofs and ethical judgments.",
      "The discovery makes neural pathways inspectable, opening a path toward provably safe AI models for regulated industries.",
      "This represents the first successful effort to unpack the black box of million-parameter neural systems."
    ]
  },
  {
    id: 3,
    headline: "NVIDIA Unveils Blackwell Ultra B300 Chips for Generative AI Hubs",
    source: "AnandTech",
    category: "AI & Machine Learning",
    timestamp: "1d ago",
    readTimeMinutes: 2,
    image: "/hero_ai.png",
    relevanceGoals: ["career", "financial", "current"],
    trending: true,
    discoverReason: "Trending globally",
    summary: [
      "NVIDIA announced the B300 series featuring 2.5x higher FP4 Tensor Core performance than standard Blackwell architectures.",
      "The hardware integrates direct optical connectivity for massive scale-out clusters, cutting inter-node communication latency in half.",
      "Cloud providers have already booked the entire first-year production capacity, solidifying NVIDIA's market dominance."
    ]
  },
  {
    id: 4,
    headline: "AI-Driven Protein Synthesis Designs Custom Enzymes for Plastic Waste",
    source: "Wired Science",
    category: "AI & Machine Learning",
    timestamp: "2d ago",
    readTimeMinutes: 4,
    image: "/hero_ai.png",
    relevanceGoals: ["skills", "general"],
    trending: false,
    discoverReason: "Outside your bubble",
    summary: [
      "A deep learning model synthesized novel enzymes capable of breaking down polyethylene terephthalate (PET) plastic in under 24 hours.",
      "Unlike natural enzymes, these custom molecules are engineered to function stably at high temperatures in industrial recycling bins.",
      "The project demonstrates how generative chemistry can accelerate environmental cleanup efforts without centuries of trial and error."
    ]
  },
  {
    id: 5,
    headline: "Open-Source Reasoning Model Beats Commercial APIs on Logic Benchmarks",
    source: "Hacker News",
    category: "AI & Machine Learning",
    timestamp: "3d ago",
    readTimeMinutes: 3,
    image: "/hero_ai.png",
    relevanceGoals: ["skills", "career"],
    trending: false,
    discoverReason: "Most saved by readers",
    summary: [
      "A community-developed model utilizing reinforcement learning and active search outperforms GPT-4o on MATH and HumanEval tasks.",
      "The entire model weights and training logs were published under an open license, enabling local runs on high-end consumer GPUs.",
      "Experts believe this marks the tipping point where open weights catch up to proprietary models in core reasoning capability."
    ]
  },

  // ── FINANCE & MARKETS ──
  {
    id: 6,
    headline: "Federal Reserve Signals Rate Cuts as Inflation Tumbles to 2%",
    source: "Bloomberg",
    category: "Finance & Markets",
    timestamp: "3h ago",
    readTimeMinutes: 2,
    image: "/hero_finance.png",
    relevanceGoals: ["financial", "current"],
    trending: true,
    discoverReason: "Trending globally",
    summary: [
      "The Fed chairman indicated a pivot toward rate cuts, citing CPI alignment with target levels and a stabilizing job market.",
      "Global indices surged immediately, with bond yields dropping to their lowest points in eighteen months.",
      "Analysts predict consecutive 25-basis-point cuts over the next three monetary policy meetings, easing credit conditions."
    ]
  },
  {
    id: 7,
    headline: "Tokenization of US Treasury Bonds Hits $10B on Public Blockchains",
    source: "Financial Times",
    category: "Finance & Markets",
    timestamp: "20h ago",
    readTimeMinutes: 3,
    image: "/hero_finance.png",
    relevanceGoals: ["financial", "skills", "career"],
    trending: false,
    discoverReason: "Broaden your perspective",
    summary: [
      "Institutions are moving short-term debt securities onto public chains, offering high liquidity and instant atomic settlements.",
      "BlackRock's BUIDL fund leads the expansion, showing traditional finance's increasing trust in decentralized ledgers.",
      "Regulatory bodies are fast-tracking frameworks to govern yield-bearing digital assets and protect retail buyers."
    ]
  },
  {
    id: 8,
    headline: "AI Quant Funds Outperform Traditional Wall Street Firms by 15%",
    source: "The Wall Street Journal",
    category: "Finance & Markets",
    timestamp: "1d ago",
    readTimeMinutes: 4,
    image: "/hero_finance.png",
    relevanceGoals: ["career", "financial"],
    trending: false,
    discoverReason: "Most saved by readers",
    summary: [
      "Hedge funds employing multimodal models to read SEC filings, satellite imagery, and news feeds in real-time recorded historic gains.",
      "Traditional human analyst teams are struggling to keep up with the volume of trades executed within milliseconds.",
      "Industry experts warn that systemic algorithmic trading could create flash crashes if models share identical risk aversion algorithms."
    ]
  },
  {
    id: 9,
    headline: "Global Trade Corridors Shift as Manufacturing Pivots from East Asia",
    source: "The Economist",
    category: "Finance & Markets",
    timestamp: "1d ago",
    readTimeMinutes: 3,
    image: "/hero_finance.png",
    relevanceGoals: ["financial", "general", "current"],
    trending: true,
    discoverReason: "Trending globally",
    summary: [
      "Multinational firms are redirecting supply chains to Mexico, India, and Vietnam, reducing logistics concentration risk.",
      "Congestion at major ports has decreased, but new overland cargo routes are facing capacity and regulatory bottlenecks.",
      "The change represents a structural shift from 'just-in-time' inventory management to resilient 'just-in-case' storage models."
    ]
  },
  {
    id: 10,
    headline: "Tech Valuation Multiples Contract as AI Revenue Demands Intensify",
    source: "TechCrunch",
    category: "Finance & Markets",
    timestamp: "2d ago",
    readTimeMinutes: 2,
    image: "/hero_finance.png",
    relevanceGoals: ["financial", "current"],
    trending: false,
    discoverReason: "Outside your bubble",
    summary: [
      "Venture capital firms are demanding path-to-profitability plans rather than valuing startups purely on user and computing metrics.",
      "Enterprise SaaS companies are experiencing sales cycles slowing down as buyers audit the true utility of AI features.",
      "Market cap leaders are investing heavily in customized chip design to lower the ongoing operating expenses of model servers."
    ]
  },

  // ── GEOPOLITICS & WORLD AFFAIRS ──
  {
    id: 11,
    headline: "EU and Mercosur Sign Historic Trade Agreement after 20 Years",
    source: "Reuters",
    category: "Geopolitics & World Affairs",
    timestamp: "5h ago",
    readTimeMinutes: 3,
    image: "/hero_geopolitics.png",
    relevanceGoals: ["general", "current"],
    trending: false,
    discoverReason: "Broaden your perspective",
    summary: [
      "The accord establishes one of the world's largest free-trade zones, cutting import tariffs on industrial goods and agricultural crops.",
      "Environmental clauses were tightened to protect the Amazon rainforest, addressing European consumer concerns.",
      "Ratification across individual member parliaments is expected to face domestic lobbies but is highly likely to succeed."
    ]
  },
  {
    id: 12,
    headline: "Trans-Mediterranean Supergrid Commences Construction in Morocco",
    source: "Al Jazeera",
    category: "Geopolitics & World Affairs",
    timestamp: "12h ago",
    readTimeMinutes: 3,
    image: "/hero_geopolitics.png",
    relevanceGoals: ["general", "current", "financial"],
    trending: true,
    discoverReason: "Trending globally",
    summary: [
      "Work began on a 3.8GW high-voltage undersea cable linking Moroccan solar and wind farms directly to the European electricity network.",
      "The project will supply clean power to over 7 million households, reducing reliance on fossil imports.",
      "Geopoliticians note that this changes the balance of energy diplomacy, turning North Africa into a critical green utility hub."
    ]
  },
  {
    id: 13,
    headline: "Semiconductor Alliances: West Pledges $200B to Onshore Foundries",
    source: "Foreign Policy",
    category: "Geopolitics & World Affairs",
    timestamp: "1d ago",
    readTimeMinutes: 4,
    image: "/hero_geopolitics.png",
    relevanceGoals: ["career", "general", "current"],
    trending: true,
    discoverReason: "Trending globally",
    summary: [
      "US and EU agencies announced joint funding structures to build sub-2nm fabrication facilities, diversifying away from East Asian reliance.",
      "Special export controls are being coordinated to limit access to advanced EUV photolithography systems.",
      "Industry groups warn that duplicating chip manufacturing sites will increase consumer hardware costs globally."
    ]
  },
  {
    id: 14,
    headline: "Arctic Shipping Corridors Open Early, Prompting Maritime Security Audits",
    source: "The Barents Observer",
    category: "Geopolitics & World Affairs",
    timestamp: "2d ago",
    readTimeMinutes: 2,
    image: "/hero_geopolitics.png",
    relevanceGoals: ["general", "current"],
    trending: false,
    discoverReason: "Outside your bubble",
    summary: [
      "Ice-free passages along the Northern Sea Route allowed cargo transit without icebreaker escorts weeks ahead of average historical dates.",
      "Polar countries are shifting naval patrols northwards to assert sovereignty over emerging shipping lanes.",
      "Marine insurers are updating safety requirements to account for high-altitude navigation anomalies and lack of deepwater rescue ports."
    ]
  },
  {
    id: 15,
    headline: "UN Accord Reached on Commercial Lunar Mining and Resource Rights",
    source: "BBC News",
    category: "Geopolitics & World Affairs",
    timestamp: "2d ago",
    readTimeMinutes: 3,
    image: "/hero_geopolitics.png",
    relevanceGoals: ["general", "current"],
    trending: true,
    discoverReason: "Trending globally",
    summary: [
      "Over 40 countries signed a legal framework clarifying property claims on space-derived water ice and rare earth elements.",
      "Private companies are allowed to harvest resources, but must pay a percentage into a global scientific development fund.",
      "The agreement avoids military claims, but tensions remain over the definition of safety zones surrounding mining outposts."
    ]
  },

  // ── SCIENCE & SPACE ──
  {
    id: 16,
    headline: "James Webb Telescope Detects Strong Biosignatures on Exoplanet K2-18b",
    source: "NASA Portal",
    category: "Science & Space",
    timestamp: "4h ago",
    readTimeMinutes: 3,
    image: "/hero_science.png",
    relevanceGoals: ["general", "current"],
    trending: true,
    discoverReason: "Trending globally",
    summary: [
      "Atmospheric analysis of K2-18b revealed carbon dioxide, methane, and traces of dimethyl sulfide—a molecule produced only by life on Earth.",
      "The exoplanet orbits in the habitable zone of its host star, suggesting a deep liquid water ocean beneath a hydrogen envelope.",
      "Astronomers are scheduling longer exposure runs to confirm the findings and check for other organic markers."
    ]
  },
  {
    id: 17,
    headline: "Tokamak Fusion Reactor Sustains 100M°C Plasma for 15 Minutes",
    source: "Scientific American",
    category: "Science & Space",
    timestamp: "15h ago",
    readTimeMinutes: 4,
    image: "/hero_science.png",
    relevanceGoals: ["general", "skills"],
    trending: true,
    discoverReason: "Trending globally",
    summary: [
      "A prototype reactor used superconducting magnets to hold hot fusion fuel far longer than previous runs of under a minute.",
      "The breakthrough solves key heat dissipation problems that typically damage reactor chamber walls.",
      "Commercialization timelines are shifting closer, with engineers aiming for net-electricity pilot plants by the late 2030s."
    ]
  },
  {
    id: 18,
    headline: "NASA Approves Drone Swarm for Autonomous Mars Canyon Surveys",
    source: "SpaceFlight Now",
    category: "Science & Space",
    timestamp: "1d ago",
    readTimeMinutes: 3,
    image: "/hero_science.png",
    relevanceGoals: ["general"],
    trending: false,
    discoverReason: "Outside your bubble",
    summary: [
      "Following Ingenuity's success, a flock of six autonomous drones will map Valles Marineris, where rovers cannot travel.",
      "The aircraft use localized radar mapping to fly through deep chasms without GPS or active ground-control telemetry.",
      "Scientific targets include looking for water-ice layers and biological remnants preserved inside shadowed cave mouths."
    ]
  },
  {
    id: 19,
    headline: "Solid-State Battery Reaches 95% Capacity Retention after 1,000 Cycles",
    source: "Nature Energy",
    category: "Science & Space",
    timestamp: "1d ago",
    readTimeMinutes: 3,
    image: "/hero_science.png",
    relevanceGoals: ["skills", "general", "financial"],
    trending: true,
    discoverReason: "Most saved by readers",
    summary: [
      "Researchers designed a solid electrolyte that stops dendrite growth, which causes short circuits in lithium batteries.",
      "The cell design yields electric vehicle packs capable of traveling 1,000 miles per charge while charging in under ten minutes.",
      "Automotive suppliers are constructing manufacturing test lines to prepare the chemistry for passenger cars."
    ]
  },
  {
    id: 20,
    headline: "FDA Approves CRISPR Treatment to Cure Inherited Blindness",
    source: "The New England Journal of Medicine",
    category: "Science & Space",
    timestamp: "2d ago",
    readTimeMinutes: 4,
    image: "/hero_science.png",
    relevanceGoals: ["general", "current"],
    trending: true,
    discoverReason: "Trending globally",
    summary: [
      "The agency cleared a gene-editing therapy that repairs mutations inside photoreceptor cells of LCA patients.",
      "Clinical trials showed significant vision restoration in 85% of subjects, with no major off-target genetic mutations observed.",
      "The approval is a landmark for in-vivo gene edits, where the correction is injected directly into the patient's eye."
    ]
  },

  // ── CYBER SECURITY & PRIVACY ──
  {
    id: 21,
    headline: "Critical Vulnerability in SSH Protocol Allows Silent Session Hijacking",
    source: "Bleeping Computer",
    category: "Cyber Security & Privacy",
    timestamp: "6h ago",
    readTimeMinutes: 3,
    image: "/hero_cyber.png",
    relevanceGoals: ["skills", "career", "current"],
    trending: true,
    discoverReason: "Trending globally",
    summary: [
      "A flaw in the SSH packet protocol allows middle-man attackers to inject terminal commands into active connections.",
      "The vulnerability impacts OpenSSH versions 8.0 through 9.6, exposing millions of servers to remote access threats.",
      "Administrators are updating configurations to enforce key rotation and disable legacy compression schemes."
    ]
  },
  {
    id: 22,
    headline: "Apple Launches Post-Quantum Encryption for iMessage Protocol",
    source: "Wired Security",
    category: "Cyber Security & Privacy",
    timestamp: "1d ago",
    readTimeMinutes: 2,
    image: "/hero_cyber.png",
    relevanceGoals: ["skills", "current"],
    trending: false,
    discoverReason: "Broaden your perspective",
    summary: [
      "Apple updated iMessage to support PQ3, a custom cryptographic protocol designed to resist decryption by future quantum supercomputers.",
      "The scheme combines classical ECDH key exchanges with new post-quantum algorithms to protect against retrospective decryption.",
      "Security firms predict all major messaging applications will transition to post-quantum standards by the end of next year."
    ]
  },
  {
    id: 23,
    headline: "Ransomware Encrypts City Grid, Highlighting Infrastructure Vulnerability",
    source: "Krebs on Security",
    category: "Cyber Security & Privacy",
    timestamp: "1d ago",
    readTimeMinutes: 3,
    image: "/hero_cyber.png",
    relevanceGoals: ["general", "current"],
    trending: true,
    discoverReason: "Trending globally",
    summary: [
      "A coordinated cyberattack disabled utilities and billing systems in a major metropolitan center, demanding a $15M payout.",
      "Emergency services were rerouted using backup radio channels, but drinking water systems remained safe from contamination.",
      "Federal agencies are advocating for air-gapped backups and strict hardware authentication across public utilities."
    ]
  },
  {
    id: 24,
    headline: "Privacy-First Browser Plugin Neutralizes Advanced Canvas Fingerprinting",
    source: "Ars Technica",
    category: "Cyber Security & Privacy",
    timestamp: "2d ago",
    readTimeMinutes: 2,
    image: "/hero_cyber.png",
    relevanceGoals: ["skills", "general"],
    trending: false,
    discoverReason: "Outside your bubble",
    summary: [
      "Developers released an open-source tool that injects unique canvas noise dynamically, breaking tracker profiling attempts.",
      "Canvas fingerprinting bypasses standard cookie blockers by reading how browsers render web fonts and graphics.",
      "Privacy advocates are pushing the World Wide Web Consortium (W3C) to restrict hardware reading APIs to enhance safety."
    ]
  },
  {
    id: 25,
    headline: "FTC Bans Commercial Use of AI Deepfake Voice Cloning without Consent",
    source: "The Verge",
    category: "Cyber Security & Privacy",
    timestamp: "2d ago",
    readTimeMinutes: 3,
    image: "/hero_cyber.png",
    relevanceGoals: ["general", "current"],
    trending: false,
    discoverReason: "Most saved by readers",
    summary: [
      "The FTC passed a ban on synthetic voice reproduction of private citizens for advertising or call-center automation.",
      "Violating companies face fines up to $50,000 per call, targeting predatory phone scams targeting senior citizens.",
      "AI firms are releasing watermarking standards to let systems verify if audio streams were synthetically generated."
    ]
  },

  // ── ENGINEERING & DEV TOOLS ──
  {
    id: 26,
    headline: "Rust Integrated as First-Class Kernel Language in Linux 6.15",
    source: "The Register",
    category: "Engineering & Dev Tools",
    timestamp: "8h ago",
    readTimeMinutes: 4,
    image: "/hero_devtools.png",
    relevanceGoals: ["skills", "career"],
    trending: true,
    discoverReason: "Trending globally",
    summary: [
      "Linus Torvalds merged patches making Rust fully supported for kernel driver development alongside traditional C code.",
      "Initial Rust-based drivers for SSD controllers show zero memory safety crashes in early synthetic stress tests.",
      "The integration is expected to draw a new wave of systems engineers, although legacy C subsystems will remain core."
    ]
  },
  {
    id: 27,
    headline: "Bun 2.0 Launches with Integrated SQLite and Package Lock Registry",
    source: "Hacker News",
    category: "Engineering & Dev Tools",
    timestamp: "1d ago",
    readTimeMinutes: 3,
    image: "/hero_devtools.png",
    relevanceGoals: ["skills", "career"],
    trending: false,
    discoverReason: "Most saved by readers",
    summary: [
      "The JS runtime added native database bindings, removing external database dependencies for basic backend setups.",
      "A local dependency registry acts as a fast cache, cutting node_modules install speeds by 80% on large projects.",
      "Built-in HTTP/3 support and WebSocket clustering position Bun as a performant candidate for microservice hosting."
    ]
  },
  {
    id: 28,
    headline: "WebAssembly GC Phase 4 Achieves Multi-Browser Support",
    source: "InfoQ",
    category: "Engineering & Dev Tools",
    timestamp: "1d ago",
    readTimeMinutes: 3,
    image: "/hero_devtools.png",
    relevanceGoals: ["skills", "career"],
    trending: false,
    discoverReason: "Broaden your perspective",
    summary: [
      "Browser vendors shipped WebAssembly Garbage Collection natively, letting managed languages compile to web bytecode.",
      "Languages like Kotlin, C#, and Java can now run in client browsers with fast loads and memory management.",
      "This reduces dependency on heavy JS frameworks, opening up new structural patterns for browser application designs."
    ]
  },
  {
    id: 29,
    headline: "VS Code Adds Built-in AI Pair Programming to Core Editor",
    source: "GitHub Blog",
    category: "Engineering & Dev Tools",
    timestamp: "2d ago",
    readTimeMinutes: 2,
    image: "/hero_devtools.png",
    relevanceGoals: ["career", "current"],
    trending: true,
    discoverReason: "Trending globally",
    summary: [
      "Microsoft is embedding AI completions directly in VS Code, removing the need for external assistant plugins.",
      "The native implementation supports offline contextual code completions using lightweight local models.",
      "The editor's free tier covers 2,000 monthly prompts, which could shift developer expectations for integrated editors."
    ]
  },
  {
    id: 30,
    headline: "Colima 0.8 Container Tool Achieves 50% Speed Increase on macOS",
    source: "Changelog",
    category: "Engineering & Dev Tools",
    timestamp: "2d ago",
    readTimeMinutes: 2,
    image: "/hero_devtools.png",
    relevanceGoals: ["skills"],
    trending: false,
    discoverReason: "Outside your bubble",
    summary: [
      "An update to the open Docker Desktop alternative utilizes native macOS virtualization features to accelerate file sharing.",
      "Tests show container boot times dropped to 1.5 seconds, while heavy database file writes perform 2x faster.",
      "The tool's lightweight memory profile offers resource relief for developers working on older laptops."
    ]
  },

  // ── HEALTH & BIOTECH ──
  {
    id: 31,
    headline: "Bio-Printed Kidney Shows Long-Term Success in Preclinical Trial",
    source: "Biotech Today",
    category: "Health & Biotech",
    timestamp: "10h ago",
    readTimeMinutes: 4,
    image: "/hero_health.png",
    relevanceGoals: ["career", "general"],
    trending: true,
    discoverReason: "Trending globally",
    summary: [
      "Scientists successfully transplanted printed kidneys constructed from recipient stem cells into swine models.",
      "The organs filtered blood, produced urine, and integrated with host blood vessels with zero signs of rejection.",
      "Researchers are preparing clinical protocols to apply for early-stage human trials within the next two years."
    ]
  },
  {
    id: 32,
    headline: "GLP-1 Weight Loss Drugs Reduce Heart Disease Risks by 20%",
    source: "JAMA Network",
    category: "Health & Biotech",
    timestamp: "1d ago",
    readTimeMinutes: 3,
    image: "/hero_health.png",
    relevanceGoals: ["general", "current"],
    trending: true,
    discoverReason: "Trending globally",
    summary: [
      "A large-scale clinical trial showed that semaglutide significantly lowers heart attacks and strokes in high-risk patients.",
      "The cardiovascular benefits occurred regardless of the amount of physical body fat lost during the treatment.",
      "Insurers are under pressure to cover these medications for preventative cardiovascular healthcare programs."
    ]
  },
  {
    id: 33,
    headline: "Epigenetic Therapy Reverses Age Markers in Early Trial",
    source: "The Lancet",
    category: "Health & Biotech",
    timestamp: "1d ago",
    readTimeMinutes: 3,
    image: "/hero_health.png",
    relevanceGoals: ["general", "financial"],
    trending: false,
    discoverReason: "Broaden your perspective",
    summary: [
      "A combination of cellular reprogramming factors reset methylation patterns in a cohort of 50 human participants.",
      "Physiological age tests showed a three-year reduction in biological markers over a six-month treatment cycle.",
      "Researchers emphasize that long-term safety studies are mandatory to verify if the changes impact life expectancy."
    ]
  },
  {
    id: 34,
    headline: "Universal mRNA Influenza Vaccine Enters Phase 2 Testing",
    source: "NIH Press Release",
    category: "Health & Biotech",
    timestamp: "2d ago",
    readTimeMinutes: 3,
    image: "/hero_health.png",
    relevanceGoals: ["general", "current"],
    trending: false,
    discoverReason: "Outside your bubble",
    summary: [
      "A vaccine targeting twenty distinct influenza virus subtypes began trials to establish broad protection.",
      "The vaccine uses conserved stem regions of hemagglutinin proteins, which do not mutate as quickly as surface heads.",
      "If successful, the vaccine could replace annual flu shots with a single dose protective for several seasons."
    ]
  },
  {
    id: 35,
    headline: "Paralyzed Patient Achieves 90 WPM Typing via Brain-Computer Interface",
    source: "Neuron Journal",
    category: "Health & Biotech",
    timestamp: "2d ago",
    readTimeMinutes: 4,
    image: "/hero_health.png",
    relevanceGoals: ["skills", "general"],
    trending: true,
    discoverReason: "Most saved by readers",
    summary: [
      "A high-resolution motor cortex implant decoded imagined handwriting gestures into digital text characters.",
      "The typing speed is double the previous record, approaching the typical speeds of human smartphone keyboards.",
      "The system runs locally on a small consumer processor, reducing the hardware footprint for mobile use."
    ]
  },

  // ── ENERGY & CLIMATE ──
  {
    id: 36,
    headline: "Perovskite Solar Cells Exceed 30% Light Efficiency Milestone",
    source: "Renewable Energy World",
    category: "Energy & Climate",
    timestamp: "11h ago",
    readTimeMinutes: 3,
    image: "/hero_energy.png",
    relevanceGoals: ["skills", "general", "financial"],
    trending: true,
    discoverReason: "Trending globally",
    summary: [
      "Tandem silicon-perovskite panels surpassed the theoretical 29% physical limit of standard silicon solar technology.",
      "New chemical additives prevent the perovskite crystals from degrading under intense humidity and solar heat.",
      "Commercial panel manufacturers are retooling factories to introduce tandem products to residential buyers."
    ]
  },
  {
    id: 37,
    headline: "Deep Geothermal Startup Drills 5 Miles to Tap Infinite Super-Hot Rock Heat",
    source: "MIT Technology Review",
    category: "Energy & Climate",
    timestamp: "1d ago",
    readTimeMinutes: 4,
    image: "/hero_energy.png",
    relevanceGoals: ["skills", "general"],
    trending: false,
    discoverReason: "Broaden your perspective",
    summary: [
      "An energy firm used millimetric microwave drills to penetrate deep granite, reaching temperatures above 500°C.",
      "Water pumped into these deep holes returns as high-pressure steam, capable of driving standard power turbines.",
      "This technology enables geothermal power plants to be built anywhere on Earth, not just near natural geysers."
    ]
  },
  {
    id: 38,
    headline: "Sodium-Ion Energy Storage Gigafactories Open in Sweden and China",
    source: "CleanTechnica",
    category: "Energy & Climate",
    timestamp: "1d ago",
    readTimeMinutes: 3,
    image: "/hero_energy.png",
    relevanceGoals: ["financial", "skills"],
    trending: true,
    discoverReason: "Trending globally",
    summary: [
      "Industrial sites began producing grid-scale batteries that replace expensive lithium and cobalt with abundant sodium.",
      "While energy density is lower, the sodium chemistry is safer, operates in deep cold, and costs 40% less.",
      "The plants will supply batteries for solar utility grids, stabilizing power delivery during nighttime hours."
    ]
  },
  {
    id: 39,
    headline: "Iceland Direct Air Capture Facility Begins Filtering 50K Tons of CO2 Yearly",
    source: "Climate News Network",
    category: "Energy & Climate",
    timestamp: "2d ago",
    readTimeMinutes: 3,
    image: "/hero_energy.png",
    relevanceGoals: ["general", "current"],
    trending: false,
    discoverReason: "Outside your bubble",
    summary: [
      "The world's largest DAC plant went live, using geothermal power to run fans that pull carbon dioxide directly from the atmosphere.",
      "The captured carbon gas is dissolved in water and pumped deep underground, turning into solid stone within two years.",
      "The facility sells carbon credits to corporate buyers seeking to offset hard-to-abate transport emissions."
    ]
  },
  {
    id: 40,
    headline: "20MW Offshore Wind Turbines Enter Grid Service in the North Sea",
    source: "Power Engineering",
    category: "Energy & Climate",
    timestamp: "2d ago",
    readTimeMinutes: 2,
    image: "/hero_energy.png",
    relevanceGoals: ["general", "financial"],
    trending: false,
    discoverReason: "Most saved by readers",
    summary: [
      "The largest operational turbine, with a 260-meter rotor diameter, commenced power delivery in open ocean waters.",
      "A single rotation of the massive blades produces enough electricity to run a standard home for two days.",
      "The installation demonstrates how offshore wind projects can scale to meet rising energy demands of coastal cities."
    ]
  }
];

export default articles;
