window.COURSE_DATA = window.COURSE_DATA || {};
window.COURSE_DATA["cloud-computing"] = {
  id: "cloud-computing",
  code: "CC",
  name: "Cloud Computing",
  examDate: "2026-12-27",
  accent: "#0284C7",
  examFormat: "75 MCQs · Bubble Sheet · Open Slides",
  hasProofs: false,
  overview:
    "Comprehensive Level 3 Term 1 Cloud Computing syllabus spanning networking fundamentals, cloud evolution, data centers, core cloud characteristics, technological advances (hardware, virtualization, serverless, edge, IBN), AI & IoT integration, service models (IaaS, PaaS, SaaS, DBaaS), major and open-source cloud providers, scaling and SLA/cost math, redundancy/packet/IoT binary calculations, virtualization and cloud subnetting, containerization (Docker, Kubernetes, Podman), modular microservices and user authentication, and cloud data security, compliance, vulnerabilities, and quantitative risk mitigation.",
  sources: [
    "CC - Lecture 1.pdf",
    "CC - Lecture 2.pdf",
    "CC - Lecture 3.pdf",
    "CC - Lecture 4.pdf",
    "CC - Lecture 5.pdf",
    "CC - Lecture 6.pdf",
    "CC - Lecture 7.pdf",
    "CC - Lecture 8.pdf",
    "CC - Lecture 9.pdf",
    "CC - Lecture 10.pdf",
    "sheet1answers_cloud.pdf",
    "Cloud Computing Sheet 2 with answers.pdf"
  ],
  lectures: [
    {
      id: "lec-1",
      number: 1,
      title: "Networking Fundamentals, Cloud Evolution & Data Centers",
      source: "CC - Lecture 1.pdf",
      weight: "Core",
      summary:
        "Road-network analogy, binary data units (bit to TB), packetization and metadata, evolution (Early servers -> Server farms -> Cloud), customer-support cloud technologies, 5 core cloud components, and data center makeup and global distribution."
    },
    {
      id: "lec-2",
      number: 2,
      title: "Cloud Characteristics, Benefits & Technology Advancements",
      source: "CC - Lecture 2.pdf",
      weight: "Core",
      summary:
        "Four core characteristics (Distributed Computing, Scalability, Availability, Resilience), user and business benefits, how cloud delivers benefits (SSO, workloads, microservices), and advances in computer hardware, virtualization (containers, serverless, nested VMs), and networking (IPv6, Edge, IBN)."
    },
    {
      id: "lec-3",
      number: 3,
      title: "AI, IoT, Cloud Service Models & Software Types",
      source: "CC - Lecture 3.pdf",
      weight: "Core",
      summary:
        "Turing Test and AI applications, 4 ways cloud enables AI, IoT components and MIT slot-based intersections, cloud service models (SaaS, IaaS, PaaS, DBaaS) with analogies and lab migration stages, plus Proprietary vs. Open-Source software."
    },
    {
      id: "lec-4",
      number: 4,
      title: "Major Cloud Service Providers & Open-Source Cloud",
      source: "CC - Lecture 4.pdf",
      weight: "Medium",
      summary:
        "Internet vs. Cloud analogy, shared features of major providers, strengths and flagship services of IBM Cloud (Watson, OpenShift, Code Engine, Qiskit), Microsoft Azure (enterprise, PlayFab), AWS (S3, CloudFront, EMR, Kinesis, QuickSight, SageMaker), and open-source clouds (LAMP stack, Nextcloud, OpenStack, OpenShift, Eucalyptus)."
    },
    {
      id: "lec-5",
      number: 5,
      title: "Service Model Scenarios, IaaS Scaling, Cloud Costs & SLA Math",
      source: "CC - Lecture 5.pdf",
      weight: "High",
      summary:
        "Vertical (Scaling Up) vs. Horizontal (Scaling Out) scaling, cloud instances, Demand-Based Scaling (ABC Media) vs. Scheduled Scaling (University Library), and 7 worked calculations on monthly cost, on-prem comparison, SLA downtime, actual availability, SLA credits, auto-scaling savings, and server utilization."
    },
    {
      id: "lec-6",
      number: 6,
      title: "Redundancy Probability, Packetization & IoT Data Math",
      source: "CC - Lecture 6.pdf",
      weight: "High",
      summary:
        "Core quantitative cloud calculations: independent redundant server availability probability, binary-unit packet count with ceiling rounding, and multi-sensor 30-day IoT data generation in binary GB."
    },
    {
      id: "lec-7",
      number: 7,
      title: "Virtualization: VMs, Virtual Storage, Virtual Networks & Subnetting",
      source: "CC - Lecture 7.pdf",
      weight: "High",
      summary:
        "Three pillars of virtualization (VMs, Virtual Storage, Virtual Networks), 4 cloud storage deployment models (Public, Private, Hybrid, Multi-Cloud), 4-layer virtual network architecture, and 5 worked numerical problems (VM capacity bottlenecks, public/hybrid storage costs, server consolidation, and /24 to /26 subnetting)."
    },
    {
      id: "lec-8",
      number: 8,
      title: "Containerization, VMs vs. Containers & Container Tools",
      source: "CC - Lecture 8.pdf",
      weight: "High",
      summary:
        "Lunchbox analogy, lightweight OS-sharing containerization, detailed VM vs. Container comparison and selection scenarios, container tooling (Docker Client/Daemon/Swarm, Kubernetes Clusters & Pods, daemonless/rootless Podman), and VM vs. Container RAM consumption calculation."
    },
    {
      id: "lec-9",
      number: 9,
      title: "Modular Software, Microservices, APIs & User Authentication",
      source: "CC - Lecture 9.pdf",
      weight: "High",
      summary:
        "Monolithic apps -> shared libraries -> microservices communicating via APIs (Simply Home case study), 5-step container deployment pipeline, quantitative savings (library code reuse, Black Friday independent scaling, parallel dev), and cloud user security (Front Door Identity, strong passwords, biometrics, 2FA/MFA, brute-force timing)."
    },
    {
      id: "lec-10",
      number: 10,
      title: "Cloud Data Security, Regulations, Vulnerabilities & Mitigation",
      source: "CC - Lecture 10.pdf",
      weight: "Core",
      summary:
        "Encryption at Rest vs. in Transit, Heuristics, security tools and DoS impact math, CIA triad, HIPAA & PCI DSS compliance with 5 best practices, 5 cloud vulnerabilities and annual risk loss (ALE) math, and 4 mitigation strategies (Shared Responsibility, Defense in Depth cascaded blocking, Least Privilege, Patching)."
    }
  ],
  roadmap: [
    // ==================== EASY (6 ITEMS) ====================
    {
      id: "cc-r1",
      difficulty: "easy",
      lectureId: "lec-1",
      type: "theory",
      title: "Networking Fundamentals, Binary Units & Data Packets",
      frequency: "Sheet 1 (Q2, Q3, Q14, Q15, T/F 1,2,4,5,6,8,13) & Lec 1",
      keyPoints: [
        "All computer data is represented in binary (0s and 1s). Large files cannot always be sent all at once because they cause network congestion (long train crossing a weight-limited bridge analogy).",
        "Source network adapter divides a large file into small chunks called packets; packets travel independently via routers/hubs and may arrive out of order.",
        "Destination network adapter uses metadata (information about the data) in each packet to reassemble the original file in the correct order.",
        "Binary units increase by factors of $2^{10} = 1{,}024$: 1 Byte = 8 bits, 1 KB = $2^{10}$ B, 1 MB = $2^{20}$ B (1,048,576 B), 1 GB = $2^{30}$ B (1,073,741,824 B), 1 TB = $2^{40}$ B (1,099,511,627,776 B)."
      ],
      comparisonTable: {
        headers: ["Road Network Analogy", "Computer Network Component", "Core Role"],
        rows: [
          ["Vehicles", "Data", "Information traveling across the network (messages, emails, video)"],
          ["Roads & highways", "Cables, fiber optics, wireless signals", "Physical/wireless transmission media"],
          ["Tires / connection interface", "Network adapters", "Interface dividing data into packets (source) and reassembling them (destination)"],
          ["Intersections / traffic infrastructure", "Routers, switches, hubs", "Direct and manage flow of data toward destination"],
          ["Traffic rules", "Network protocols (e.g., TCP/IP)", "Rules governing safe, reliable transmission"]
        ]
      },
      examTrap:
        "Sheet 1 T/F #8 trap: A 'switch' is NOT a small chunk of data — a 'packet' is the small chunk of data, while a 'network adapter' divides/reassembles packets using 'metadata'.",
      memoryHook:
        "Adapter Cuts & Glues; Metadata Numbers the Pieces; Packets Ride the Roads."
    },
    {
      id: "cc-r2",
      difficulty: "easy",
      lectureId: "lec-1",
      type: "theory",
      title: "Cloud Evolution, Five Cloud Components & Data Centers",
      frequency: "Sheet 1 (Q1, Q4-Q13, T/F 3,7,9,10-12,14,15) & Lec 1",
      keyPoints: [
        "Evolution order: Early servers -> Server farms -> Cloud computing (specialized interconnected servers for storage, processing, networking, security, and services).",
        "Cloud services are built from FIVE (not four!) main components: Physical Computers, Virtual Computers (VMs), Networking Devices, Management Software (for administrators), and Service Software (for end users).",
        "Data centers are the physical foundation of cloud computing — specialized facilities housing servers, networking, storage, and telecom equipment.",
        "Multiple globally distributed data centers provide global accessibility, lower latency, more reliable transfers (shorter distance reduces transfer errors), synchronization, and high availability (e.g., IBM Cloud: 60+ data centers in 19 countries, 170+ products)."
      ],
      comparisonTable: {
        headers: ["Cloud Component (5 Total)", "Data Center Makeup (5 Core Elements)"],
        rows: [
          ["1. Physical Computers (actual server hardware)", "Environmental Controls (power, cooling, temperature, humidity)"],
          ["2. Virtual Computers / VMs (software computers on physical servers)", "Physical Security (cameras, access controls, biometrics)"],
          ["3. Networking Devices (connect computers & move data)", "Storage Systems (local and networked storage)"],
          ["4. Management Software (admins monitor, provision, enforce security)", "Network Connectivity (fast, reliable links to users/cloud)"],
          ["5. Service Software (apps & services users interact with)", "Redundancy & Disaster Recovery (backup power, generators, multiple links)"]
        ]
      },
      examTrap:
        "Sheet 1 Q11 & T/F #14 traps: USERS interact with Service Software while ADMINISTRATORS use Management Software. Also, cloud services have 5 components (NOT 4), and Environmental Controls is a data center component (not a cloud software component).",
      memoryHook:
        "Evolution = E-S-C (Early -> Server farms -> Cloud). Five components = PVN-MS (Physical, Virtual, Networking, Management, Service)."
    },
    {
      id: "cc-r3",
      difficulty: "easy",
      lectureId: "lec-2",
      type: "theory",
      title: "Core Cloud Characteristics & Benefits for Users and Businesses",
      frequency: "Sheet 2 (Q1-Q9, Q14-Q15, T/F 1,2) & Lec 2",
      keyPoints: [
        "Distributed Computing: Moves computing functions and resources across multiple connected computers instead of relying on a single machine (e.g., dedicated nodes for processing, storage, and networking).",
        "Scalability: Ability to increase or decrease computing resources according to current need (possible because resources are distributed; avoids overbuying hardware as in traditional PCs).",
        "Availability: Data and computing resources are accessible whenever and wherever needed across devices via an Internet connection.",
        "Resilience: Ability of a system to continue working even when some hardware fails — another machine takes over and data is replicated across multiple computers.",
        "User Benefits: Convenience, Cost Savings, Flexibility, Reliability, Security. Business Benefits: Innovation, Agility, Collaboration. Delivered via SSO (Single Sign-On), Cloud Storage, Apps, Workloads/Microservices, Connected Devices, and Replicated Performance."
      ],
      examTrap:
        "Sheet 2 T/F #2 trap: Do NOT swap Scalability and Availability! 'Accessible whenever and wherever needed' defines Availability, NOT Scalability ('increase or decrease resources according to need').",
      memoryHook:
        "DSAR = Distributed, Scalable, Available, Resilient. User benefits = C-C-F-R-S; Business benefits = I-A-C (Innovation, Agility, Collaboration)."
    },
    {
      id: "cc-r4",
      difficulty: "easy",
      lectureId: "lec-3",
      type: "comparison",
      title: "Cloud Service Models (SaaS, IaaS, PaaS, DBaaS) & Software Types",
      frequency: "Core Exam Topic — Lec 3 & Lec 5",
      keyPoints: [
        "The 'as a Service' model shifts computing from locally installed software to on-demand internet-delivered services.",
        "The four models can operate together: e.g., a laboratory migrates in 3 stages — Stage 1: IaaS (infrastructure) + DBaaS (databases), Stage 2: PaaS (customer apps), Stage 3: SaaS (virtual Windows/Linux workstations).",
        "Proprietary software (e.g., Windows, MS Office) has private source code, paid licenses, restricted modification/distribution, and vendor support (analogy: growing vegetables to sell for profit).",
        "Open-source software (e.g., Linux, Firefox) has publicly available source code, lower cost, global collaboration, transparency, customizability, and uniformity (analogy: community garden)."
      ],
      comparisonTable: {
        headers: ["Model", "What You Get", "Provider Manages", "Analogy (Lec 3)", "Examples"],
        rows: [
          ["SaaS", "Ready-to-use applications via web browser", "Software, servers, updates, infrastructure", "Renting a car (use without owning/maintaining)", "Microsoft 365, Google Docs, Outlook, Teams"],
          ["IaaS", "Virtual servers, storage, and networking", "Underlying physical infrastructure", "Renting an empty kitchen with utilities; you bring appliances", "AWS, Microsoft Azure, Google Cloud"],
          ["PaaS", "Environment to build, test, run, manage apps", "Infrastructure, OS, and platform tools", "Renting a fully equipped kitchen (focus on cooking)", "Google App Engine, Azure App Service, Heroku, OpenShift"],
          ["DBaaS", "Fully managed cloud database", "Setup, availability, backups, recovery, patches", "Renting a fully managed storage facility", "Amazon RDS, Azure SQL Database, Google Cloud SQL"]
        ]
      },
      examTrap:
        "Watch the kitchen analogy distinction: Empty kitchen with utilities = IaaS; Fully equipped kitchen = PaaS; Renting a car = SaaS; Managed storage facility = DBaaS.",
      memoryHook:
        "IaaS = Empty Kitchen | PaaS = Equipped Kitchen | SaaS = Rental Car | DBaaS = Managed Storage."
    },
    {
      id: "cc-r5",
      difficulty: "easy",
      lectureId: "lec-4",
      type: "comparison",
      title: "Major Cloud Providers (IBM, Azure, AWS) & Open-Source Cloud Platforms",
      frequency: "High-Yield Classification — Lec 4",
      keyPoints: [
        "Internet vs. Cloud: No single company owns either. The Internet connects devices worldwide (like a highway); the Cloud provides remote computing resources and services (like a warehouse).",
        "All major providers share 6 features: Global presence, Security (encryption, MFA, access controls), Reliability (redundancy, SLAs), Scalability, Standard services (IaaS/PaaS/SaaS/DB), and Flexible pricing.",
        "Creating a personal open-source cloud uses 4 steps: Choose platform (Nextcloud/ownCloud/Seafile) -> Install stack (e.g., LAMP: Linux, Apache, MySQL/MariaDB, PHP) -> Configure accounts/permissions -> Use.",
        "Open-source cloud gives greater control, customization, flexible hosting, and lower licensing fees — but self-hosting still requires managing maintenance, security, updates, and infrastructure (NOT free to operate!)."
      ],
      comparisonTable: {
        headers: ["Provider / Platform", "Primary Strength / Purpose", "Key Services / Tools"],
        rows: [
          ["IBM Cloud", "Hybrid cloud, AI/NLP, Quantum computing research", "Watson & Watson Studio, Kubernetes, OpenShift (PaaS), Code Engine (Serverless), IBM Quantum & Qiskit"],
          ["Microsoft Azure", "Enterprise support, MS integration, partner ecosystem, gaming", "Microsoft 365, Dynamics 365, Visual Studio, Teams, Outlook, OneDrive, Azure PlayFab"],
          ["Amazon Web Services (AWS)", "Broadest portfolio, large community, CDN, analytics, AI/ML", "S3 (storage), CloudFront (CDN), EMR (big data), Kinesis (streaming), QuickSight (dashboards), SageMaker, Comprehend, Rekognition, Lex, Kendra"],
          ["Nextcloud / OpenStack / OpenShift / Eucalyptus", "Open-source specialized cloud platforms", "Nextcloud = file storage & collaboration; OpenStack = cloud IaaS management; OpenShift = PaaS app dev/deploy; Eucalyptus = private/hybrid IaaS (AWS-compatible)"]
        ]
      },
      examTrap:
        "Don't confuse OpenStack (cloud infrastructure management) with OpenShift (PaaS built on Kubernetes for app dev/deployment) or Nextcloud (file sharing & collaboration) or Eucalyptus (private/hybrid IaaS compatible with AWS interfaces).",
      memoryHook:
        "Highway = Internet, Warehouse = Cloud. Open-source 4: Next-Files, Stack-Infra, Shift-PaaS, Eucalyp-AWS-IaaS."
    },
    {
      id: "cc-r6",
      difficulty: "easy",
      lectureId: "lec-9",
      type: "theory",
      title: "User Authentication, Front Door Identity, Biometrics & 2FA/MFA",
      frequency: "Lec 9 (Slides 16-20)",
      keyPoints: [
        "Early security focused on physical protection (locked doors); networked computing made usernames and passwords essential.",
        "Usernames and passwords form a digital identity called a 'Front Door Identity' — acting like a security guard at a building entrance.",
        "Strong passwords avoid predictable patterns (e.g., Fred123) and mix uppercase, lowercase, numbers, and special characters (e.g., ?GZzWon>n9A2).",
        "Biometrics verify physical traits (face, fingerprint, voice, retina) — more convenient and harder to compromise than passwords alone.",
        "2FA / MFA requires two or more verification factors (e.g., password + SMS code), and multiple layers of security protect the device, apps, and individual files separately."
      ],
      examTrap:
        "Brute-force time grows exponentially with length and character-set size: $N^L$ combinations! Increasing from 7 chars (62-char set) to 12 chars (94-char set) jumps cracking time from ~59 minutes to ~15.1 million years at $10^9$ guesses/sec.",
      memoryHook:
        "Front Door Identity = Username + Password; Lock it deeper with Biometrics + 2FA/MFA."
    },

    // ==================== MEDIUM (6 ITEMS) ====================
    {
      id: "cc-r7",
      difficulty: "medium",
      lectureId: "lec-2",
      type: "theory",
      title: "Cloud Technology Advancements: Hardware, Virtualization & Networking",
      frequency: "Sheet 2 (Q10-Q13, T/F 3-11) & Lec 2",
      keyPoints: [
        "Computer Technology is the BACKBONE of cloud computing: efficient CPUs (less electricity/heat), smaller chips (more power per space), SSDs (no moving parts, lower failure/energy than HDDs), and GPUs (fast parallel math for AI, NLP, image manipulation).",
        "Virtualization advances: Containers (lightweight OS-sharing), Serverless Computing (run code without managing servers; pay only when used), Hardware Virtualization (VMs & nested virtualization — VM inside a VM), and Network Virtualization (software-defined virtual network managed from one console).",
        "Networking advances: IPv6 replaces limited IPv4 address space; Edge Computing processes data closer to its source to reduce latency for real-time apps; Intent-Based Networking (IBN) translates high-level business intent (even natural language) into automated network configuration.",
        "Future cloud drivers: 5G & Wi-Fi 6+, AI managing cloud resource allocation in real time, Quantum Computing, Blockchain, and IoT."
      ],
      examTrap:
        "Sheet 2 T/F #3 & #8 traps: COMPUTER technology (NOT virtualization technology) is the backbone of cloud computing! And IPv4 (NOT IPv6) has a limited number of IP addresses — IPv6 provides a vastly larger address space.",
      memoryHook:
        "Backbone = Computer Tech (CPU, size, SSD, GPU). Network trio = IPv6 (more IPs), Edge (low latency), IBN (intent -> auto-config)."
    },
    {
      id: "cc-r8",
      difficulty: "medium",
      lectureId: "lec-3",
      type: "scenario",
      title: "How Cloud Enables AI & IoT (Slot-Based Intersections Case Study)",
      frequency: "Core Conceptual & Scenario — Lec 3",
      keyPoints: [
        "Turing Test (Alan Turing, 1950s): A machine passes if 30% of human participants cannot distinguish it from a human during conversation (first passed in 2014).",
        "AI applications: Image Recognition (medical diagnosis, national security), NLP (virtual assistants Siri/Alexa, chatbots), Real-time Data Analysis (gaming), Deep Learning (Netflix/Amazon recommendations, credit card fraud detection).",
        "Four ways Cloud enables AI: (1) Data Storage (terabytes of training data), (2) Processing Power (millions of scalable CPUs), (3) High Availability (low-powered smartphones offload AI to cloud in real time), (4) Experimental Opportunities (cloud access to expensive hardware like IBM Quantum).",
        "IoT core components: Sensors (collect data) + Software (process/control) + Network Connectivity (Wi-Fi/satellite/cellular) -> Automatic Response. Cloud supports IoT via Data & Analytics, Scalability & Flexibility, and Security & Compliance (encryption, RBAC).",
        "MIT Slot-Based Intersections (2016) 4 steps: (1) Collect vehicle telemetry & elect a leader vehicle -> (2) Leader determines priority (green/red) -> (3) Leader assigns red to its own lane and green to perpendicular cross-street -> (4) Transfer leadership to a vehicle in the perpendicular flow."
      ],
      examTrap:
        "In MIT's Slot-Based Intersection Step 3, the leader vehicle assigns RED to its OWN direction and GREEN to the perpendicular street — not green to itself!",
      memoryHook:
        "4 Cloud-AI Enablers = D-P-H-E (Data, Processing, High-availability, Experimental). IoT loop = Collect -> Connect -> Process -> Respond."
    },
    {
      id: "cc-r9",
      difficulty: "medium",
      lectureId: "lec-5",
      type: "comparison",
      title: "IaaS Scaling: Vertical vs. Horizontal & Demand-Based vs. Scheduled",
      frequency: "High-Yield Scenario & Comparison — Lec 5",
      keyPoints: [
        "An Instance is a virtual machine or computing resource with a specific configuration, software, and services that can be replicated on demand.",
        "Scaling Up (Vertical Scaling): Increases resources (RAM, Storage in GB, CPU/vCPU) of an EXISTING machine ('bigger machine').",
        "Scaling Out (Horizontal Scaling): Adds MORE copies (instances) of a machine to share workload, and removes them when demand falls ('more machines').",
        "Demand-Based Scaling (ABC Media / Nice Hands campaign): Triggered by actual traffic changes (e.g., +1 instance per 25% traffic spike up to max 5 when a celebrity promotes the product), scaling back afterward.",
        "Scheduled Scaling (University Library): Triggered at predefined times from historical usage patterns (high Mon–Tue, normal Wed–Fri, low weekends) to handle predictable peaks cheaply."
      ],
      comparisonTable: {
        headers: ["Dimension", "Scaling Up (Vertical)", "Scaling Out (Horizontal)", "Demand-Based Auto-Scaling", "Scheduled Auto-Scaling"],
        rows: [
          ["Core Idea", "Bigger machine (add RAM/CPU/storage)", "More machines (add/remove instances)", "Reacts to actual live traffic changes", "Adjusts at predetermined schedule times"],
          ["Best For", "Single-node capacity upgrades", "Distributing high website/app traffic", "Unpredictable spikes (celebrity promo)", "Predictable cycles (weekly library usage)"],
          ["Lecture Example", "Adding RAM, GB storage, or vCPUs to one VM", "Adding web servers to share visitors", "ABC Media (+1 instance / +25% traffic, max 5)", "University Library (Mon-Tue peak, weekend low)"]
        ]
      },
      examTrap:
        "Don't mix the triggers: Demand-based uses ACTUAL real-time traffic changes (unexpected spikes); Scheduled uses HISTORICAL usage patterns and predefined clock/calendar times (predictable peaks).",
      memoryHook:
        "Up = Bigger box; Out = More boxes. ABC Media = Unexpected Celebrity (Demand); Library = Mon-Tue Calendar (Scheduled)."
    },
    {
      id: "cc-r10",
      difficulty: "medium",
      lectureId: "lec-7",
      type: "comparison",
      title: "Virtualization Pillars: VMs, Storage Deployment Models & 4-Layer Virtual Networks",
      frequency: "Core Architecture & Comparison — Lec 7",
      keyPoints: [
        "Three main types of virtualization: Virtual Machines (VMs), Virtual Storage (pooling networked storage centrally, e.g., Google Drive, Dropbox, OneDrive), and Virtual Networks (software-based routing, switching, firewalling, load balancing).",
        "VM uses: Testing & Development, Server Consolidation (lower cost/power/space), Disaster Recovery & Backup (easy clone/migrate/restore), and Security & Isolation (sandboxing risky apps).",
        "Virtual Network 4 layers (bottom to top): (1) Hardware Layer (physical routers/servers) -> (2) Network Virtualization Layer (software creating/managing independent virtual networks) -> (3) Virtual Network Layer (virtual routers, switches, firewalls, DHCP, DNS) -> (4) Applications & Services Layer."
      ],
      comparisonTable: {
        headers: ["Storage Model", "Infrastructure", "Key Advantage", "Best Use Case / Example"],
        rows: [
          ["Public Cloud", "Shared provider data centers", "Elasticity, pay-as-you-go, global access", "General files, non-sensitive data (Google Drive, Dropbox)"],
          ["Private Cloud", "Dedicated (org-owned or dedicated cloud)", "Maximum control, security, privacy", "Strict security & regulatory compliance"],
          ["Hybrid Cloud", "Combination of public + private", "Balances security, flexibility, and cost", "Sensitive data in private, non-sensitive in public"],
          ["Multi-Cloud", "Multiple public cloud providers", "Avoids vendor lock-in; optimizes cost/performance", "High resilience & best-of-breed cloud services"]
        ]
      },
      examTrap:
        "Hybrid Cloud combines PRIVATE + PUBLIC; Multi-Cloud uses MULTIPLE PUBLIC providers specifically to avoid Vendor Lock-in!",
      memoryHook:
        "VN 4 Layers bottom-up = H-NV-VN-A (Hardware -> Network Virtualization -> Virtual Network -> Apps)."
    },
    {
      id: "cc-r11",
      difficulty: "medium",
      lectureId: "lec-8",
      type: "comparison",
      title: "Virtual Machines vs. Containers & Workload Selection Criteria",
      frequency: "High-Yield Exam Comparison — Lec 8",
      keyPoints: [
        "Container analogy: Packing a ready meal in a lunchbox (app + libraries + dependencies) instead of shipping your entire kitchen.",
        "Containerization is lightweight virtualization where isolated (sandboxed) apps share a single host OS kernel.",
        "VMs virtualize HARDWARE (each VM runs its own full guest OS); Containers abstract the OPERATING SYSTEM (share the host OS).",
        "Choose VMs when you need Windows + Linux on one server, different OS configurations, or stronger isolation; choose Containers for fast deployment, lower resource usage, or multiple lightweight apps sharing one host OS."
      ],
      comparisonTable: {
        headers: ["Feature", "Virtual Machines (VMs)", "Containers"],
        rows: [
          ["Abstraction Level", "Hardware abstraction", "Operating system abstraction"],
          ["Operating System", "Each VM has its own guest OS", "Share the host OS"],
          ["Apps & Dependencies", "Own apps, libraries, configs", "Own apps, libraries, configs"],
          ["Resource Usage", "Higher resource consumption", "Lightweight and efficient"],
          ["Startup Time", "Slower", "Faster (created/destroyed in seconds)"],
          ["Performance", "More overhead", "Better efficiency"],
          ["Isolation & Security", "Stronger isolation", "Less isolation than VMs"],
          ["OS Compatibility", "Can run different OSes on same host", "Requires compatible host OS"]
        ]
      },
      examTrap:
        "Sheet 2 T/F #11 & Lec 8 trap: Containers do NOT require a full guest OS or the heavy resources of a VM — AND containers provide LESS isolation than VMs, NOT stronger isolation.",
      memoryHook:
        "VMs = Full House (own OS, slower, stronger walls); Containers = Lunchboxes in One Kitchen (shared OS, instant, light)."
    },
    {
      id: "cc-r12",
      difficulty: "medium",
      lectureId: "lec-9",
      type: "comparison",
      title: "Modular Software, Shared Libraries, Microservices & Container Deployment Pipeline",
      frequency: "High-Yield Architecture — Lec 9",
      keyPoints: [
        "Evolution: Monolithic software (all functions in one app) -> Shared Libraries (reusable code reducing duplication & storage) -> Microservices (small, independent cloud services communicating via APIs).",
        "An API is a contract (definitions & protocols) specifying request/response formats between services (e.g., Simply Home: Product Catalog API, Shopping Cart API, Payment -> Order Fulfillment API).",
        "Microservices & API benefits: Parallel faster development, independent scaling (e.g., scale only Product Catalog on Black Friday), technology/language flexibility, reusability, and fault isolation (reliability).",
        "5-step Containerized Microservice Deployment Pipeline: (1) Write Code -> (2) Create Container Image (Docker) -> (3) Test Locally (Docker Compose) -> (4) Publish to Registry (Docker Hub / Azure Container Registry with version tag) -> (5) Deploy (Kubernetes or Docker Swarm)."
      ],
      comparisonTable: {
        headers: ["Stage / Paradigm", "Core Mechanism", "Primary Advantage", "Lecture 9 Example / Metric"],
        rows: [
          ["Monolithic Software", "All functions bundled in one application", "Simple initial structure", "Image editor with edit + file mgmt + import all coupled"],
          ["Shared Library", "Common reusable code shared by apps", "Eliminates duplicated code", "5 apps x 2,000 LOC -> 2,000 LOC (80% code saved)"],
          ["Microservices + APIs", "Independent services communicating via API contracts", "Independent scaling, parallel dev, fault isolation", "Simply Home: Catalog, Cart, Payment, Order Fulfillment"],
          ["Container Pipeline", "Docker -> Compose -> Registry -> K8s/Swarm", "Consistent deployment without dependency/OS conflicts", "4 parallel teams = 3 wks vs 12 wks sequential (75% saved)"]
        ]
      },
      examTrap:
        "Know the exact tool at each step of the Lec 9 deployment pipeline: Docker builds the image, Docker Compose tests locally with other services, Docker Hub/ACR stores the versioned image, and Kubernetes/Docker Swarm deploys it.",
      memoryHook:
        "Pipeline = W-C-T-P-D (Write -> Create image -> Test Compose -> Publish Registry -> Deploy K8s/Swarm)."
    },

    // ==================== HARD (6 ITEMS) ====================
    {
      id: "cc-r13",
      difficulty: "hard",
      lectureId: "lec-5",
      type: "numerical",
      title: "Cloud Costing, Auto-Scaling Savings, SLA Availability & Server Utilization Math",
      frequency: "Guaranteed Calculation Pool — Lec 5 (Ex 1–7)",
      keyPoints: [
        "Monthly Cloud Cost: $\\text{Total} = (\\text{CPU-hrs} \\times \\text{rate}) + (\\text{Storage GB} \\times \\text{rate}) + (\\text{Transfer GB} \\times \\text{rate})$.",
        "SLA Allowed Downtime (30-day month = $30 \\times 24 = 720\\text{ hrs} = 43{,}200\\text{ min}$): $\\text{Downtime} = \\text{Total Time} \\times (1 - A)$.",
        "Actual Availability: $A = \\frac{\\text{Total Time} - \\text{Downtime}}{\\text{Total Time}} \\times 100\\%$; compare $A$ against SLA credit tiers to compute discount and final bill.",
        "Auto-Scaling Savings: Compare $(\\text{off-peak VMs} \\times h_1 + \\text{peak VMs} \\times h_2) \\times r$ against fixed peak provisioning $(\\text{peak VMs} \\times 24 \\times r)$.",
        "Minimum Servers & Utilization: $N_{\\min} = \\lceil \\text{Demand} / \\text{Server Capacity} \\rceil$ (ALWAYS round UP with ceiling!); $\\text{Utilization} = \\frac{\\text{Demand}}{N \\times \\text{Capacity}} \\times 100\\%$."
      ],
      examTrap:
        "NEVER round minimum server count down! $\\lceil 3200 / 500 \\rceil = \\lceil 6.4 \\rceil = 7$ servers (6 servers only handle 3,000 requests/hr and would drop traffic). Also check whether 30-day total time is in minutes (43,200) or hours (720).",
      memoryHook:
        "30 days = 720 hours = 43,200 minutes. Servers ALWAYS take ceiling $\\lceil \\cdot \\rceil$!"
    },
    {
      id: "cc-r14",
      difficulty: "hard",
      lectureId: "lec-6",
      type: "numerical",
      title: "Redundancy Probability, Binary Packet Count & IoT Data Generation",
      frequency: "Core Exam Numericals — Lec 6 (Ex 1–3)",
      keyPoints: [
        "Independent Redundancy Availability: If $n$ independent servers each fail with probability $p$ and any 1 working server suffices, the service fails ONLY when ALL $n$ fail: $P(\\text{all fail}) = p^n$, so $P(\\text{available}) = 1 - p^n$.",
        "Packet Count (Binary Units): Convert MB using $1\\text{ MB} = 2^{20} = 1{,}048{,}576\\text{ bytes}$, divide by payload bytes per packet, and take the ceiling $\\lceil \\cdot \\rceil$ because a partial last packet still requires a full packet.",
        "IoT Data Volume (Binary Units): $\\text{Total Bytes} = N_{\\text{sensors}} \\times \\text{Daily MB} \\times 2^{20} \\times \\text{Days}$, then divide by $1\\text{ GB} = 2^{30} = 1{,}073{,}741{,}824\\text{ bytes}$ (shortcut: total MB $\\div 1{,}024 = \\text{GB}$!)."
      ],
      examTrap:
        "Two classic traps in Lec 6: (1) Computing $P(\\text{available}) = (1-p)^n$ instead of $1 - p^n$ (remember $(1-p)^n$ is the probability ALL servers succeed, NOT at least one!). (2) Using decimal $10^6$ instead of binary $2^{20} = 1{,}048{,}576$ bytes per MB.",
      memoryHook:
        "Parallel Redundancy = $1 - p^n$ (fail ONLY if ALL fail). Binary shortcut: $\\text{GB} = \\text{Total MB} / 1024$."
    },
    {
      id: "cc-r15",
      difficulty: "hard",
      lectureId: "lec-7",
      type: "numerical",
      title: "VM Capacity Bottlenecks, Server Consolidation & Cloud Subnetting",
      frequency: "High-Yield Numericals — Lec 7 (Ex 1–5)",
      keyPoints: [
        "VM Resource Bottleneck: Compute $\\lfloor \\text{Total}_i / \\text{VM}_i \\rfloor$ for CPU, RAM, and Storage (convert TB using $1\\text{ TB} = 1{,}024\\text{ GB}$), then take $\\min(\\text{CPU}, \\text{RAM}, \\text{Storage})$.",
        "Server Consolidation: $\\text{Actual CPU} = \\text{Total Cores} \\times \\text{Avg Util}$, $\\text{VMs} = \\text{Actual CPU} / \\text{vCPUs per VM}$, new utilization $= \\text{Actual CPU} / \\text{Consolidated Cores}$; verify it stays below the safe cap (e.g., 80%).",
        "Cloud Subnetting (e.g., `192.168.10.0/24` for $\\ge 50$ VMs/subnet): Find smallest host bits $h$ such that $2^h - 2 \\ge 50 \\implies h = 6$ ($2^6 - 2 = 62$ usable hosts); new prefix $= 32 - 6 = /26$ (`255.255.255.192`); borrowed bits $= 26 - 24 = 2 \\implies 2^2 = 4$ subnets; block size $= 256 - 192 = 64$."
      ],
      examTrap:
        "Always subtract 2 for usable hosts ($2^h - 2$) to exclude the network address and broadcast address! Also take FLOOR (not round) for max VMs per resource: $128 / 12 = 10.67 \\implies 10$ VMs.",
      memoryHook:
        "Max VMs = $\\min(\\text{floor of each resource})$. Subnetting = $2^h - 2 \\ge \\text{hosts}$, prefix $= 32 - h$, block $= 2^h$."
    },
    {
      id: "cc-r16",
      difficulty: "hard",
      lectureId: "lec-8",
      type: "comparison",
      title: "Container Tools (Docker, Kubernetes, Podman) & Memory Efficiency Math",
      frequency: "High-Yield Architecture & Numerical — Lec 8",
      keyPoints: [
        "Docker uses a client-server architecture: Docker Client (CLI/GUI) sends commands to the background Docker Daemon; Docker Swarm handles multi-machine orchestration.",
        "Kubernetes orchestrates containers across a Cluster (connected servers) using Pods (smallest deployable unit, 1+ containers), automating deployment, scaling, self-healing, and load balancing via `kubectl` and supporting RBAC.",
        "Podman is a Docker alternative that is DAEMONLESS (no central background daemon), ROOTLESS (runs without root privileges for higher security), and natively supports Pods.",
        "RAM Comparison Math: $\\text{VM RAM} = N \\times (\\text{Guest OS} + \\text{App})$ vs. $\\text{Container RAM} = \\text{Host OS} + N \\times \\text{App}$ (8 apps: 24 GB vs. 12 GB = 50% RAM saved)."
      ],
      comparisonTable: {
        headers: ["Feature", "Docker", "Kubernetes", "Podman"],
        rows: [
          ["Main Purpose", "Create and manage containers", "Container orchestration", "Run and manage containers"],
          ["Architecture", "Client-server (Daemon-based)", "Multiple components (Cluster/Pods)", "Daemonless"],
          ["Background Daemon", "Yes (Docker Daemon)", "No single container daemon", "No"],
          ["Security", "May require root privileges", "Supports RBAC", "Supports rootless execution"],
          ["Main CLI Tool", "Docker CLI", "kubectl", "Podman CLI"],
          ["Orchestration", "Docker Swarm", "Advanced orchestration (self-healing, LB)", "Basic Pod management"]
        ]
      },
      examTrap:
        "In Container RAM calculations, NEVER forget to add the single shared Host OS RAM ONCE ($4 + 8 \\times 1 = 12\\text{ GB}$, NOT $8\\text{ GB}$)! And remember Podman is BOTH daemonless AND rootless.",
      memoryHook:
        "Docker = Daemon + Swarm; K8s = Pods + Self-Healing + kubectl + RBAC; Podman = No Daemon, No Root, Yes Pods."
    },
    {
      id: "cc-r17",
      difficulty: "hard",
      lectureId: "lec-10",
      type: "theory",
      title: "Cloud Data Security, CIA Triad, Regulations & Five Cloud Vulnerabilities",
      frequency: "Core Final Exam Topic — Lec 10",
      keyPoints: [
        "Encryption protects data in two states: Encryption in Transit (data moving over the internet, e.g., messaging) and Encryption at Rest (stored data, e.g., employee records in cloud storage).",
        "Heuristics (Behavior Analysis) detect unusual user patterns (e.g., credit card normally used in Egypt suddenly used abroad -> alert).",
        "Cloud Security Tools: Prevention Tools (block malicious traffic like DoS), Monitoring Tools (dashboards detecting suspicious activity), Development Tools (find code vulnerabilities).",
        "CIA Triad: Confidentiality (no unauthorized access), Integrity (no unauthorized modification), Availability (accessible when needed). Regulations: HIPAA (US health info), PCI DSS (credit card data). 5 Compliance Best Practices: Assess -> Control -> Monitor -> Educate -> Review."
      ],
      comparisonTable: {
        headers: ["Cloud Vulnerability", "Core Example / Attack Vector", "Primary Prevention"],
        rows: [
          ["1. Misconfiguration", "Excessive storage permissions; encryption or backups disabled", "Follow CSP guidelines; scan for config issues"],
          ["2. Poor Access Management", "Weak passwords, no MFA, excessive permissions (Phishing & Brute Force)", "Strong auth/MFA, Principle of Least Privilege, policy reviews"],
          ["3. Insecure APIs", "Unvalidated input/output (code injection); unencrypted data in transit", "API security standards/testing, encryption, authentication"],
          ["4. System Vulnerabilities", "Missing security patches; improper multi-tenant resource isolation", "Choose reputable CSPs with strong maintenance standards"],
          ["5. Lack of Monitoring", "No activity logging -> undetected, untraceable attacks", "Enable logging, continuous monitoring, automated alerts"]
        ]
      },
      examTrap:
        "Distinguish attack vectors from vulnerabilities: Phishing and Brute Force are attacks linked to 'Poor Access Management', whereas unvalidated API input belongs to 'Insecure APIs'.",
      memoryHook:
        "5 Compliance Practices = A-C-M-E-R (Assess, Control, Monitor, Educate, Review). 5 Vulnerabilities = M-P-I-S-L."
    },
    {
      id: "cc-r18",
      difficulty: "hard",
      lectureId: "lec-10",
      type: "numerical",
      title: "Quantitative Security Math (DoS Load, Risk Loss, Defense in Depth) & Mitigation",
      frequency: "High-Yield Numerical & Theory — Lec 10",
      keyPoints: [
        "Four Mitigation Approaches: (1) Shared Responsibility Model (CSP secures physical servers/network/hardware; Customer secures data, apps, IAM, encryption, MFA), (2) Defense in Depth (multiple security layers: firewall, IDS/IPS, antivirus, encryption, backups, scanners), (3) Principle of Least Privilege (minimum required access), (4) Patching and Updating.",
        "DoS Server Load: $\\text{Remaining Malicious} = M \\times (1 - b)$, $\\text{Total Load} = \\frac{L + \\text{Remaining Malicious}}{\\text{Capacity}} \\times 100\\%$.",
        "Expected Annual Loss (ALE): $\\text{EAL}_i = \\text{Likelihood}_i \\times \\text{Impact}_i$; $\\text{Net Annual Saving} = \\text{Risk Reduction} - \\text{Solution Cost}$.",
        "Defense in Depth Cascaded Blocking: Each independent layer blocks a fraction of what SURVIVES the prior layer! Surviving fraction $= (1-b_1)(1-b_2)(1-b_3)$; overall block rate $= 1 - (1-b_1)(1-b_2)(1-b_3)$."
      ],
      examTrap:
        "NEVER add Defense-in-Depth percentages ($90\\% + 80\\% + 70\\%$ is WRONG!). Multiply the surviving fractions: $0.10 \\times 0.20 \\times 0.30 = 0.006$ survive $\\implies 1 - 0.006 = 99.4\\%$ blocked!",
      memoryHook:
        "Defense in Depth = Multiply what PASSES: $(1-b_1)(1-b_2)(1-b_3)$. ALE = Likelihood x Impact."
    }
  ],
  walkthroughs: [
    {
      id: "cc-w1",
      kind: "numerical",
      difficulty: "medium",
      lectureId: "lec-6",
      source: "CC - Lecture 6.pdf (Example 1, Slides 2–3)",
      title: "Independent Server Redundancy & Service Availability Probability",
      statement:
        "A system has 3 independent redundant servers, and any one working server is sufficient to keep the service running. Each server has a 0.04 probability of failure during the period. Calculate the probability that the service remains available.",
      prerequisites: [
        "Complement rule: $P(\\text{success}) = 1 - P(\\text{failure})$",
        "Independent events rule: $P(A \\cap B \\cap C) = P(A)\\cdot P(B)\\cdot P(C)$",
        "Parallel redundancy fails ONLY when all $n$ servers fail simultaneously: $P(\\text{available}) = 1 - p^n$"
      ],
      steps: [
        {
          label: "Step 1: Identify single-server failure and success probabilities",
          content:
            "Each server has failure probability $p = 0.04$, so its individual success probability is $1 - 0.04 = 0.96$."
        },
        {
          label: "Step 2: Compute probability that ALL 3 servers fail",
          content:
            "Because any one working server keeps the service running, the service fails ONLY if all 3 independent servers fail simultaneously:\n$$P(\\text{all 3 fail}) = p^3 = 0.04^3 = 0.04 \\times 0.04 \\times 0.04 = 0.000064$$"
        },
        {
          label: "Step 3: Apply the complement rule for service availability",
          content:
            "$$P(\\text{service available}) = 1 - P(\\text{all 3 fail}) = 1 - 0.000064 = 0.999936 = 99.9936\\%$$"
        }
      ],
      finalAnswer: "$P(\\text{service available}) = 0.999936 = 99.9936\\%$",
      commonMistakes: [
        "Computing $0.96^3 = 0.884736$ (that is the probability ALL 3 servers work — a series system, not parallel redundancy!).",
        "Multiplying $3 \\times 0.04 = 0.12$ instead of raising $0.04$ to the power 3.",
        "Misplacing decimal zeroes in $0.04^3$ ($4^3 = 64$ with $2 \\times 3 = 6$ decimal places -> $0.000064$)."
      ],
      markingTip:
        "State explicitly: 'The service fails only if all 3 independent servers fail' before writing $0.04^3 = 0.000064$, and express the final result in both decimal ($0.999936$) and percentage ($99.9936\\%$) forms."
    },
    {
      id: "cc-w2",
      kind: "numerical",
      difficulty: "medium",
      lectureId: "lec-6",
      source: "CC - Lecture 6.pdf (Example 2, Slides 4–5)",
      title: "Binary-Unit File Packetization Count",
      statement:
        "A file contains 50 MB of data. It is divided into packets that each carry 1,000 bytes of payload. Using binary units ($1\\text{ MB} = 2^{20}\\text{ bytes}$), calculate the number of packets required (the final packet may be smaller).",
      prerequisites: [
        "Binary megabyte conversion: $1\\text{ MB} = 2^{20} = 1{,}048{,}576\\text{ bytes}$",
        "Ceiling function $\\lceil x \\rceil$ because any leftover bytes require one extra partial packet"
      ],
      steps: [
        {
          label: "Step 1: Convert 1 MB to binary bytes",
          content:
            "Using binary units from Lecture 1 & Lecture 6:\n$$1\\text{ MB} = 2^{20} = 1{,}048{,}576\\text{ bytes}$$"
        },
        {
          label: "Step 2: Calculate total file size in bytes",
          content:
            "$$\\text{File size} = 50 \\times 1{,}048{,}576 = 52{,}428{,}800\\text{ bytes}$$"
        },
        {
          label: "Step 3: Divide by payload per packet and apply ceiling",
          content:
            "$$\\text{Raw packets} = \\frac{52{,}428{,}800}{1{,}000} = 52{,}428.8$$\nSince the remaining $800$ bytes still need their own smaller final packet:\n$$\\text{Number of packets} = \\lceil 52{,}428.8 \\rceil = 52{,}429\\text{ packets}$$"
        }
      ],
      finalAnswer: "$52{,}429\\text{ packets}$ (52,428 full 1,000-byte packets + 1 partial 800-byte packet)",
      commonMistakes: [
        "Using decimal $1\\text{ MB} = 1{,}000{,}000\\text{ bytes}$ (gives wrong answer 50,000).",
        "Truncating $52{,}428.8$ down to $52{,}428$ instead of rounding up with $\\lceil \\cdot \\rceil$."
      ],
      markingTip:
        "Always write out $2^{20} = 1{,}048{,}576$ explicitly and show the ceiling notation $\\lceil 52{,}428.8 \\rceil = 52{,}429$."
    },
    {
      id: "cc-w3",
      kind: "numerical",
      difficulty: "hard",
      lectureId: "lec-6",
      source: "CC - Lecture 6.pdf (Example 3, Slides 6–7)",
      title: "Smart-City IoT Data Generation over 30 Days (Binary GB)",
      statement:
        "A smart-city system has 500 sensors. Each sensor generates 2 MB of data per day. Calculate the total data generated over 30 days in GB, using binary units ($1\\text{ MB} = 2^{20}\\text{ B}$, $1\\text{ GB} = 2^{30}\\text{ B}$) and assuming no compression.",
      prerequisites: [
        "$1\\text{ MB} = 2^{20} = 1{,}048{,}576\\text{ bytes}$",
        "$1\\text{ GB} = 2^{30} = 1{,}073{,}741{,}824\\text{ bytes} = 1{,}024\\text{ MB}$"
      ],
      steps: [
        {
          label: "Step 1: Daily data generated per sensor in bytes",
          content:
            "$$\\text{Daily per sensor} = 2\\text{ MB} = 2 \\times 2^{20} = 2^{21} = 2{,}097{,}152\\text{ bytes}$$"
        },
        {
          label: "Step 2: Daily data across all 500 sensors",
          content:
            "$$\\text{Daily total} = 500 \\times 2 \\times 2^{20} = 1{,}000 \\times 1{,}048{,}576 = 1{,}048{,}576{,}000\\text{ bytes}$$"
        },
        {
          label: "Step 3: Total data over 30 days in bytes",
          content:
            "$$\\text{Total (30 days)} = 30 \\times 1{,}048{,}576{,}000 = 31{,}457{,}280{,}000\\text{ bytes}$$"
        },
        {
          label: "Step 4: Convert total bytes to binary GB",
          content:
            "Since $1\\text{ GB} = 2^{30} = 1{,}073{,}741{,}824\\text{ bytes}$:\n$$\\text{Total in GB} = \\frac{31{,}457{,}280{,}000}{1{,}073{,}741{,}824} = \\frac{30{,}000}{1{,}024} \\approx 29.2969 \\approx 29.30\\text{ GB}$$"
        }
      ],
      finalAnswer: "$\\approx 29.30\\text{ GB}$ (exact binary bytes: $31{,}457{,}280{,}000\\text{ B}$)",
      commonMistakes: [
        "Dividing 30,000 MB by 1,000 instead of 1,024 (giving 30 GB instead of 29.30 GB).",
        "Forgetting to multiply by 30 days or by 500 sensors."
      ],
      markingTip:
        "Use the shortcut $\\frac{500 \\times 2 \\times 30}{1024} = \\frac{30{,}000}{1024} \\approx 29.30\\text{ GB}$ to cross-check your byte-level steps in seconds!"
    },
    {
      id: "cc-w4",
      kind: "scenario",
      difficulty: "medium",
      lectureId: "lec-5",
      source: "CC - Lecture 5.pdf (Scenarios & Examples 3–6)",
      title: "Auto-Scaling Selection, SLA Downtime/Credits & Auto-Scaling Cost Savings",
      statement:
        "(a) Select the right scaling strategy for an unexpected celebrity promo (ABC Media) vs. predictable Mon–Tue peak demand (University Library). (b) For a 30-day month, compute allowed downtime for a 99.9% SLA, actual availability after 6 hours of downtime, the SLA credit on a USD 20,000 bill at 98.7% availability (tiers: >=99.5% = 0%, 99.0%–<99.5% = 10%, <99.0% = 25%), and daily savings of auto-scaling (4 VMs for 16 h + 12 VMs for 8 h at USD 0.15/hr) vs. 12 VMs fixed for 24 h.",
      prerequisites: [
        "Demand-based vs. Scheduled scaling triggers (live traffic vs. historical patterns)",
        "30-day month = $720\\text{ hours} = 43{,}200\\text{ minutes}$"
      ],
      steps: [
        {
          label: "Step 1: Match each business scenario to its scaling strategy",
          content:
            "ABC Media uses Demand-Based Scaling (horizontal scale-out triggered by actual traffic surges, e.g., +1 instance per 25% traffic increase up to 5 instances, then scale back). University Library uses Scheduled Scaling (predefined Mon–Tue peak, Wed–Fri normal, weekend low based on historical logs)."
        },
        {
          label: "Step 2: SLA allowed downtime for 99.9% over 30 days (Ex 3)",
          content:
            "$$\\text{Total minutes} = 30 \\times 24 \\times 60 = 43{,}200\\text{ min}$$\n$$\\text{Allowed downtime} = 43{,}200 \\times (1 - 0.999) = 43.2\\text{ min} = \\frac{43.2}{60} = 0.72\\text{ hours}$$"
        },
        {
          label: "Step 3: Actual availability for 6 hours downtime (Ex 4) & SLA credit at 98.7% (Ex 5)",
          content:
            "Total hours $= 30 \\times 24 = 720\\text{ h}$; Uptime $= 720 - 6 = 714\\text{ h}$:\n$$A = \\frac{714}{720} \\times 100\\% = 99.1667\\% \\approx 99.17\\%$$\nFor 98.7% availability ($< 99.0\\%$), the 25% discount applies: Discount $= 20{,}000 \\times 0.25 = \\text{USD } 5{,}000$, Final bill $= 20{,}000 - 5{,}000 = \\text{USD } 15{,}000$."
        },
        {
          label: "Step 4: Auto-scaling daily cost & percentage savings (Ex 6)",
          content:
            "Auto-scaling cost $= (4 \\times 16 \\times 0.15) + (12 \\times 8 \\times 0.15) = 9.60 + 14.40 = \\text{USD } 24.00/\\text{day}$.\nFixed 12 VMs cost $= 12 \\times 24 \\times 0.15 = \\text{USD } 43.20/\\text{day}$.\n$$\\text{Savings} = 43.20 - 24.00 = \\text{USD } 19.20/\\text{day}, \\quad \\%\\ \\text{Savings} = \\frac{19.20}{43.20} \\times 100\\% \\approx 44.44\\%$$"
        }
      ],
      finalAnswer:
        "ABC Media = Demand-Based; Library = Scheduled | 99.9% SLA = 43.2 min (0.72 h) | 6 h down = 99.17% | 98.7% bill = USD 15,000 | Auto-scaling saves USD 19.20/day (44.44%).",
      commonMistakes: [
        "Dividing auto-scaling savings by the auto-scaled cost (24.00) instead of the baseline fixed cost (43.20).",
        "Confusing 0.72 hours with 72 minutes ($0.72 \\times 60 = 43.2\\text{ min}$)."
      ],
      markingTip:
        "Always divide percentage savings by the original (non-optimized) baseline cost, and verify SLA tier boundaries strictly (e.g., 99.0% up to but below 99.5%)."
    },
    {
      id: "cc-w5",
      kind: "numerical",
      difficulty: "hard",
      lectureId: "lec-7",
      source: "CC - Lecture 7.pdf (Examples 1, 4, and 5)",
      title: "VM Capacity Bottleneck, Server Consolidation & Cloud Subnetting",
      statement:
        "(a) A server has 32 CPU cores, 128 GB RAM, and 2 TB storage; each VM needs 4 cores, 12 GB RAM, 200 GB storage. Find max simultaneous VMs. (b) Four 8-core servers at 25% average CPU utilization consolidate onto two 8-core servers (each VM = 2 vCPUs, max safe utilization = 80%). Are 2 servers enough? (c) Divide virtual network `192.168.10.0/24` into subnets supporting at least 50 VMs each.",
      prerequisites: [
        "Bottleneck rule: $\\text{Max VMs} = \\min(\\lfloor \\text{CPU}\\rfloor, \\lfloor \\text{RAM}\\rfloor, \\lfloor \\text{Storage}\\rfloor)$ with $1\\text{ TB} = 1{,}024\\text{ GB}$",
        "Subnetting: $2^h - 2 \\ge \\text{required hosts}$, prefix $= 32 - h$, subnets $= 2^{\\text{borrowed bits}}$"
      ],
      steps: [
        {
          label: "Step 1: VM resource bottleneck (Ex 1)",
          content:
            "CPU limit $= \\lfloor 32 / 4 \\rfloor = 8$; RAM limit $= \\lfloor 128 / 12 \\rfloor = \\lfloor 10.67 \\rfloor = 10$; Storage limit $= \\lfloor (2 \\times 1{,}024) / 200 \\rfloor = \\lfloor 2{,}048 / 200 \\rfloor = 10$.\n$$\\text{Max simultaneous VMs} = \\min(8, 10, 10) = 8\\text{ VMs}$$"
        },
        {
          label: "Step 2: Server consolidation efficiency (Ex 4)",
          content:
            "Before: $4 \\times 8 = 32$ cores; actual CPU workload $= 32 \\times 0.25 = 8$ CPU units; VMs needed $= 8 \\div 2 = 4$ VMs.\nAfter consolidation onto 2 servers: $2 \\times 8 = 16$ cores; new utilization $= (8 / 16) \\times 100\\% = 50\\%$.\nMax safe capacity $= 16 \\times 80\\% = 12.8$ CPU units (floored to 12 whole CPU units in slide). Since $8 < 12$ (and $50\\% < 80\\%$), 2 physical servers are sufficient."
        },
        {
          label: "Step 3: Virtual network subnetting (Ex 5)",
          content:
            "Check host bits $h$: $2^5 - 2 = 30 < 50$ (insufficient); $2^6 - 2 = 62 \\ge 50$ (sufficient) $\\implies h = 6$ host bits.\nNew prefix $= 32 - 6 = /26$ (mask `255.255.255.192`), usable hosts/subnet $= 62$, borrowed bits $= 26 - 24 = 2 \\implies 2^2 = 4$ subnets, block size $= 256 - 192 = 64$."
        },
        {
          label: "Step 4: Enumerate the 4 subnet ranges",
          content:
            "Subnet 1: `192.168.10.0/26` (usable `.1`–`.62`, broadcast `.63`); Subnet 2: `192.168.10.64/26` (`.65`–`.126`, bcast `.127`); Subnet 3: `192.168.10.128/26` (`.129`–`.190`, bcast `.191`); Subnet 4: `192.168.10.192/26` (`.193`–`.254`, bcast `.255`)."
        }
      ],
      finalAnswer:
        "(a) 8 VMs | (b) 4 VMs, 50% util -> Yes, 2 servers sufficient | (c) 6 host bits, /26, 62 hosts/subnet, 4 subnets at .0, .64, .128, .192.",
      commonMistakes: [
        "Using $1\\text{ TB} = 1{,}000\\text{ GB}$ instead of $1{,}024\\text{ GB}$ in VM/storage math.",
        "Forgetting to subtract 2 in $2^h - 2$ when checking host capacity, or mixing up network/broadcast addresses with usable host IPs."
      ],
      markingTip:
        "Show both tests ($2^5 - 2 = 30$ fails, $2^6 - 2 = 62$ succeeds) and present the 4 subnets cleanly in a table with Network, Usable Range, and Broadcast."
    },
    {
      id: "cc-w6",
      kind: "numerical",
      difficulty: "medium",
      lectureId: "lec-8",
      source: "CC - Lecture 8.pdf (Slides 6–7 & Slide 14)",
      title: "VM vs. Container Memory Consumption & Platform Selection",
      statement:
        "A physical server has 32 GB of RAM and must run 8 applications. With VMs, each VM requires 2 GB RAM for its guest OS and 1 GB RAM for the application. With containers, the shared host OS requires 4 GB RAM and each application container requires 1 GB RAM. Calculate the RAM needed under each approach, the RAM saved, and percentage savings.",
      prerequisites: [
        "Each VM runs a separate guest OS; all containers share a single host OS",
        "Percentage savings $= \\frac{\\text{VM RAM} - \\text{Container RAM}}{\\text{VM RAM}} \\times 100\\%$"
      ],
      steps: [
        {
          label: "Step 1: Compute total RAM required using Virtual Machines",
          content:
            "Each VM needs $2\\text{ GB (guest OS)} + 1\\text{ GB (app)} = 3\\text{ GB}$.\n$$\\text{RAM for 8 VMs} = 8 \\times 3 = 24\\text{ GB}$$"
        },
        {
          label: "Step 2: Compute total RAM required using Containers",
          content:
            "The 8 containers need $8 \\times 1 = 8\\text{ GB}$, plus the single shared Host OS ($4\\text{ GB}$):\n$$\\text{Total Container RAM} = 8 + 4 = 12\\text{ GB}$$"
        },
        {
          label: "Step 3: Compute RAM saved and percentage savings",
          content:
            "$$\\text{RAM saved} = 24 - 12 = 12\\text{ GB}$$\n$$\\text{Percentage saved} = \\frac{12}{24} \\times 100\\% = 50\\%$$\nBoth fit within the 32 GB server, and containers are significantly more resource-efficient (provided all 8 apps can share a compatible host OS)."
        }
      ],
      finalAnswer: "VMs = 24 GB | Containers = 12 GB | Containers save 12 GB (50% RAM reduction).",
      commonMistakes: [
        "Forgetting to include the 4 GB Host OS in the container total (wrongly writing 8 GB instead of 12 GB).",
        "Multiplying the 4 GB Host OS by 8 containers (containers SHARE one host OS!)."
      ],
      markingTip:
        "Always check whether the total exceeds the physical server's 32 GB cap, and note that VMs remain the right choice if apps require different OSes (e.g., Windows + Linux) or stronger isolation."
    },
    {
      id: "cc-w7",
      kind: "numerical",
      difficulty: "hard",
      lectureId: "lec-9",
      source: "CC - Lecture 9.pdf (Examples on Slides 10–15 & 19–20)",
      title: "Microservices Scaling, Parallel Development & Password Brute-Force Math",
      statement:
        "(a) An online shopping app has 6 microservices (0.5 GB RAM per instance). On Black Friday, Product Catalog needs 10 instances while the other 5 services need 1 instance each. Find total RAM. (b) Four teams each take 3 weeks to build an independent microservice: compare sequential vs. parallel time. (c) Compare worst-case brute-force time at $10^9$ guesses/sec for Password A (`Fred123`, length 7, 62 chars) vs. Password B (`?GZzWon>n9A2`, length 12, 94 chars).",
      prerequisites: [
        "Independent scaling scales ONLY high-demand microservices",
        "Password search space $= C^L$ where $C$ = character set size and $L$ = length",
        "Seconds per year $= 60 \\times 60 \\times 24 \\times 365 = 31{,}536{,}000$"
      ],
      steps: [
        {
          label: "Step 1: Black Friday selective microservice scaling",
          content:
            "Product Catalog $= 10 \\times 0.5 = 5\\text{ GB}$.\nOther 5 services $= 5 \\times 1 \\times 0.5 = 2.5\\text{ GB}$.\n$$\\text{Total RAM} = 5 + 2.5 = 7.5\\text{ GB}$$"
        },
        {
          label: "Step 2: Sequential vs. Parallel development time",
          content:
            "Sequential $= 4 \\times 3 = 12\\text{ weeks}$; Parallel $= 3\\text{ weeks}$.\n$$\\text{Time saved} = 12 - 3 = 9\\text{ weeks}, \\quad \\%\\ \\text{Saved} = \\frac{9}{12} \\times 100\\% = 75\\%$$"
        },
        {
          label: "Step 3: Password A brute-force combinations & worst-case time",
          content:
            "$$\\text{Combinations}_A = 62^7 \\approx 3.52 \\times 10^{12}\\text{ (3.52 trillion)}$$\n$$\\text{Time}_A = \\frac{3.52 \\times 10^{12}}{10^9} = 3{,}520\\text{ seconds} \\approx 58.7 \\approx 59\\text{ minutes}$$"
        },
        {
          label: "Step 4: Password B brute-force combinations & worst-case time",
          content:
            "$$\\text{Combinations}_B = 94^{12} \\approx 4.76 \\times 10^{23}$$\n$$\\text{Time}_B = \\frac{4.76 \\times 10^{23}}{10^9 \\times 60 \\times 60 \\times 24 \\times 365} \\approx 15.1\\text{ million years}$$"
        }
      ],
      finalAnswer:
        "(a) 7.5 GB RAM | (b) 3 wks parallel vs. 12 wks sequential (9 wks / 75% saved) | (c) Password A ~59 min vs. Password B ~15.1 million years.",
      commonMistakes: [
        "Scaling all 6 microservices to 10 instances (wrongly giving 30 GB instead of 7.5 GB).",
        "Writing $7^{62}$ instead of $62^7$ (base is alphabet size $C$, exponent is length $L$!)."
      ],
      markingTip:
        "For password math, double-check base vs. exponent ($C^L$, not $L^C$) and convert huge seconds into years using $365 \\times 24 \\times 3600 = 3.1536 \\times 10^7\\text{ s/yr}$."
    },
    {
      id: "cc-w8",
      kind: "numerical",
      difficulty: "hard",
      lectureId: "lec-10",
      source: "CC - Lecture 10.pdf (Slides 4, 11, and 16)",
      title: "Cloud Security Calculations: DoS Server Load, Annual Risk Loss & Defense in Depth",
      statement:
        "(a) A server handles max 1,000 req/s and gets 200 legit + 50,000 malicious req/s; a firewall blocks 99% of malicious traffic. Find final server load %. (b) Four risks have (likelihood, impact): Misconfig (40%, USD 100k), Poor Access (30%, USD 150k), Insecure APIs (20%, USD 200k), System Vulns (10%, USD 200k). Find total expected annual loss and net saving of a USD 20k tool cutting loss by USD 50k. (c) 10,000 attacks hit 3 independent layers blocking 90%, 80%, and 70% respectively. Find remaining attacks and overall block %.",
      prerequisites: [
        "Server load $= \\frac{\\text{Legitimate} + \\text{Remaining Malicious}}{\\text{Capacity}} \\times 100\\%$",
        "Expected Annual Loss $= \\sum (\\text{Likelihood}_i \\times \\text{Impact}_i)$",
        "Cascaded Defense in Depth: each layer acts on attacks remaining from the previous layer"
      ],
      steps: [
        {
          label: "Step 1: DoS mitigation & server load (Slide 4)",
          content:
            "Blocked malicious $= 50{,}000 \\times 0.99 = 49{,}500$; Remaining malicious $= 50{,}000 - 49{,}500 = 500\\text{ req/s}$.\nTotal remaining $= 200 + 500 = 700\\text{ req/s}$.\n$$\\text{Server Load} = \\frac{700}{1{,}000} \\times 100\\% = 70\\%$$"
        },
        {
          label: "Step 2: Expected annual loss & net security saving (Slide 11)",
          content:
            "Misconfig: $0.40 \\times 100{,}000 = 40{,}000$; Poor Access: $0.30 \\times 150{,}000 = 45{,}000$; Insecure APIs: $0.20 \\times 200{,}000 = 40{,}000$; System Vulns: $0.10 \\times 200{,}000 = 20{,}000$.\nTotal EAL $= 40{,}000 + 45{,}000 + 40{,}000 + 20{,}000 = \\text{USD } 145{,}000$.\nNet Annual Saving $= 50{,}000 - 20{,}000 = \\text{USD } 30{,}000$."
        },
        {
          label: "Step 3: Defense in Depth layer-by-layer attenuation (Slide 16)",
          content:
            "Layer 1 (Firewall, 90%): blocks $9{,}000 \\implies 1{,}000$ remain.\nLayer 2 (IDS/IPS, 80%): blocks $1{,}000 \\times 0.80 = 800 \\implies 200$ remain.\nLayer 3 (Antivirus/Security, 70%): blocks $200 \\times 0.70 = 140 \\implies 60$ remain."
        },
        {
          label: "Step 4: Total blocked attacks & overall blocking percentage",
          content:
            "Total blocked $= 10{,}000 - 60 = 9{,}940$ attacks.\n$$\\text{Overall Blocking \\%} = \\frac{9{,}940}{10{,}000} \\times 100\\% = 99.4\\%$$\n(Shortcut check: $1 - (0.10)(0.20)(0.30) = 1 - 0.006 = 0.994 = 99.4\\%$.)"
        }
      ],
      finalAnswer:
        "(a) 70% server load | (b) Total EAL = USD 145,000; Net saving = USD 30,000 | (c) 60 attacks remain; 9,940 blocked (99.4%).",
      commonMistakes: [
        "Applying the 99% firewall block to the 200 legitimate requests as well (the firewall blocks malicious traffic only).",
        "Applying 80% and 70% to the original 10,000 attacks instead of the remaining attacks after each preceding layer."
      ],
      markingTip:
        "Show the exact remaining count after every layer ($10{,}000 \\to 1{,}000 \\to 200 \\to 60$) and cross-check with $1 - (1-b_1)(1-b_2)(1-b_3)$."
    }
  ],
  mcqs: [
    // ==================== SHEET 1 — PAST QUESTIONS (15 MCQs) ====================
    {
      id: "cc-q1",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "past",
      source: "sheet1answers_cloud.pdf (Q1)",
      question: "............... are the physical foundation of cloud computing.",
      options: ["Data centers", "Servers", "Physical computers", "Virtual computers"],
      answerIndex: 0,
      explanation:
        "Lecture 1 Slide 23 explicitly states: 'Data centers are the physical foundation of cloud computing. They contain and manage the hardware that makes cloud services possible.'"
    },
    {
      id: "cc-q2",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "past",
      source: "sheet1answers_cloud.pdf (Q2)",
      question: ".......... is information about the data, used to help manage and reassemble packets.",
      options: ["Network adapters", "Metadata", "Packet", "Routers"],
      answerIndex: 1,
      explanation:
        "Metadata is information about the data embedded in each packet so the destination network adapter can determine the right order and reassemble the original file."
    },
    {
      id: "cc-q3",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "past",
      source: "sheet1answers_cloud.pdf (Q3)",
      question: ".......... divides data into packets at the source and reassembles them at the destination.",
      options: ["Network adapters", "Metadata", "Packet", "Routers"],
      answerIndex: 0,
      explanation:
        "Network adapters break large files into packets at the source and use metadata to reconstruct the file at the destination."
    },
    {
      id: "cc-q4",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "past",
      source: "sheet1answers_cloud.pdf (Q4)",
      question: "What is the correct order of cloud evolution?",
      options: [
        "Early servers < Server farms < Cloud computing",
        "Server farms < Early servers < Cloud computing",
        "Early servers < Cloud computing < Server farms"
      ],
      answerIndex: 0,
      explanation:
        "Cloud computing evolved chronologically: Early servers -> Server farms -> Cloud computing (specialized interconnected servers)."
    },
    {
      id: "cc-q5",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "past",
      source: "sheet1answers_cloud.pdf (Q5)",
      question: "What is the cloud technology of a chatbot interacting with the customer?",
      options: ["Real-Time Cloud Services", "Speech Recognition", "Image Recognition", "AI / NLP"],
      answerIndex: 3,
      explanation:
        "In Lecture 1's cloud customer-support scenario (Slides 18–19), a cloud-based chatbot uses AI / NLP to troubleshoot with the customer."
    },
    {
      id: "cc-q6",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "past",
      source: "sheet1answers_cloud.pdf (Q6)",
      question: "What is the cloud technology of converting voice to text?",
      options: ["Real-Time Cloud Services", "Speech Recognition", "Image Recognition", "AI / NLP"],
      answerIndex: 1,
      explanation:
        "Speech Recognition (speech-to-text) converts the customer's spoken description into text in real time."
    },
    {
      id: "cc-q7",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "past",
      source: "sheet1answers_cloud.pdf (Q7)",
      question: "................ is a specialized facility that houses and manages computer systems and related equipment.",
      options: ["Physical computers", "Virtual computers", "A data center", "Storage systems"],
      answerIndex: 2,
      explanation:
        "A data center is a specialized facility housing servers, networking equipment, storage systems, and telecommunications equipment."
    },
    {
      id: "cc-q8",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "past",
      source: "sheet1answers_cloud.pdf (Q8)",
      question: "What is the cloud technology of providing technician arrival updates?",
      options: ["Real-Time Cloud Services", "Speech Recognition", "Image Recognition", "AI / NLP"],
      answerIndex: 0,
      explanation:
        "Real-Time Cloud Services provide live technician arrival updates to the customer (Lecture 1 Slide 19)."
    },
    {
      id: "cc-q9",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "past",
      source: "sheet1answers_cloud.pdf (Q9)",
      question: ".......... provides the cloud services and applications that users interact with and access.",
      options: ["Management Software", "Service Software", "Physical Computers", "Virtual Computers"],
      answerIndex: 1,
      explanation:
        "Service Software delivers the user-facing cloud services and applications, whereas Management Software is used by administrators."
    },
    {
      id: "cc-q10",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "past",
      source: "sheet1answers_cloud.pdf (Q10)",
      question: ".......... connect the computers and move data between systems.",
      options: ["Virtual computers", "Networking devices", "Management software", "Service software"],
      answerIndex: 1,
      explanation:
        "Networking devices (high-performance networking hardware and software) connect computers and move data quickly and accurately across systems."
    },
    {
      id: "cc-q11",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "past",
      source: "sheet1answers_cloud.pdf (Q11)",
      question: "............. interact mainly with the service software, while ............ use management software to control the underlying infrastructure.",
      options: ["Administrators – Users", "Programmers – Users", "Users – Administrators"],
      answerIndex: 2,
      explanation:
        "Users interact mainly with Service Software, while Administrators use Management Software to monitor, provision, and secure the underlying infrastructure."
    },
    {
      id: "cc-q12",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "past",
      source: "sheet1answers_cloud.pdf (Q12)",
      question: "The physical hardware is stored and managed inside ............. .",
      options: ["Servers", "Routers", "Data centers", "Companies"],
      answerIndex: 2,
      explanation:
        "All cloud systems start with physical hardware stored and managed inside data centers (Lecture 1 Slide 22)."
    },
    {
      id: "cc-q13",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "past",
      source: "sheet1answers_cloud.pdf (Q13)",
      question: "Which of the following is a component of a data center?",
      options: ["Environmental Controls", "Physical computers", "Networking devices", "Service software"],
      answerIndex: 0,
      explanation:
        "Data center makeup includes Environmental Controls, Physical Security, Storage Systems, Network Connectivity, and Redundancy & Disaster Recovery (the other options are from the 5 cloud components list)."
    },
    {
      id: "cc-q14",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "past",
      source: "sheet1answers_cloud.pdf (Q14)",
      question: "........ is information that travels through the network, such as messages, emails, and video.",
      options: ["Data", "Network Protocols", "Wireless Signals", "Network Adapters"],
      answerIndex: 0,
      explanation:
        "Data is the information traveling across the network (analogous to vehicles on a road network)."
    },
    {
      id: "cc-q15",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "past",
      source: "sheet1answers_cloud.pdf (Q15)",
      question: "............ is the interface between a device and the network; it allows devices to send and receive data.",
      options: ["Data", "Network Protocols", "Wireless Signals", "Network Adapters"],
      answerIndex: 3,
      explanation:
        "Network Adapters serve as the interface between a device and the network (analogous to tires on a road)."
    },

    // ==================== SHEET 2 — PAST QUESTIONS (15 MCQs) ====================
    {
      id: "cc-q16",
      lectureId: "lec-2",
      difficulty: "easy",
      origin: "past",
      source: "Cloud Computing Sheet 2 with answers.pdf (Q1)",
      question: "What does distributed computing mean?",
      options: [
        "Using only one computer for all tasks",
        "Moving computing functions and resources across multiple connected computers",
        "Storing data only on a personal computer",
        "Using computers without networking"
      ],
      answerIndex: 1,
      explanation:
        "Distributed computing spreads processing, storage, and networking across multiple connected computers instead of relying on one standalone machine."
    },
    {
      id: "cc-q17",
      lectureId: "lec-2",
      difficulty: "easy",
      origin: "past",
      source: "Cloud Computing Sheet 2 with answers.pdf (Q2)",
      question: "What is scalability?",
      options: [
        "The ability to increase or decrease computing resources according to need",
        "The ability to permanently increase hardware",
        "The ability to remove networking",
        "The ability to store data on one computer"
      ],
      answerIndex: 0,
      explanation:
        "Scalability is the ability to scale computing power and storage up or down dynamically based on current demand."
    },
    {
      id: "cc-q18",
      lectureId: "lec-2",
      difficulty: "easy",
      origin: "past",
      source: "Cloud Computing Sheet 2 with answers.pdf (Q3)",
      question: "Why is cloud computing scalable?",
      options: [
        "Because it uses only one powerful computer",
        "Because resources are distributed across many computers",
        "Because users cannot change resources",
        "Because cloud storage is fixed"
      ],
      answerIndex: 1,
      explanation:
        "Cloud computing is scalable because its resources are distributed across many interconnected computers rather than fixed to one machine."
    },
    {
      id: "cc-q19",
      lectureId: "lec-2",
      difficulty: "easy",
      origin: "past",
      source: "Cloud Computing Sheet 2 with answers.pdf (Q4)",
      question: "What may happen when more processing power is needed on a traditional computer?",
      options: [
        "The user may need to replace the CPU",
        "The computer automatically creates a VM",
        "The computer automatically uses the cloud",
        "The hard disk disappears"
      ],
      answerIndex: 0,
      explanation:
        "Traditional computers are limited by fixed physical hardware; adding processing power may require physically replacing the CPU (risking overbuying)."
    },
    {
      id: "cc-q20",
      lectureId: "lec-2",
      difficulty: "easy",
      origin: "past",
      source: "Cloud Computing Sheet 2 with answers.pdf (Q5)",
      question: "What does availability mean in cloud computing?",
      options: [
        "Data is available only from one device",
        "Resources cannot be shared",
        "Data can only be accessed offline",
        "Data and computing resources are accessible whenever and wherever needed"
      ],
      answerIndex: 3,
      explanation:
        "Availability means data and computing resources remain accessible anytime and anywhere with an Internet connection."
    },
    {
      id: "cc-q21",
      lectureId: "lec-2",
      difficulty: "easy",
      origin: "past",
      source: "Cloud Computing Sheet 2 with answers.pdf (Q6)",
      question: "What is one advantage of cloud storage related to availability?",
      options: [
        "Files can only be accessed from a laptop",
        "Files must always be stored locally",
        "Files can be accessed from different devices with an Internet connection",
        "Files cannot be shared"
      ],
      answerIndex: 2,
      explanation:
        "Cloud storage allows accessing the exact same files from laptops, smartphones, or office computers anywhere via the Internet."
    },
    {
      id: "cc-q22",
      lectureId: "lec-2",
      difficulty: "easy",
      origin: "past",
      source: "Cloud Computing Sheet 2 with answers.pdf (Q7)",
      question: "What does resilience mean?",
      options: [
        "The ability of a system to continue working even when some hardware fails",
        "The ability to increase storage only",
        "The ability to reduce Internet speed",
        "The ability to remove backup systems"
      ],
      answerIndex: 0,
      explanation:
        "Resilience is a system's ability to continue operating smoothly even when underlying hardware components fail."
    },
    {
      id: "cc-q23",
      lectureId: "lec-2",
      difficulty: "easy",
      origin: "past",
      source: "Cloud Computing Sheet 2 with answers.pdf (Q8)",
      question: "What happens in cloud computing when one machine fails?",
      options: [
        "The entire cloud always stops",
        "All data is deleted",
        "The Internet is disconnected",
        "Another machine can take over its function"
      ],
      answerIndex: 3,
      explanation:
        "Cloud computing uses multiple machines and replicated data so another machine seamlessly takes over when one fails."
    },
    {
      id: "cc-q24",
      lectureId: "lec-2",
      difficulty: "easy",
      origin: "past",
      source: "Cloud Computing Sheet 2 with answers.pdf (Q9)",
      question: "Which of the following is a benefit of cloud computing for users?",
      options: ["Convenience", "Cost Savings", "Flexibility", "All of the above"],
      answerIndex: 3,
      explanation:
        "The five user benefits listed in Lecture 2 Slide 10 are Convenience, Cost Savings, Flexibility, Reliability, and Security."
    },
    {
      id: "cc-q25",
      lectureId: "lec-2",
      difficulty: "easy",
      origin: "past",
      source: "Cloud Computing Sheet 2 with answers.pdf (Q10)",
      question: "What is a Virtual Machine (VM)?",
      options: [
        "A physical network device",
        "A software-based computer running on a physical computer",
        "A type of storage cable",
        "A network protocol"
      ],
      answerIndex: 1,
      explanation:
        "A Virtual Machine is a software-based computer running its own OS and apps on top of a physical server."
    },
    {
      id: "cc-q26",
      lectureId: "lec-2",
      difficulty: "medium",
      origin: "past",
      source: "Cloud Computing Sheet 2 with answers.pdf (Q11)",
      question: "........... allows developers to run application code without managing the underlying servers.",
      options: ["Hardware Virtualization", "Network Virtualization", "Serverless Computing", "None of above"],
      answerIndex: 2,
      explanation:
        "Serverless computing allocates resources only when code runs and abstracts away all server management so businesses don't pay for idle capacity."
    },
    {
      id: "cc-q27",
      lectureId: "lec-2",
      difficulty: "medium",
      origin: "past",
      source: "Cloud Computing Sheet 2 with answers.pdf (Q12)",
      question: "........... creates a Virtual Machine (VM) that runs inside a physical server.",
      options: ["Hardware Virtualization", "Network Virtualization", "Serverless Computing", "None of them"],
      answerIndex: 0,
      explanation:
        "Hardware Virtualization creates VMs inside a physical server (and modern systems also support nested virtualization — a VM inside a VM)."
    },
    {
      id: "cc-q28",
      lectureId: "lec-2",
      difficulty: "medium",
      origin: "past",
      source: "Cloud Computing Sheet 2 with answers.pdf (Q13)",
      question: "What does Edge Computing do?",
      options: [
        "Processes data closer to where it is generated",
        "Sends all data to a centralized data center first",
        "Eliminates networking",
        "Replaces all cloud services"
      ],
      answerIndex: 0,
      explanation:
        "Edge computing processes data near its generation point to reduce latency and improve performance for real-time applications."
    },
    {
      id: "cc-q29",
      lectureId: "lec-2",
      difficulty: "easy",
      origin: "past",
      source: "Cloud Computing Sheet 2 with answers.pdf (Q14)",
      question: "What does SSO stand for?",
      options: ["Single Storage Operation", "Single Sign-On", "Secure Server Operation", "System Software Online"],
      answerIndex: 1,
      explanation:
        "SSO stands for Single Sign-On, allowing a user to access multiple cloud applications and services using one cloud account."
    },
    {
      id: "cc-q30",
      lectureId: "lec-2",
      difficulty: "easy",
      origin: "past",
      source: "Cloud Computing Sheet 2 with answers.pdf (Q15)",
      question: "........... uses multiple machines so that if one machine fails, another can take over its functions.",
      options: ["Cloud computing", "Traditional computing", "IPv4", "None of them"],
      answerIndex: 0,
      explanation:
        "Cloud computing distributes workloads across multiple machines to ensure resilience and seamless failover."
    },

    // ==================== PREDICTED EXAM MCQs (22 MCQs — Lectures 2–10) ====================
    {
      id: "cc-q31",
      lectureId: "lec-2",
      difficulty: "medium",
      origin: "predicted",
      source: "CC - Lecture 2.pdf & Sheet 2 T/F #3, #8, #10",
      question: "Which statement about cloud technology advancements is TRUE?",
      options: [
        "Virtualization technology is the backbone of cloud computing.",
        "IPv6 has a limited number of available IP addresses compared to IPv4.",
        "Computer technology is the backbone of cloud computing, and Intent-Based Networking (IBN) automates network configuration from high-level intent.",
        "Containers require the same resources and full OS management as a physical computer or VM."
      ],
      answerIndex: 2,
      explanation:
        "Lecture 2 Slide 15 & Sheet 2 T/F #3 confirm Computer technology is the backbone of cloud computing; IPv6 vastly expands addresses; IBN translates business intent into automated network configs; containers are lightweight."
    },
    {
      id: "cc-q32",
      lectureId: "lec-3",
      difficulty: "easy",
      origin: "predicted",
      source: "CC - Lecture 3.pdf (Slides 4–8)",
      question: "According to the Turing Test criteria presented in Lecture 3, a machine passes if what percentage of human participants cannot distinguish it from a human?",
      options: ["10%", "30%", "50%", "75%"],
      answerIndex: 1,
      explanation:
        "Lecture 3 Slide 4 states a machine passes the Turing Test if 30% of human participants cannot distinguish it from a human during conversation (first achieved in 2014)."
    },
    {
      id: "cc-q33",
      lectureId: "lec-3",
      difficulty: "medium",
      origin: "predicted",
      source: "CC - Lecture 3.pdf (Slides 14–18)",
      question: "Which cloud service model is best represented by the analogy of 'renting a fully equipped kitchen so you can focus purely on cooking'?",
      options: [
        "Infrastructure as a Service (IaaS)",
        "Platform as a Service (PaaS)",
        "Software as a Service (SaaS)",
        "Database as a Service (DBaaS)"
      ],
      answerIndex: 1,
      explanation:
        "PaaS is like renting a fully equipped kitchen (focus on coding/cooking). IaaS is renting an empty kitchen with utilities; SaaS is renting a car; DBaaS is renting a fully managed storage facility."
    },
    {
      id: "cc-q34",
      lectureId: "lec-3",
      difficulty: "medium",
      origin: "predicted",
      source: "CC - Lecture 3.pdf (Slide 12)",
      question: "In MIT's IoT 'slot-based intersection' concept, how does the elected leader vehicle control traffic flow?",
      options: [
        "It assigns green-light priority to its own lane first and stops perpendicular traffic.",
        "It assigns red-light status to its own direction and gives green-light priority to the perpendicular cross street, then transfers leadership to a perpendicular vehicle.",
        "It communicates with physical traffic lights to speed up their timer.",
        "It stops all vehicles in every direction until the cloud assigns individual slots."
      ],
      answerIndex: 1,
      explanation:
        "Lecture 3 Slide 12 specifies: the leader assigns red-light status to its own direction, grants green-light priority to the perpendicular street, and then transfers leadership to a vehicle in that perpendicular flow."
    },
    {
      id: "cc-q35",
      lectureId: "lec-4",
      difficulty: "easy",
      origin: "predicted",
      source: "CC - Lecture 4.pdf (Slides 6–7)",
      question: "Which IBM Cloud offering provides serverless computing to run applications and functions without managing underlying servers or Kubernetes clusters?",
      options: ["IBM OpenShift", "IBM Cloud Code Engine", "Qiskit", "IBM Watson Discovery"],
      answerIndex: 1,
      explanation:
        "IBM Cloud Code Engine is IBM's serverless computing service. OpenShift is a PaaS built on Kubernetes, Qiskit is an open-source quantum toolkit, and Watson Discovery searches documents."
    },
    {
      id: "cc-q36",
      lectureId: "lec-4",
      difficulty: "medium",
      origin: "predicted",
      source: "CC - Lecture 4.pdf (Slides 9–10)",
      question: "Which AWS service pairing correctly matches streaming data processing and image/video analysis?",
      options: [
        "Amazon S3 and Amazon QuickSight",
        "Amazon Kinesis and Amazon Rekognition",
        "Amazon EMR and Amazon Comprehend",
        "Amazon CloudFront and Amazon Lex"
      ],
      answerIndex: 1,
      explanation:
        "In AWS (Lec 4 Slides 9–10): Kinesis handles streaming data, Rekognition analyzes images/video (EMR = big data, QuickSight = dashboards, Comprehend = text, Lex = chatbots, Kendra = intelligent search, SageMaker = ML models)."
    },
    {
      id: "cc-q37",
      lectureId: "lec-4",
      difficulty: "medium",
      origin: "predicted",
      source: "CC - Lecture 4.pdf (Slides 12–13)",
      question: "Which open-source cloud platform specifically provides IaaS for private and hybrid clouds with compatibility with AWS interfaces?",
      options: ["Nextcloud", "OpenStack", "OpenShift", "Eucalyptus"],
      answerIndex: 3,
      explanation:
        "Eucalyptus provides IaaS for private and hybrid clouds with AWS interface compatibility. Nextcloud is file storage/collaboration, OpenStack manages cloud infrastructure, and OpenShift is PaaS."
    },
    {
      id: "cc-q38",
      lectureId: "lec-5",
      difficulty: "medium",
      origin: "predicted",
      source: "CC - Lecture 5.pdf (Slides 4–9)",
      question: "An e-commerce campaign unexpectedly goes viral after a celebrity mention, causing traffic to jump 100% in an hour. Which scaling approach is most appropriate?",
      options: [
        "Scheduled vertical scaling based on last month's calendar",
        "Demand-based horizontal scaling (scaling out by adding instances automatically)",
        "Manual hardware CPU replacement on a single server",
        "Fixed peak provisioning of maximum instances 24/7"
      ],
      answerIndex: 1,
      explanation:
        "Like ABC Media in Lecture 5, unexpected traffic spikes are handled best by demand-based horizontal scaling (scaling out instances automatically when traffic increases and scaling back when it drops)."
    },
    {
      id: "cc-q39",
      lectureId: "lec-5",
      difficulty: "hard",
      origin: "predicted",
      source: "CC - Lecture 5.pdf (Example 3, Slides 15–16)",
      question: "A cloud service guarantees a monthly availability SLA of 99.9% over a 30-day month. What is the maximum allowed downtime?",
      options: [
        "4.32 minutes (0.072 hours)",
        "43.2 minutes (0.72 hours)",
        "72 minutes (1.20 hours)",
        "432 minutes (7.20 hours)"
      ],
      answerIndex: 1,
      explanation:
        "30 days = $30 \\times 24 \\times 60 = 43{,}200$ minutes. Allowed downtime $= 43{,}200 \\times (1 - 0.999) = 43.2$ minutes $= 43.2 / 60 = 0.72$ hours."
    },
    {
      id: "cc-q40",
      lectureId: "lec-5",
      difficulty: "hard",
      origin: "predicted",
      source: "CC - Lecture 5.pdf (Example 7, Slides 23–24)",
      question: "Each cloud server handles 500 requests/hour and expected demand is 3,200 requests/hour. What is the minimum number of servers required, and what is the utilization if 8 servers are deployed?",
      options: [
        "6 servers; 75% utilization",
        "7 servers; 80% utilization",
        "7 servers; 85% utilization",
        "8 servers; 80% utilization"
      ],
      answerIndex: 1,
      explanation:
        "Minimum servers $= \\lceil 3{,}200 / 500 \\rceil = \\lceil 6.4 \\rceil = 7$ servers. With 8 servers, total capacity $= 8 \\times 500 = 4{,}000$ req/hr, so utilization $= (3{,}200 / 4{,}000) \\times 100\\% = 80\\%$."
    },
    {
      id: "cc-q41",
      lectureId: "lec-6",
      difficulty: "hard",
      origin: "predicted",
      source: "CC - Lecture 6.pdf (Example 1, Slides 2–3)",
      question: "A cloud service runs on 3 independent redundant servers where any 1 working server keeps the service online. If each server has a 0.04 probability of failure, what is the probability the service remains available?",
      options: ["88.4736%", "96.0000%", "99.8400%", "99.9936%"],
      answerIndex: 3,
      explanation:
        "The service fails only if all 3 fail: $P(\\text{all fail}) = 0.04^3 = 0.000064$, so $P(\\text{available}) = 1 - 0.000064 = 0.999936 = 99.9936\\%$."
    },
    {
      id: "cc-q42",
      lectureId: "lec-6",
      difficulty: "hard",
      origin: "predicted",
      source: "CC - Lecture 6.pdf (Example 2, Slides 4–5)",
      question: "A 50 MB file (using binary units, $1\\text{ MB} = 2^{20}\\text{ B}$) is divided into packets carrying 1,000 bytes of payload each. How many packets are required?",
      options: ["50,000 packets", "52,428 packets", "52,429 packets", "52,430 packets"],
      answerIndex: 2,
      explanation:
        "$50 \\times 1{,}048{,}576 = 52{,}428{,}800$ bytes. Dividing by 1,000 gives $52{,}428.8$, which rounds up via ceiling to $\\lceil 52{,}428.8 \\rceil = 52{,}429$ packets."
    },
    {
      id: "cc-q43",
      lectureId: "lec-6",
      difficulty: "hard",
      origin: "predicted",
      source: "CC - Lecture 6.pdf (Example 3, Slides 6–7)",
      question: "A smart-city deployment has 500 IoT sensors each generating 2 MB/day with no compression. How much total data is generated over 30 days in binary GB ($1\\text{ GB} = 2^{30}\\text{ B}$)?",
      options: ["28.61 GB", "29.30 GB", "30.00 GB", "31.46 GB"],
      answerIndex: 1,
      explanation:
        "Total MB $= 500 \\times 2 \\times 30 = 30{,}000$ MB. Converting to binary GB: $30{,}000 / 1{,}024 \\approx 29.30$ GB (exact bytes: $31{,}457{,}280{,}000 / 1{,}073{,}741{,}824 \\approx 29.30$ GB)."
    },
    {
      id: "cc-q44",
      lectureId: "lec-7",
      difficulty: "medium",
      origin: "predicted",
      source: "CC - Lecture 7.pdf (Slides 6–8)",
      question: "Which cloud storage model uses multiple public cloud providers specifically to avoid vendor lock-in?",
      options: ["Public Cloud Storage", "Private Cloud Storage", "Hybrid Cloud Storage", "Multi-Cloud Storage"],
      answerIndex: 3,
      explanation:
        "Multi-Cloud Storage uses multiple public cloud providers to avoid dependence on a single provider (vendor lock-in), while Hybrid combines private and public cloud."
    },
    {
      id: "cc-q45",
      lectureId: "lec-7",
      difficulty: "medium",
      origin: "predicted",
      source: "CC - Lecture 7.pdf (Slides 9–10)",
      question: "In the four-layer Virtual Network architecture, which layer contains virtual routers, virtual switches, firewalls, DHCP, and DNS services?",
      options: [
        "Hardware Layer",
        "Network Virtualization Layer",
        "Virtual Network Layer",
        "Applications and Services Layer"
      ],
      answerIndex: 2,
      explanation:
        "The Virtual Network Layer provides virtual routers, switches, firewalls, DHCP, and DNS; the Network Virtualization Layer creates/manages the virtual networks above physical hardware."
    },
    {
      id: "cc-q46",
      lectureId: "lec-7",
      difficulty: "hard",
      origin: "predicted",
      source: "CC - Lecture 7.pdf (Example 5, Slides 19–20)",
      question: "A cloud virtual network `192.168.10.0/24` must be divided into 4 subnets, each supporting at least 50 VMs. What are the new prefix and usable hosts per subnet?",
      options: [
        "/25 with 126 usable hosts per subnet",
        "/26 with 62 usable hosts per subnet",
        "/26 with 64 usable hosts per subnet",
        "/27 with 30 usable hosts per subnet"
      ],
      answerIndex: 1,
      explanation:
        "$2^5 - 2 = 30 < 50$, while $2^6 - 2 = 62 \\ge 50$, so 6 host bits are required. New prefix $= 32 - 6 = /26$, giving $2^2 = 4$ subnets and 62 usable hosts per subnet."
    },
    {
      id: "cc-q47",
      lectureId: "lec-8",
      difficulty: "medium",
      origin: "predicted",
      source: "CC - Lecture 8.pdf (Slides 4–7)",
      question: "A company needs to run both Windows and Linux workloads on the same physical server with strong isolation between environments. Which technology should it choose?",
      options: [
        "Containers, because they virtualize hardware directly",
        "Virtual Machines (VMs), because each VM runs its own guest OS with stronger isolation",
        "Podman Pods, because they are rootless",
        "Docker Compose, because it abstracts the physical CPU"
      ],
      answerIndex: 1,
      explanation:
        "VMs abstract hardware, allow different operating systems (Windows & Linux) on the same host, and provide stronger isolation than containers (which share a single host OS)."
    },
    {
      id: "cc-q48",
      lectureId: "lec-8",
      difficulty: "medium",
      origin: "predicted",
      source: "CC - Lecture 8.pdf (Slides 8–12)",
      question: "Which statement accurately differentiates Docker, Kubernetes, and Podman?",
      options: [
        "Docker is daemonless and rootless, while Podman requires a central daemon.",
        "A Pod is the smallest deployable unit in Kubernetes, and Podman is daemonless and supports rootless execution.",
        "Kubernetes uses Docker CLI exclusively and cannot perform self-healing.",
        "Podman is an enterprise multi-cluster orchestrator that replaces Kubernetes."
      ],
      answerIndex: 1,
      explanation:
        "In Lecture 8 Slides 9–12: Docker is daemon-based (client-server), Kubernetes uses `kubectl` to orchestrate Clusters of Pods (smallest deployable unit) with self-healing/RBAC, and Podman is daemonless, rootless, and supports Pods."
    },
    {
      id: "cc-q49",
      lectureId: "lec-9",
      difficulty: "medium",
      origin: "predicted",
      source: "CC - Lecture 9.pdf (Slide 6)",
      question: "In the 5-step workflow for deploying microservices with containers, what is the role of Docker Compose?",
      options: [
        "Hosting versioned container images publicly in the cloud",
        "Testing the container image locally to verify interactions with other services",
        "Replacing APIs between Payment and Order Fulfillment microservices",
        "Managing production clusters across hundreds of servers"
      ],
      answerIndex: 1,
      explanation:
        "Step 3 of Lecture 9 Slide 6 uses Docker Compose to test the container image locally and ensure proper interaction with other microservices before publishing to a registry and deploying via Kubernetes/Swarm."
    },
    {
      id: "cc-q50",
      lectureId: "lec-9",
      difficulty: "hard",
      origin: "predicted",
      source: "CC - Lecture 9.pdf (Slides 16–20)",
      question: "In Lecture 9's security analysis, what is a 'Front Door Identity', and roughly how long does a worst-case brute-force attack at $10^9$ guesses/sec take against a 7-character password from a 62-character set (`Fred123`)?",
      options: [
        "A biometric retina scan; approximately 15.1 million years",
        "A username and password digital identity; approximately 59 minutes ($3{,}520$ seconds)",
        "An API encryption token; approximately 12 hours",
        "A two-factor SMS code; approximately 7 seconds"
      ],
      answerIndex: 1,
      explanation:
        "Usernames and passwords form a 'Front Door Identity'. With $62^7 \\approx 3.52 \\times 10^{12}$ combinations at $10^9$ guesses/sec, worst-case time is $3{,}520$ seconds $\\approx 59$ minutes."
    },
    {
      id: "cc-q51",
      lectureId: "lec-10",
      difficulty: "medium",
      origin: "predicted",
      source: "CC - Lecture 10.pdf (Slides 2–6)",
      question: "Which security mechanism detects unusual user behavior patterns (such as a credit card suddenly used in another country), and which standard specifically protects credit card information?",
      options: [
        "Encryption at Rest; HIPAA",
        "Heuristics (Behavior Analysis); PCI DSS",
        "Encryption in Transit; HIPAA",
        "Patching and Updating; CIA Triad"
      ],
      answerIndex: 1,
      explanation:
        "Heuristics analyze behavior patterns to flag anomalies (e.g., foreign credit card transaction), and PCI DSS protects credit card data (HIPAA protects US health information)."
    },
    {
      id: "cc-q52",
      lectureId: "lec-10",
      difficulty: "hard",
      origin: "predicted",
      source: "CC - Lecture 10.pdf (Slide 16)",
      question: "Under Defense in Depth, 10,000 malicious requests hit three independent layers blocking 90% (Firewall), 80% (IDS/IPS), and 70% (Antivirus) of incoming attacks respectively. How many malicious requests reach the cloud system, and what is the overall blocking percentage?",
      options: [
        "0 requests; 100% blocked",
        "60 requests; 99.4% blocked",
        "600 requests; 94.0% blocked",
        "200 requests; 98.0% blocked"
      ],
      answerIndex: 1,
      explanation:
        "Firewall leaves $10{,}000 \\times 0.10 = 1{,}000$; IDS/IPS leaves $1{,}000 \\times 0.20 = 200$; Antivirus leaves $200 \\times 0.30 = 60$. Blocked $= 9{,}940 / 10{,}000 = 99.4\\%$."
    }
,
    {
      "id": "cc-q53",
      "lectureId": "lec-3",
      "difficulty": "easy",
      "origin": "predicted",
      "source": "CC - Lecture 3.pdf (Slide 4)",
      "question": "According to the Turing Test defined in Lecture 3, a machine passes if what percentage of human evaluators cannot distinguish it from a human — and in what year was it first passed?",
      "options": [
        "30% of humans; 2014",
        "50% of humans; 2018",
        "70% of humans; 2012",
        "25% of humans; 2020"
      ],
      "answerIndex": 0,
      "explanation": "CC - Lecture 3, Slide 4 states the Turing Test threshold is 30% of humans unable to tell machine from human, first passed in 2014."
    },
    {
      "id": "cc-q54",
      "lectureId": "lec-3",
      "difficulty": "easy",
      "origin": "predicted",
      "source": "CC - Lecture 3.pdf (Slide 9)",
      "question": "Which three core elements connect physical devices in the Internet of Things (IoT)?",
      "options": [
        "Sensors, software, and network connectivity",
        "Hypervisors, pods, and APIs",
        "GPUs, SSDs, and RAID arrays",
        "Biometrics, firewalls, and DNS"
      ],
      "answerIndex": 0,
      "explanation": "CC - Lecture 3, Slide 9 defines IoT as physical devices connected to the Internet via Sensors + Software + Network connectivity."
    },
    {
      "id": "cc-q55",
      "lectureId": "lec-3",
      "difficulty": "medium",
      "origin": "predicted",
      "source": "CC - Lecture 3.pdf (Slide 12)",
      "question": "In the MIT slot-based intersection system (2016), what signal does the elected leader vehicle issue?",
      "options": [
        "RED to its own direction and GREEN to the perpendicular street",
        "GREEN to its own direction and RED to the perpendicular street",
        "YELLOW to all four directions simultaneously",
        "It shuts off all signals and relies on manual traffic police"
      ],
      "answerIndex": 0,
      "explanation": "CC - Lecture 3, Slide 12: the elected leader gives RED to its own lane and GREEN to the perpendicular lane, then transfers leadership."
    },
    {
      "id": "cc-q56",
      "lectureId": "lec-3",
      "difficulty": "easy",
      "origin": "predicted",
      "source": "CC - Lecture 3.pdf (Slides 14–15)",
      "question": "Compared with traditional locally installed software, which statement accurately describes SaaS?",
      "options": [
        "Browser-based access, subscription pricing, automatic updates, and multi-device use",
        "One-time license fee, local installation, and manual patching only",
        "Customer manages virtual servers, operating systems, and storage networks",
        "Requires compiling open-source code inside a local LAMP stack"
      ],
      "answerIndex": 0,
      "explanation": "CC - Lecture 3, Slides 14–15 contrast SaaS (subscription, automatic updates, web/multi-device) with traditional software (one-time fee, local install, manual updates)."
    },
    {
      "id": "cc-q57",
      "lectureId": "lec-3",
      "difficulty": "medium",
      "origin": "predicted",
      "source": "CC - Lecture 3.pdf (Slide 19)",
      "question": "In the multi-stage lab migration example, which cloud service model is used in Stage 2 to run and expand customer applications?",
      "options": [
        "PaaS",
        "IaaS",
        "SaaS",
        "DBaaS"
      ],
      "answerIndex": 0,
      "explanation": "CC - Lecture 3, Slide 19 maps Stage 1 to IaaS + DBaaS (virtual servers/DB), Stage 2 to PaaS (run/expand customer apps), and Stage 3 to SaaS (virtual workstations)."
    },
    {
      "id": "cc-q58",
      "lectureId": "lec-3",
      "difficulty": "medium",
      "origin": "predicted",
      "source": "CC - Lecture 3.pdf (Slides 21–22)",
      "question": "In the software-type analogy from Lecture 3, how do Proprietary and Open-Source software compare?",
      "options": [
        "Proprietary = vegetable farm for profit; Open-Source = community garden governed by its license",
        "Proprietary = free without restrictions; Open-Source = closed binary code",
        "Open-Source software has no licenses or legal rules whatsoever",
        "Proprietary software is always free to modify and redistribute"
      ],
      "answerIndex": 0,
      "explanation": "CC - Lecture 3, Slides 21–22 compare Proprietary software to a for-profit farm and Open-Source software to a community garden (still governed by a license!)."
    },
    {
      "id": "cc-q59",
      "lectureId": "lec-4",
      "difficulty": "easy",
      "origin": "predicted",
      "source": "CC - Lecture 4.pdf (Slide 3)",
      "question": "In the Internet vs. Cloud analogy, what do the Internet and the Cloud each represent?",
      "options": [
        "Internet = highway (connection fabric); Cloud = warehouse (remote compute, storage, apps)",
        "Internet = warehouse; Cloud = highway",
        "Internet = virtual machine; Cloud = network adapter",
        "They are two identical names for the same physical building"
      ],
      "answerIndex": 0,
      "explanation": "CC - Lecture 4, Slide 3 distinguishes the Internet (highway connecting systems) from the Cloud (warehouse hosting remote servers and services)."
    },
    {
      "id": "cc-q60",
      "lectureId": "lec-4",
      "difficulty": "easy",
      "origin": "predicted",
      "source": "CC - Lecture 4.pdf (Slide 7)",
      "question": "Which open-source toolkit is provided for developing quantum programs (qubits) on IBM Quantum?",
      "options": [
        "Qiskit",
        "OpenStack",
        "Kinesis",
        "PlayFab"
      ],
      "answerIndex": 0,
      "explanation": "CC - Lecture 4, Slide 7 identifies Qiskit as IBM Cloud's open-source quantum computing toolkit."
    },
    {
      "id": "cc-q61",
      "lectureId": "lec-4",
      "difficulty": "easy",
      "origin": "predicted",
      "source": "CC - Lecture 4.pdf (Slide 8)",
      "question": "Which statement about Microsoft Azure is TRUE according to Lecture 4?",
      "options": [
        "Azure supports Linux workloads in addition to Microsoft services and offers Azure PlayFab for gaming",
        "Azure only supports Windows Server operating systems",
        "Azure does not integrate with Microsoft 365 or Dynamics 365",
        "Azure is an open-source file-sharing platform built on LAMP"
      ],
      "answerIndex": 0,
      "explanation": "CC - Lecture 4, Slide 8 highlights that Azure supports Linux as well as Windows, integrates with M365/Dynamics 365/Visual Studio, and provides Azure PlayFab for live games."
    },
    {
      "id": "cc-q62",
      "lectureId": "lec-4",
      "difficulty": "medium",
      "origin": "predicted",
      "source": "CC - Lecture 4.pdf (Slide 10)",
      "question": "Which AWS AI service is specifically designed for image and video analysis?",
      "options": [
        "Amazon Rekognition",
        "Amazon Comprehend",
        "Amazon Lex",
        "Amazon Kendra"
      ],
      "answerIndex": 0,
      "explanation": "CC - Lecture 4, Slide 10: Rekognition = image/video, Comprehend = text analysis, Lex = chatbots, Kendra = intelligent search, SageMaker = ML model build/deploy."
    },
    {
      "id": "cc-q63",
      "lectureId": "lec-4",
      "difficulty": "medium",
      "origin": "predicted",
      "source": "CC - Lecture 4.pdf (Slide 13)",
      "question": "Which open-source cloud platform is an AWS-interface-compatible IaaS solution for private and hybrid clouds?",
      "options": [
        "Eucalyptus",
        "Nextcloud",
        "OpenShift",
        "Qiskit"
      ],
      "answerIndex": 0,
      "explanation": "CC - Lecture 4, Slide 13 maps Eucalyptus = private/hybrid IaaS (AWS-compatible), OpenShift = PaaS, OpenStack = infra management, Nextcloud = file storage/collaboration."
    },
    {
      "id": "cc-q64",
      "lectureId": "lec-4",
      "difficulty": "easy",
      "origin": "predicted",
      "source": "CC - Lecture 4.pdf (Slide 12)",
      "question": "What does the acronym LAMP stand for in personal open-source cloud setup (e.g., Nextcloud)?",
      "options": [
        "Linux, Apache, MySQL/MariaDB, PHP",
        "Load-balancer, API, Microservice, Pod",
        "Linux, Azure, MongoDB, Python",
        "LAN, ARP, MAC, Protocol"
      ],
      "answerIndex": 0,
      "explanation": "CC - Lecture 4, Slide 12 defines the LAMP stack as Linux (OS) + Apache (web server) + MySQL/MariaDB (database) + PHP (app logic)."
    },
    {
      "id": "cc-q65",
      "lectureId": "lec-5",
      "difficulty": "easy",
      "origin": "predicted",
      "source": "CC - Lecture 5.pdf (Slides 4–5)",
      "question": "Increasing RAM and CPU cores on a SINGLE existing virtual machine is called:",
      "options": [
        "Vertical scaling (scaling up)",
        "Horizontal scaling (scaling out)",
        "Scheduled scaling",
        "Multi-cloud replication"
      ],
      "answerIndex": 0,
      "explanation": "CC - Lecture 5, Slides 4–5: Vertical scaling (up) upgrades one machine ('bigger machine'); Horizontal scaling (out) adds more VM copies ('more machines')."
    },
    {
      "id": "cc-q66",
      "lectureId": "lec-5",
      "difficulty": "easy",
      "origin": "predicted",
      "source": "CC - Lecture 5.pdf (Slides 7–8)",
      "question": "The ABC Media celebrity-news surge case study illustrates which auto-scaling type, and the University Library weekly cycle illustrates which type?",
      "options": [
        "ABC Media = Demand-based; University Library = Scheduled",
        "ABC Media = Scheduled; University Library = Demand-based",
        "Both illustrate vertical scaling only",
        "Both illustrate manual cold backups"
      ],
      "answerIndex": 0,
      "explanation": "CC - Lecture 5, Slides 7–8: ABC Media reacts to unpredictable real-time traffic spikes (demand-based); University Library scales on predictable Mon–Tue/Wed–Fri/weekend schedules."
    },
    {
      "id": "cc-q67",
      "lectureId": "lec-5",
      "difficulty": "medium",
      "origin": "predicted",
      "source": "CC - Lecture 5.pdf (Slides 11–12)",
      "question": "A cloud bill charges 450 CPU-hours at \\$0.08/hr, 800 GB storage at \\$0.12/GB, and 120 GB transfer at \\$0.09/GB. What is the total monthly bill?",
      "options": [
        "\\$142.80",
        "\\$132.00",
        "\\$154.60",
        "\\$98.40"
      ],
      "answerIndex": 0,
      "explanation": "CPU: $450 \\times 0.08 = 36.00$; Storage: $800 \\times 0.12 = 96.00$; Transfer: $120 \\times 0.09 = 10.80$. Total $= 36 + 96 + 10.80 = \\$142.80$ (CC - Lecture 5, Slides 11–12)."
    },
    {
      "id": "cc-q68",
      "lectureId": "lec-5",
      "difficulty": "medium",
      "origin": "predicted",
      "source": "CC - Lecture 5.pdf (Slides 17–18)",
      "question": "In a 30-day month (720 hours), a cloud service experiences 6 hours of downtime. What is its actual availability?",
      "options": [
        "99.17%",
        "99.90%",
        "98.50%",
        "99.60%"
      ],
      "answerIndex": 0,
      "explanation": "Actual uptime $= 720 - 6 = 714$ hours. Availability $= \\frac{714}{720} \\times 100\\% = 99.1667\\% \\approx 99.17\\%$ (CC - Lecture 5, Slides 17–18)."
    },
    {
      "id": "cc-q69",
      "lectureId": "lec-5",
      "difficulty": "hard",
      "origin": "predicted",
      "source": "CC - Lecture 5.pdf (Slides 21–22)",
      "question": "Fixed provisioning costs \\$43.20/day while auto-scaling drops the daily bill to \\$24.00. What percentage cost saving does auto-scaling achieve (using the fixed baseline denominator)?",
      "options": [
        "44.44%",
        "80.00%",
        "19.20%",
        "55.56%"
      ],
      "answerIndex": 0,
      "explanation": "Savings $= 43.20 - 24.00 = 19.20$. Percentage $= \\frac{19.20}{43.20} \\times 100\\% = 44.44\\%$ (CC - Lecture 5, Slides 21–22)."
    },
    {
      "id": "cc-q70",
      "lectureId": "lec-5",
      "difficulty": "medium",
      "origin": "predicted",
      "source": "CC - Lecture 5.pdf (Slides 23–24)",
      "question": "Peak demand is 3,200 requests/sec and each server handles 500 requests/sec. What is the minimum number of servers needed, and what is the utilization if 8 servers are deployed?",
      "options": [
        "7 servers minimum; 80% utilization with 8 servers",
        "6 servers minimum; 80% utilization with 8 servers",
        "7 servers minimum; 91% utilization with 8 servers",
        "8 servers minimum; 100% utilization with 8 servers"
      ],
      "answerIndex": 0,
      "explanation": "Minimum $= \\lceil 3200 / 500 \\rceil = \\lceil 6.4 \\rceil = 7$ servers. With 8 servers, capacity $= 4{,}000$, utilization $= 3200 / 4000 = 80\\%$ (CC - Lecture 5, Slides 23–24)."
    },
    {
      "id": "cc-q71",
      "lectureId": "lec-6",
      "difficulty": "medium",
      "origin": "predicted",
      "source": "CC - Lecture 6.pdf (Slides 2–3)",
      "question": "A cloud system uses 2 independent redundant servers, each with a failure probability of 0.05 (any one working server keeps the system up). What is the system availability?",
      "options": [
        "99.75%",
        "90.25%",
        "95.00%",
        "99.95%"
      ],
      "answerIndex": 0,
      "explanation": "Both must fail: $P(\\text{all fail}) = 0.05^2 = 0.0025$. Availability $= 1 - 0.0025 = 0.9975 = 99.75\\%$ (never compute $0.95^2 = 90.25\\%$, which is series!)."
    },
    {
      "id": "cc-q72",
      "lectureId": "lec-6",
      "difficulty": "hard",
      "origin": "predicted",
      "source": "CC - Lecture 6.pdf (Slides 2–3)",
      "question": "A student computes $0.96^3 = 0.884736$ for 3 independent servers with failure probability 0.04 each. What did the student ACTUALLY calculate?",
      "options": [
        "The probability that ALL 3 servers work simultaneously (not at least one)",
        "The exact parallel redundancy availability",
        "The probability that all 3 servers fail together",
        "The expected packet loss rate"
      ],
      "answerIndex": 0,
      "explanation": "$(1 - p)^n = 0.96^3$ is the probability ALL 3 work simultaneously (series reliability). Parallel availability is $1 - p^n = 1 - 0.04^3 = 99.9936\\%$."
    },
    {
      "id": "cc-q73",
      "lectureId": "lec-6",
      "difficulty": "hard",
      "origin": "predicted",
      "source": "CC - Lecture 6.pdf (Slides 6–7)",
      "question": "500 IoT sensors each generate 2 MB per day for 30 days (binary units, no compression). How much total storage in binary GB is produced?",
      "options": [
        "29.30 GB",
        "30.00 GB",
        "28.61 GB",
        "31.46 GB"
      ],
      "answerIndex": 0,
      "explanation": "Total MB $= 500 \\times 2 \\times 30 = 30{,}000$ MB. Binary GB $= 30{,}000 / 1{,}024 = 29.296875 \\approx 29.30$ GB (CC - Lecture 6, Slides 6–7)."
    },
    {
      "id": "cc-q74",
      "lectureId": "lec-6",
      "difficulty": "medium",
      "origin": "predicted",
      "source": "CC - Lecture 6.pdf (Slides 4–5)",
      "question": "When converting a file size in binary MB to packet count with 1,000-byte payload, which two rules MUST be applied?",
      "options": [
        "Multiply MB by 1,048,576 (2^20) and round the packet count UP (ceiling)",
        "Multiply MB by 1,000,000 and round down (floor)",
        "Multiply MB by 1,024 and round to the nearest integer",
        "Divide MB by 1,000 without converting to bytes"
      ],
      "answerIndex": 0,
      "explanation": "CC - Lecture 6, Slides 4–5: $1\\text{ MB} = 2^{20} = 1{,}048{,}576$ bytes, and any fractional leftover bytes require an extra packet ($\\lceil \\cdot \\rceil$)."
    },
    {
      "id": "cc-q75",
      "lectureId": "lec-7",
      "difficulty": "easy",
      "origin": "predicted",
      "source": "CC - Lecture 7.pdf (Slide 7)",
      "question": "Which cloud storage deployment model specifically helps organizations avoid VENDOR LOCK-IN?",
      "options": [
        "Multi-Cloud Storage",
        "Private Storage",
        "Public Storage only",
        "Local USB Storage"
      ],
      "answerIndex": 0,
      "explanation": "CC - Lecture 7, Slide 7 explicitly notes Multi-Cloud Storage uses multiple public providers to avoid dependence on one vendor (vendor lock-in)."
    },
    {
      "id": "cc-q76",
      "lectureId": "lec-7",
      "difficulty": "medium",
      "origin": "predicted",
      "source": "CC - Lecture 7.pdf (Slides 9–10)",
      "question": "In the 4-layer virtual network architecture (bottom to top), which order is correct?",
      "options": [
        "Hardware → Network Virtualization → Virtual Network → Applications & Services",
        "Applications → Hardware → Virtual Network → Network Virtualization",
        "Virtual Network → Hardware → Applications → Network Virtualization",
        "Network Virtualization → Applications → Hardware → Virtual Network"
      ],
      "answerIndex": 0,
      "explanation": "CC - Lecture 7, Slides 9–10 stack: 1. Hardware, 2. Network Virtualization, 3. Virtual Network (virtual routers/switches/FW/DHCP/DNS), 4. Applications & Services."
    },
    {
      "id": "cc-q77",
      "lectureId": "lec-7",
      "difficulty": "hard",
      "origin": "predicted",
      "source": "CC - Lecture 7.pdf (Slides 11–12)",
      "question": "A host has 32 CPU cores, 128 GB RAM, and 2 TB (2,048 GB) disk. Each VM requires 4 cores, 12 GB RAM, and 200 GB disk. What is the maximum number of VMs, and which resource is the bottleneck?",
      "options": [
        "8 VMs; CPU is the bottleneck",
        "10 VMs; RAM is the bottleneck",
        "10 VMs; Disk is the bottleneck",
        "9 VMs; RAM is the bottleneck"
      ],
      "answerIndex": 0,
      "explanation": "CPU: $\\lfloor 32/4 \\rfloor = 8$; RAM: $\\lfloor 128/12 \\rfloor = 10$; Disk: $\\lfloor 2048/200 \\rfloor = 10$. Bottleneck $= \\min(8, 10, 10) = 8$ VMs limited by CPU (CC - Lecture 7, Slides 11–12)."
    },
    {
      "id": "cc-q78",
      "lectureId": "lec-7",
      "difficulty": "hard",
      "origin": "predicted",
      "source": "CC - Lecture 7.pdf (Slides 15–16)",
      "question": "An organization stores 10 TB (10,240 GB) in a Hybrid model: 30% in Private storage at \\$0.08/GB and 70% in Public storage at \\$0.025/GB. What is the monthly storage cost?",
      "options": [
        "\\$424.96",
        "\\$398.40",
        "\\$415.00",
        "\\$512.00"
      ],
      "answerIndex": 0,
      "explanation": "Private: $0.30 \\times 10{,}240 = 3{,}072\\text{ GB} \\times 0.08 = 245.76$. Public: $0.70 \\times 10{,}240 = 7{,}168\\text{ GB} \\times 0.025 = 179.20$. Total $= \\$424.96/\\text{month}$."
    },
    {
      "id": "cc-q79",
      "lectureId": "lec-7",
      "difficulty": "hard",
      "origin": "predicted",
      "source": "CC - Lecture 7.pdf (Slides 17–18)",
      "question": "Four 8-core servers run at 25% CPU utilization each (workload = 8 CPU units). After consolidating onto two 8-core servers (16 cores total), what is the exact 80% safe capacity and the actual new utilization?",
      "options": [
        "12.8 CPU units (slide prints 12); actual utilization = 50%",
        "16.0 CPU units; actual utilization = 25%",
        "8.0 CPU units; actual utilization = 100%",
        "10.0 CPU units; actual utilization = 80%"
      ],
      "answerIndex": 0,
      "explanation": "Exact $16 \\times 0.80 = 12.8$ CPU units (flagged slide quirk: Slide 18 prints 12). New utilization $= 8 / 16 = 50\\% \\le 80\\%$, so 2 servers suffice."
    },
    {
      "id": "cc-q80",
      "lectureId": "lec-7",
      "difficulty": "hard",
      "origin": "predicted",
      "source": "CC - Lecture 7.pdf (Slides 19–20)",
      "question": "You need to split a /24 network into subnets that each support at least 50 usable host devices. What is the new CIDR prefix, block size, and number of subnets?",
      "options": [
        "/26, block size 64, 4 subnets",
        "/25, block size 128, 2 subnets",
        "/27, block size 32, 8 subnets",
        "/28, block size 16, 16 subnets"
      ],
      "answerIndex": 0,
      "explanation": "$2^h - 2 \\ge 50 \\implies h = 6$ ($2^6 - 2 = 62$ usable hosts). Prefix $= 32 - 6 = /26$, block size $= 2^6 = 64$, subnets $= 2^{26-24} = 4$ (`.0, .64, .128, .192`)."
    },
    {
      "id": "cc-q81",
      "lectureId": "lec-8",
      "difficulty": "easy",
      "origin": "predicted",
      "source": "CC - Lecture 8.pdf (Slide 2)",
      "question": "In Lecture 8's container analogy, a container packaging an app with all its libraries and dependencies to run anywhere is compared to a:",
      "options": [
        "Lunchbox",
        "Traffic intersection",
        "Empty kitchen",
        "Highway warehouse"
      ],
      "answerIndex": 0,
      "explanation": "CC - Lecture 8, Slide 2 uses the lunchbox analogy: sending a complete, portable meal with everything needed inside."
    },
    {
      "id": "cc-q82",
      "lectureId": "lec-8",
      "difficulty": "medium",
      "origin": "predicted",
      "source": "CC - Lecture 8.pdf (Slides 5–7)",
      "question": "A company must run BOTH a Windows Server legacy app and a Linux app on the exact same physical server with the strongest possible isolation. Which technology MUST it choose?",
      "options": [
        "Virtual Machines (VMs)",
        "Containers sharing one host OS",
        "Single Sign-On (SSO)",
        "Docker Compose"
      ],
      "answerIndex": 0,
      "explanation": "CC - Lecture 8, Slides 5–7: VMs virtualize hardware so each VM runs its own guest OS (Windows + Linux side-by-side) with stronger isolation."
    },
    {
      "id": "cc-q83",
      "lectureId": "lec-8",
      "difficulty": "easy",
      "origin": "predicted",
      "source": "CC - Lecture 8.pdf (Slides 9–10)",
      "question": "In Kubernetes, what is the SMALLEST deployable unit?",
      "options": [
        "Pod",
        "Cluster",
        "Docker Daemon",
        "Guest OS"
      ],
      "answerIndex": 0,
      "explanation": "CC - Lecture 8, Slide 10 explicitly defines a Pod as the smallest deployable unit in Kubernetes, containing one or more containers."
    },
    {
      "id": "cc-q84",
      "lectureId": "lec-8",
      "difficulty": "medium",
      "origin": "predicted",
      "source": "CC - Lecture 8.pdf (Slides 11–12)",
      "question": "Which container tool is BOTH daemonless and rootless by design?",
      "options": [
        "Podman",
        "Docker",
        "Kubernetes",
        "VMware Hypervisor"
      ],
      "answerIndex": 0,
      "explanation": "CC - Lecture 8, Slides 11–12 compare Docker (uses background daemon, may need root) vs. Podman (daemonless, rootless, built-in Pod support)."
    },
    {
      "id": "cc-q85",
      "lectureId": "lec-8",
      "difficulty": "easy",
      "origin": "predicted",
      "source": "CC - Lecture 8.pdf (Slide 12)",
      "question": "Which CLI tool is used to manage Kubernetes clusters and workloads?",
      "options": [
        "kubectl",
        "Docker Swarm",
        "Podman CLI",
        "Server Manager"
      ],
      "answerIndex": 0,
      "explanation": "CC - Lecture 8, Slide 12 maps Docker → Docker CLI, Kubernetes → kubectl, Podman → Podman CLI."
    },
    {
      "id": "cc-q86",
      "lectureId": "lec-8",
      "difficulty": "hard",
      "origin": "predicted",
      "source": "CC - Lecture 8.pdf (Slide 14)",
      "question": "You run 8 app instances (1 GB RAM each). VMs need 2 GB Guest OS each, while Containers share one 4 GB Host OS. How much RAM is saved by using Containers?",
      "options": [
        "12 GB saved (50% reduction)",
        "8 GB saved (33% reduction)",
        "16 GB saved (67% reduction)",
        "4 GB saved (25% reduction)"
      ],
      "answerIndex": 0,
      "explanation": "VMs: $8 \\times (2 + 1) = 24$ GB. Containers: $4 + (8 \\times 1) = 12$ GB. Savings $= 24 - 12 = 12$ GB ($12/24 = 50\\%$, CC - Lecture 8, Slide 14)."
    },
    {
      "id": "cc-q87",
      "lectureId": "lec-9",
      "difficulty": "easy",
      "origin": "predicted",
      "source": "CC - Lecture 9.pdf (Slide 6)",
      "question": "In the 5-step containerized microservice deployment pipeline, which tool is used in Step 3 for LOCAL testing before publishing to a registry?",
      "options": [
        "Docker Compose",
        "Kubernetes",
        "Docker Hub",
        "Azure Load Balancer"
      ],
      "answerIndex": 0,
      "explanation": "CC - Lecture 9, Slide 6 pipeline: 1. Write Code → 2. Docker Image → 3. Docker Compose (local test) → 4. Docker Hub/ACR (publish) → 5. Kubernetes/Swarm (deploy)."
    },
    {
      "id": "cc-q88",
      "lectureId": "lec-9",
      "difficulty": "easy",
      "origin": "predicted",
      "source": "CC - Lecture 9.pdf (Slide 8)",
      "question": "In the Simply Home e-commerce case study, which microservice receives an API request from Payment and responds with tracking and status?",
      "options": [
        "Order Fulfillment",
        "Product Catalog",
        "Shopping Cart",
        "Biometric Auth"
      ],
      "answerIndex": 0,
      "explanation": "CC - Lecture 9, Slide 8: Payment sends an API Request to Order Fulfillment, which returns an API Response containing tracking and status."
    },
    {
      "id": "cc-q89",
      "lectureId": "lec-9",
      "difficulty": "medium",
      "origin": "predicted",
      "source": "CC - Lecture 9.pdf (Slides 10–11)",
      "question": "5 applications each copy a 2,000-line module vs. sharing one central 2,000-line library. How many lines of code (and what percentage) are saved?",
      "options": [
        "8,000 lines saved (80%)",
        "2,000 lines saved (20%)",
        "10,000 lines saved (100%)",
        "5,000 lines saved (50%)"
      ],
      "answerIndex": 0,
      "explanation": "Without library: $5 \\times 2{,}000 = 10{,}000$ lines. With shared library: $2{,}000$ lines. Saved $= 8{,}000 / 10{,}000 = 80\\%$."
    },
    {
      "id": "cc-q90",
      "lectureId": "lec-9",
      "difficulty": "medium",
      "origin": "predicted",
      "source": "CC - Lecture 9.pdf (Slides 14–15)",
      "question": "Four microservices are built in parallel by 4 teams in 3 weeks each, instead of sequentially. How many weeks are saved?",
      "options": [
        "9 weeks saved (75%)",
        "6 weeks saved (50%)",
        "3 weeks saved (25%)",
        "12 weeks saved (100%)"
      ],
      "answerIndex": 0,
      "explanation": "Sequential $= 4 \\times 3 = 12$ weeks. Parallel $= 3$ weeks. Saved $= 12 - 3 = 9$ weeks ($75\\%$, CC - Lecture 9, Slides 14–15)."
    },
    {
      "id": "cc-q91",
      "lectureId": "lec-9",
      "difficulty": "easy",
      "origin": "predicted",
      "source": "CC - Lecture 9.pdf (Slides 17–18)",
      "question": "Which of the following is NOT listed as a biometric authentication trait in Lecture 9?",
      "options": [
        "Favorite movie security question",
        "Fingerprint",
        "Voice recognition",
        "Retina scan"
      ],
      "answerIndex": 0,
      "explanation": "CC - Lecture 9, Slide 17 lists physical biometric traits: Face, Fingerprint, Voice, and Retina."
    },
    {
      "id": "cc-q92",
      "lectureId": "lec-9",
      "difficulty": "hard",
      "origin": "predicted",
      "source": "CC - Lecture 9.pdf (Slides 19–20)",
      "question": "An attacker tries $10^9$ passwords/sec against a 7-character password from a 62-character alphabet (like `Fred123`). What is the approximate WORST-CASE cracking time?",
      "options": [
        "~59 minutes (3,520 seconds)",
        "~15.1 million years",
        "~62 seconds",
        "~7 hours"
      ],
      "answerIndex": 0,
      "explanation": "Combinations $= 62^7 \\approx 3.52 \\times 10^{12}$. Time $= 3.52 \\times 10^{12} / 10^9 = 3{,}520\\text{ s} \\approx 58.7\\text{ min} \\approx 59\\text{ min}$ (note Slides 19–20 mislabel the header as 'Parallel Development')."
    },
    {
      "id": "cc-q93",
      "lectureId": "lec-10",
      "difficulty": "easy",
      "origin": "predicted",
      "source": "CC - Lecture 10.pdf (Slide 2)",
      "question": "A bank flags a credit card normally used in Egypt when it is suddenly charged in another country minutes later. Which cloud security technique is this?",
      "options": [
        "Heuristics (behavior analysis)",
        "Encryption at rest",
        "Subnetting",
        "Docker orchestration"
      ],
      "answerIndex": 0,
      "explanation": "CC - Lecture 10, Slide 2 defines Heuristics as analyzing behavior patterns to detect anomalies like sudden foreign credit card use."
    },
    {
      "id": "cc-q94",
      "lectureId": "lec-10",
      "difficulty": "easy",
      "origin": "predicted",
      "source": "CC - Lecture 10.pdf (Slide 5)",
      "question": "Which compliance regulation protects personal health information, and which protects credit card data?",
      "options": [
        "HIPAA = health info; PCI DSS = credit card data",
        "PCI DSS = health info; HIPAA = credit card data",
        "Both regulate only physical data center cooling",
        "Neither applies to cloud storage"
      ],
      "answerIndex": 0,
      "explanation": "CC - Lecture 10, Slide 5: HIPAA protects US personal health information; PCI DSS protects credit card payment data."
    },
    {
      "id": "cc-q95",
      "lectureId": "lec-10",
      "difficulty": "medium",
      "origin": "predicted",
      "source": "CC - Lecture 10.pdf (Slide 4)",
      "question": "A server has capacity 1,000 req/s. Normal legitimate traffic is 200 req/s. A DoS attack sends 50,000 malicious req/s, and the firewall blocks 99% of them. What is the resulting server load?",
      "options": [
        "70%",
        "50%",
        "20%",
        "100% (overloaded)"
      ],
      "answerIndex": 0,
      "explanation": "Surviving malicious $= 50{,}000 \\times (1 - 0.99) = 500$ req/s. Total $= 200 + 500 = 700$. Load $= 700 / 1{,}000 = 70\\%$ (CC - Lecture 10, Slide 4)."
    },
    {
      "id": "cc-q96",
      "lectureId": "lec-10",
      "difficulty": "medium",
      "origin": "predicted",
      "source": "CC - Lecture 10.pdf (Slide 13)",
      "question": "Under the Shared Responsibility Model, which set of items is primarily the CUSTOMER's responsibility?",
      "options": [
        "Customer data, applications, user IAM/permissions, MFA, and encryption",
        "Physical data center cooling, guards, and power generators",
        "Physical server racks and core network cables",
        "Building hardware BIOS firmware"
      ],
      "answerIndex": 0,
      "explanation": "CC - Lecture 10, Slide 13: CSP manages physical infrastructure/hardware; Customer manages data, apps, IAM/permissions, MFA, and encryption."
    },
    {
      "id": "cc-q97",
      "lectureId": "lec-7",
      "difficulty": "easy",
      "origin": "predicted",
      "source": "CC - Lab 1 (lab1.pptx)",
      "question": "In Azure Lab 1, after finishing work on a Virtual Machine (vm1), what action should you perform in the portal to stop paying for compute billing?",
      "options": [
        "Stop (Deallocate) the VM",
        "Minimize the RDP window",
        "Close the web browser tab",
        "Change the VM wallpaper"
      ],
      "answerIndex": 0,
      "explanation": "CC - Lab 1 (lab1.pptx): Stopping/Deallocating the VM in the Azure Portal releases compute resources so you stop incurring hourly VM charges."
    },
    {
      "id": "cc-q98",
      "lectureId": "lec-5",
      "difficulty": "medium",
      "origin": "predicted",
      "source": "CC - Lab 2 (Lab 2 .pdf)",
      "question": "In Azure Lab 2 (VMSS scale-vm), connecting to an instance fails with RDP Error 0x704. What fixes it?",
      "options": [
        "Add an NSG rule allowing TCP port 3389 (Priority 100)",
        "Delete the Public IP address",
        "Enable HTTP port 80 only",
        "Switch the disk from SSD to HDD"
      ],
      "answerIndex": 0,
      "explanation": "CC - Lab 2 (Lab 2 .pdf): Error 0x704 means RDP traffic is blocked by the NSG; adding an NSG rule for TCP 3389 (Priority 100) fixes access across the scale set."
    },
    {
      "id": "cc-q99",
      "lectureId": "lec-5",
      "difficulty": "medium",
      "origin": "predicted",
      "source": "CC - Lab 3 (Azure_Web_Server_Lab 3.pptx)",
      "question": "After installing the Web Server (IIS) role on a Windows Azure VM, which folder holds the custom index.html web page, and which port serves HTTP?",
      "options": [
        "C:\\inetpub\\wwwroot ; TCP port 80",
        "C:\\Windows\\System32 ; TCP port 3389",
        "C:\\Program Files\\IIS ; TCP port 443",
        "C:\\Users\\Public ; TCP port 22"
      ],
      "answerIndex": 0,
      "explanation": "CC - Lab 3 (Azure_Web_Server_Lab 3.pptx): IIS serves default website files from C:\\inetpub\\wwwroot over HTTP port 80 (HTTPS is 443; RDP is 3389)."
    },
    {
      "id": "cc-q100",
      "lectureId": "lec-7",
      "difficulty": "medium",
      "origin": "predicted",
      "source": "CC - Lab 4 (Load Balancer.pptx)",
      "question": "In Azure Lab 4, the Standard Public Load Balancer (LB1) distributes web traffic across backend VMs on the same VNet. Which Health Probe configuration is used?",
      "options": [
        "TCP port 80, interval 5 seconds (with IPv4 Frontend IP)",
        "ICMP ping, interval 60 seconds (with IPv6 Frontend IP)",
        "RDP port 3389, interval 10 seconds",
        "FTP port 21, interval 30 seconds"
      ],
      "answerIndex": 0,
      "explanation": "CC - Lab 4 (Load Balancer.pptx): Uses an IPv4 Frontend IP, Backend Pool on the same VNet (10.0.0.4 & 10.0.0.5), Health Probe TCP port 80 every 5s, and Rule TCP 80 → 80."
    }
  ],
  written: [
    // ==================== EASY (4 QUESTIONS) ====================
    {
      id: "cc-wr1",
      lectureId: "lec-1",
      difficulty: "easy",
      origin: "predicted",
      source: "CC - Lecture 1.pdf (Slides 11 & 20–22)",
      marks: 4,
      type: "short",
      question:
        "Explain how a large file is transmitted across a computer network using packets, and list the five main components of cloud computing along with the role of each.",
      modelAnswer:
        "1) Packet Transmission: To avoid network congestion, the source network adapter divides a large file into small chunks called packets. Packets travel independently through routers and hubs, may take different paths, and can arrive out of order. At the destination, the network adapter reads metadata in each packet to reassemble the original file in the exact order.\n2) Five Main Cloud Components:\n- Physical Computers: Actual server hardware providing processing and storage inside data centers.\n- Virtual Computers (VMs): Software-based computers running independently on physical servers.\n- Networking Devices: Connect computers and move data quickly and accurately across systems.\n- Management Software: Used by administrators to monitor, provision resources, and enforce security policies.\n- Service Software: Provides the cloud services and applications that end users interact with.",
      rubric: [
        "1.5 marks: Clear explanation of dividing into packets, independent routing/out-of-order arrival, and reassembly using metadata by network adapters.",
        "2.5 marks: Naming all 5 cloud components (0.5 mark each) with accurate roles (distinguishing admin Management Software vs. user Service Software)."
      ],
      commonTrap:
        "Listing only 4 cloud components or swapping who uses Management Software (administrators) vs. Service Software (users)."
    },
    {
      id: "cc-wr2",
      lectureId: "lec-2",
      difficulty: "easy",
      origin: "predicted",
      source: "CC - Lecture 2.pdf (Slides 3–8)",
      marks: 4,
      type: "short",
      question:
        "Define the four key characteristics of cloud computing (Distributed Computing, Scalability, Availability, and Resilience) and contrast how cloud computing achieves resilience compared to traditional computing.",
      modelAnswer:
        "- Distributed Computing: Spreading computing functions (processing, storage, networking) across multiple connected computers rather than one single machine.\n- Scalability: Ability to increase or decrease computing power and storage dynamically according to current demand, avoiding hardware overbuying.\n- Availability: Data and computing resources are accessible anytime and anywhere across devices via an Internet connection.\n- Resilience: Ability of a system to continue operating even when hardware fails.\n- Traditional vs. Cloud Resilience: In traditional computing, a single server failure stops business operations; adding backup/redundant servers is expensive and still causes downtime during restoration. In cloud computing, multiple machines share services and replicate data across several computers, so when one fails, another seamlessly takes over without users noticing.",
      rubric: [
        "2 marks: Accurate definitions of all four characteristics (0.5 mark each).",
        "2 marks: Clear contrast of traditional single-server failure/expensive backup downtime vs. cloud multi-machine failover and data replication."
      ],
      commonTrap:
        "Confusing Scalability (growing/shrinking resources on demand) with Availability (accessing resources anytime/anywhere)."
    },
    {
      id: "cc-wr3",
      lectureId: "lec-3",
      difficulty: "easy",
      origin: "predicted",
      source: "CC - Lecture 3.pdf (Slides 21–24)",
      marks: 4,
      type: "compare",
      question:
        "Compare Proprietary Software and Open-Source Software across ownership, source code, cost, modification, and distribution, and state two reasons why cloud developers choose each.",
      modelAnswer:
        "Comparison:\n- Ownership: Proprietary is owned/controlled by a company or individual; Open-Source is maintained by individuals or communities.\n- Source Code: Proprietary is private; Open-Source is publicly available.\n- Cost: Proprietary is often paid (licensed); Open-Source is often free.\n- Modification & Distribution: Restricted by license in proprietary; allowed under license terms in open-source.\n- Examples: Proprietary (Microsoft Windows, MS Office); Open-Source (Linux, Mozilla Firefox).\nWhy Proprietary is used: Interoperability with existing proprietary tools, vendor security guarantees/code control, clear legal/IP compliance, specialized industry features, and dedicated vendor support/updates.\nWhy Open-Source is used: Lower licensing costs, global developer collaboration, transparency to inspect for security flaws, customizability, and uniformity. Cloud solutions frequently combine both.",
      rubric: [
        "2 marks: Complete 5-criterion comparison (ownership, source code, cost, modification, distribution) + examples.",
        "2 marks: Two valid cloud use-case justifications for proprietary (1 mark) and two for open-source (1 mark)."
      ],
      commonTrap:
        "Claiming open-source software has zero restrictions (it is still governed by its license terms) or zero total operating cost."
    },
    {
      id: "cc-wr4",
      lectureId: "lec-4",
      difficulty: "easy",
      origin: "predicted",
      source: "CC - Lecture 4.pdf (Slides 3, 12–14)",
      marks: 4,
      type: "short",
      question:
        "Distinguish between the Internet and the Cloud using the highway/warehouse analogy, state the components of the LAMP stack, and summarize the main purpose of Nextcloud, OpenStack, OpenShift, and Eucalyptus.",
      modelAnswer:
        "- Internet vs. Cloud: Neither is owned by a single company. The Internet connects devices worldwide (like a highway), whereas the Cloud provides remote computing resources, storage, and services accessed over the Internet (like a warehouse).\n- LAMP Stack (used to install a personal open-source cloud): Linux (operating system), Apache (web server), MySQL/MariaDB (database), PHP (programming language).\n- Open-Source Cloud Platforms:\n  1. Nextcloud: File storage, sharing, and collaboration (chat, video conferencing).\n  2. OpenStack: Builds and manages private/public cloud infrastructure (virtual compute, networking, storage).\n  3. OpenShift: Platform as a Service (PaaS) built on Kubernetes for developing, testing, deploying, and running applications.\n  4. Eucalyptus: Provides IaaS for private and hybrid clouds with AWS interface compatibility.",
      rubric: [
        "1 mark: Clear Internet (highway) vs. Cloud (warehouse) distinction.",
        "1 mark: Accurate expansion and role of all 4 LAMP components.",
        "2 marks: Correct purpose for all 4 open-source platforms (0.5 mark each)."
      ],
      commonTrap:
        "Swapping OpenStack (cloud infrastructure management) with OpenShift (PaaS for app development/deployment)."
    },

    // ==================== MEDIUM (6 QUESTIONS) ====================
    {
      id: "cc-wr5",
      lectureId: "lec-3",
      difficulty: "medium",
      origin: "predicted",
      source: "CC - Lecture 3.pdf (Slides 14–19)",
      marks: 5,
      type: "compare",
      question:
        "Compare the four cloud service models (IaaS, PaaS, SaaS, and DBaaS) in terms of what they provide, what the provider manages, their real-world analogies, and concrete examples. Briefly illustrate how they work together in the Laboratory Migration example.",
      modelAnswer:
        "- IaaS (AWS, Azure, GCP): Provides virtual servers, storage, and networking; provider manages physical hardware. Analogy: Renting an empty kitchen with utilities (you install equipment).\n- PaaS (Google App Engine, Azure App Service, Heroku): Provides dev/test/deploy environment; provider manages infrastructure, OS, and platform. Analogy: Renting a fully equipped kitchen (focus on cooking/coding).\n- SaaS (Microsoft 365, Google Docs): Provides ready-to-use browser apps via subscription; provider manages software, servers, updates. Analogy: Renting a car.\n- DBaaS (Amazon RDS, Azure SQL DB, Google Cloud SQL): Provides fully managed cloud database; provider handles setup, backups, recovery, patches. Analogy: Renting a managed storage facility.\n- Laboratory Migration (3 stages): Stage 1 uses IaaS (infrastructure) + DBaaS (databases) to retire in-house servers; Stage 2 adopts PaaS to run/expand customer apps; Stage 3 uses SaaS virtual Windows/Linux workstations for scientists anywhere.",
      rubric: [
        "4 marks: 1 mark per service model covering resources provided, provider management, exact analogy, and valid example.",
        "1 mark: Accurate 3-stage laboratory migration integration."
      ],
      commonTrap:
        "Mixing up the empty kitchen (IaaS) and fully equipped kitchen (PaaS) analogies, or forgetting DBaaS."
    },
    {
      id: "cc-wr6",
      lectureId: "lec-5",
      difficulty: "medium",
      origin: "predicted",
      source: "CC - Lecture 5.pdf (Slides 4–9)",
      marks: 5,
      type: "scenario",
      question:
        "Compare Scaling Up (Vertical Scaling) and Scaling Out (Horizontal Scaling), and explain with the lecture case studies (ABC Media and University Library) when to choose Demand-Based Scaling versus Scheduled Scaling.",
      modelAnswer:
        "1) Vertical vs. Horizontal Scaling:\n- Scaling Up (Vertical): Increases capacity of a single existing VM/server by adding more RAM, storage (GB), or CPU/vCPU ('bigger machine').\n- Scaling Out (Horizontal): Creates additional copies/instances of a server to share workload when demand rises and removes them when demand drops ('more machines').\n2) Demand-Based vs. Scheduled Auto-Scaling:\n- Demand-Based Scaling responds automatically to actual live traffic changes. Example (ABC Media / Nice Hands): Configured to add 1 instance per 25% traffic increase up to 5 instances when a celebrity unexpectedly boosts sign-ups for 3 days, then scales back afterward.\n- Scheduled Scaling adds/removes instances at predefined times based on historical usage patterns. Example (University Library): Scales up on predictable Monday–Tuesday peaks, reduces on Wednesday–Friday normal days, and reduces further on low-demand weekends to control cost.",
      rubric: [
        "2 marks: Accurate comparison of Vertical (bigger machine, RAM/CPU/storage) vs. Horizontal (more machines/instances).",
        "1.5 marks: Demand-Based scaling definition + ABC Media trigger/behavior.",
        "1.5 marks: Scheduled scaling definition + University Library weekly pattern."
      ],
      commonTrap:
        "Confusing vertical scaling (one bigger server) with horizontal scaling (multiple servers), or attributing historical patterns to demand-based scaling."
    },
    {
      id: "cc-wr7",
      lectureId: "lec-7",
      difficulty: "medium",
      origin: "predicted",
      source: "CC - Lecture 7.pdf (Slides 6–10)",
      marks: 5,
      type: "compare",
      question:
        "Compare the four Virtual Storage deployment models (Public, Private, Hybrid, Multi-Cloud), and list the four architectural layers of a Virtual Network with the function of each layer.",
      modelAnswer:
        "1) Four Virtual Storage Models:\n- Public Cloud: Shared provider data centers, pay-as-you-go/subscription, elastic, global access (e.g., Google Drive, Dropbox).\n- Private Cloud: Dedicated organization or dedicated cloud servers, not shared; maximum control, security, and compliance.\n- Hybrid Cloud: Combines Private (for sensitive data) and Public (for non-sensitive data), balancing security, flexibility, and cost.\n- Multi-Cloud: Uses multiple public cloud providers simultaneously to avoid vendor lock-in and optimize cost/performance/security.\n2) Four Virtual Network Layers (bottom to top):\n1. Hardware Layer: Provides physical network equipment (routers, servers).\n2. Network Virtualization Layer: Software creating and managing multiple independent virtual networks over shared physical hardware.\n3. Virtual Network Layer: Provides virtual routers, switches, firewalls, DHCP, and DNS.\n4. Applications and Services Layer: Workloads and apps that consume the virtual network connectivity.",
      rubric: [
        "2.5 marks: Accurate comparison of all 4 storage models including vendor lock-in avoidance for Multi-Cloud.",
        "2.5 marks: Correct naming and function of all 4 Virtual Network layers in logical order."
      ],
      commonTrap:
        "Confusing Hybrid Cloud (private + public) with Multi-Cloud (multiple public providers to prevent vendor lock-in)."
    },
    {
      id: "cc-wr8",
      lectureId: "lec-8",
      difficulty: "medium",
      origin: "predicted",
      source: "CC - Lecture 8.pdf (Slides 4–12)",
      marks: 5,
      type: "compare",
      question:
        "Compare Virtual Machines (VMs) and Containers across abstraction level, operating system, startup time, resource usage, and isolation. Then contrast Docker, Kubernetes, and Podman.",
      modelAnswer:
        "1) VMs vs. Containers:\n- Abstraction Level: VMs abstract hardware; Containers abstract the operating system.\n- Operating System: Each VM runs its own full guest OS (can mix Windows & Linux on one host); Containers share the single host OS (require compatible OS).\n- Resource Usage & Startup: VMs consume more resources/overhead and boot slower; Containers are lightweight, efficient, and start/destroy in seconds.\n- Isolation: VMs provide stronger isolation; Containers have less isolation than VMs.\n2) Container Tools:\n- Docker: Client-server architecture (Docker CLI/GUI + background Docker Daemon) to build/run containers; orchestrates via Docker Swarm; may require root privileges.\n- Kubernetes: Multi-component orchestrator managing containers across a Cluster using Pods (smallest deployable unit); automates deployment, scaling, self-healing, load balancing via `kubectl` with RBAC.\n- Podman: Daemonless, rootless alternative to Docker (higher security) with Podman CLI and basic Pod management.",
      rubric: [
        "2.5 marks: Complete 5-point VM vs. Container comparison.",
        "2.5 marks: Accurate architectural and functional distinction among Docker, Kubernetes, and Podman."
      ],
      commonTrap:
        "Writing that containers give stronger isolation than VMs, or forgetting that Podman is both daemonless and rootless."
    },
    {
      id: "cc-wr9",
      lectureId: "lec-9",
      difficulty: "medium",
      origin: "predicted",
      source: "CC - Lecture 9.pdf (Slides 6–9)",
      marks: 5,
      type: "scenario",
      question:
        "Using the 'Simply Home' online shopping example, explain how microservices communicate via APIs, state three benefits of APIs in microservices, and list the five steps to deploy a microservice using containers.",
      modelAnswer:
        "1) API Communication in Simply Home: An API is a contract defining request/response formats and protocols between independent services. In Simply Home:\n- Browsing sends an API Request to the Product Catalog API -> microservice queries its DB and returns products.\n- Viewing Cart sends an API Request to the Shopping Cart API -> returns items and quantities.\n- Placing an Order triggers the Payment microservice, which upon success sends an API Request (order + shipping details) to Order Fulfillment.\n- Order Fulfillment starts shipping and returns tracking number and status via API Response.\n2) Benefits of APIs (any 3): Modularity (independent updates), Reusability across apps, Independent Scalability, Reliability (fault isolation), Flexibility (mixed tech stacks).\n3) Five Container Deployment Steps: (1) Write the Code -> (2) Create Container Image (Docker) -> (3) Test Container Image locally (Docker Compose) -> (4) Publish Image with version tag to a Container Registry (Docker Hub / ACR) -> (5) Deploy to cloud/on-prem via Kubernetes or Docker Swarm.",
      rubric: [
        "2 marks: Accurate API contract definition + Simply Home 4-service request/response flow.",
        "1 mark: Three valid benefits of APIs in microservices.",
        "2 marks: All 5 container deployment steps in order with the right tools."
      ],
      commonTrap:
        "Skipping the Docker Compose local testing step or confusing the container registry (Docker Hub/ACR) with the orchestrator (Kubernetes/Swarm)."
    },
    {
      id: "cc-wr10",
      lectureId: "lec-10",
      difficulty: "medium",
      origin: "predicted",
      source: "CC - Lecture 10.pdf (Slides 2–6)",
      marks: 5,
      type: "short",
      question:
        "Explain the CIA triad, differentiate Encryption at Rest from Encryption in Transit, define Heuristics with an example, name two industry security regulations, and list the five compliance best practices.",
      modelAnswer:
        "- CIA Triad: Confidentiality (prevent unauthorized data access), Integrity (prevent unauthorized modification), Availability (ensure data/services are accessible when needed).\n- Encryption: Encryption in Transit protects data while moving across the internet (e.g., messaging apps); Encryption at Rest protects data while stored in cloud storage (e.g., employee records).\n- Heuristics (Behavior Analysis): Detects unusual user activity by analyzing behavioral patterns — e.g., alerting when a credit card normally used in Egypt suddenly makes a transaction in another country.\n- Regulations: HIPAA (protects personal health information in the USA) and PCI DSS (protects credit card information).\n- Five Compliance Best Practices: (1) Assess (identify/prioritize risks), (2) Control (apply encryption, auth, firewalls, backups), (3) Monitor (test/monitor continuously), (4) Educate (train users/employees), (5) Review (regularly update rules/practices).",
      rubric: [
        "1.5 marks: Accurate CIA triad definitions.",
        "1 mark: Clear distinction + examples of Encryption at Rest vs. in Transit.",
        "1 mark: Heuristics definition + credit-card anomaly example.",
        "1.5 marks: HIPAA & PCI DSS + all 5 compliance practices (Assess, Control, Monitor, Educate, Review)."
      ],
      commonTrap:
        "Swapping HIPAA (health data) and PCI DSS (credit card data), or reversing Encryption at Rest vs. in Transit."
    },

    // ==================== HARD (5 NUMERICAL / APPLIED QUESTIONS) ====================
    {
      id: "cc-wr11",
      lectureId: "lec-5",
      difficulty: "hard",
      origin: "predicted",
      source: "CC - Lecture 5.pdf (Examples 1, 4, 5, and 6)",
      marks: 6,
      type: "numerical",
      question:
        "(a) Calculate the monthly cloud bill for 450 CPU-hours at USD 0.08/hr, 800 GB storage at USD 0.12/GB, and 120 GB transfer at USD 0.09/GB. (b) In a 30-day month, a service suffers 6 hours of downtime: compute actual availability %. (c) If an SLA gives 0% credit at >=99.5%, 10% for [99.0%, 99.5%), and 25% below 99.0%, compute the discount and final bill on USD 20,000 when availability is 98.7%. (d) Compare daily cost of 4 VMs (16 h) + 12 VMs (8 h) at USD 0.15/hr vs. 12 VMs for 24 h.",
      modelAnswer:
        "(a) Monthly Bill:\n- CPU = $450 \\times 0.08 = \\text{USD } 36.00$\n- Storage = $800 \\times 0.12 = \\text{USD } 96.00$\n- Transfer = $120 \\times 0.09 = \\text{USD } 10.80$\n- Total = $36 + 96 + 10.80 = \\text{USD } 142.80$.\n(b) Actual Availability:\n- Total hours = $30 \\times 24 = 720\\text{ h}$; Uptime = $720 - 6 = 714\\text{ h}$.\n- $A = (714 / 720) \\times 100\\% = 99.1667\\% \\approx 99.17\\%$.\n(c) SLA Service Credit:\n- $98.7\\% < 99.0\\% \\implies 25\\%$ discount applies.\n- Discount = $20{,}000 \\times 0.25 = \\text{USD } 5{,}000$; Final bill = $20{,}000 - 5{,}000 = \\text{USD } 15{,}000$.\n(d) Auto-Scaling Savings:\n- Auto-scaling = $(4 \\times 16 \\times 0.15) + (12 \\times 8 \\times 0.15) = 9.60 + 14.40 = \\text{USD } 24.00/\\text{day}$.\n- Fixed 12 VMs = $12 \\times 24 \\times 0.15 = \\text{USD } 43.20/\\text{day}$.\n- Savings = $43.20 - 24.00 = \\text{USD } 19.20/\\text{day}$ ($19.20 / 43.20 \\times 100\\% \\approx 44.44\\%$).",
      rubric: [
        "1.5 marks: Part (a) breakdown and USD 142.80 total.",
        "1.5 marks: Part (b) 720 h total, 714 h uptime, 99.17%.",
        "1.5 marks: Part (c) 25% tier selection, USD 5,000 discount, USD 15,000 final bill.",
        "1.5 marks: Part (d) USD 24.00 vs. USD 43.20, USD 19.20/day and 44.44% savings."
      ],
      commonTrap:
        "Computing percentage savings over USD 24.00 instead of the USD 43.20 fixed baseline."
    },
    {
      id: "cc-wr12",
      lectureId: "lec-6",
      difficulty: "hard",
      origin: "predicted",
      source: "CC - Lecture 6.pdf (Examples 1, 2, and 3)",
      marks: 6,
      type: "numerical",
      question:
        "Solve all three cloud quantitative problems showing full formulas and binary conversions:\n(a) Three independent redundant servers each have a 0.04 failure probability, and any one working server keeps the service up. Find service availability probability.\n(b) A 50 MB file (binary units) is split into packets with 1,000-byte payloads. Find the required packet count.\n(c) 500 smart-city sensors each generate 2 MB/day with no compression. Find total data over 30 days in binary GB.",
      modelAnswer:
        "(a) Redundancy Availability:\n- Single-server failure $p = 0.04$ (success $= 0.96$).\n- Service fails only if all 3 fail: $P(\\text{all fail}) = 0.04^3 = 0.000064$.\n- $P(\\text{available}) = 1 - 0.000064 = 0.999936 = 99.9936\\%$.\n(b) Packet Count:\n- $1\\text{ MB} = 2^{20} = 1{,}048{,}576\\text{ B}$.\n- File size $= 50 \\times 1{,}048{,}576 = 52{,}428{,}800\\text{ B}$.\n- Packets $= \\lceil 52{,}428{,}800 / 1{,}000 \\rceil = \\lceil 52{,}428.8 \\rceil = 52{,}429\\text{ packets}$.\n(c) IoT Data Generation:\n- Daily all sensors $= 500 \\times 2 \\times 2^{20} = 1{,}048{,}576{,}000\\text{ B}$.\n- 30-day total $= 30 \\times 1{,}048{,}576{,}000 = 31{,}457{,}280{,}000\\text{ B}$.\n- In binary GB ($1\\text{ GB} = 2^{30} = 1{,}073{,}741{,}824\\text{ B}$): $31{,}457{,}280{,}000 / 1{,}073{,}741{,}824 \\approx 29.30\\text{ GB}$.",
      rubric: [
        "2 marks: Part (a) $0.04^3 = 0.000064$ and $1 - 0.000064 = 99.9936\\%$.",
        "2 marks: Part (b) binary $2^{20}$ conversion + ceiling rounding to 52,429.",
        "2 marks: Part (c) 30-day total in bytes + binary $2^{30}$ conversion to 29.30 GB."
      ],
      commonTrap:
        "Using $0.96^3$ in (a), dropping the ceiling in (b), or dividing by 1,000 instead of 1,024 in (c)."
    },
    {
      id: "cc-wr13",
      lectureId: "lec-7",
      difficulty: "hard",
      origin: "predicted",
      source: "CC - Lecture 7.pdf (Examples 3, 4, and 5)",
      marks: 6,
      type: "numerical",
      question:
        "(a) A company has 10 TB of data: 30% sensitive in private cloud (USD 0.08/GB/mo) and 70% non-sensitive in public cloud (USD 0.025/GB/mo). Compute the total monthly hybrid storage cost ($1\\text{ TB} = 1{,}024\\text{ GB}$).\n(b) Subnet `192.168.10.0/24` into subnets each supporting at least 50 VMs. Give host bits, new CIDR prefix, usable hosts per subnet, number of subnets, and the network/usable/broadcast addresses of every subnet.",
      modelAnswer:
        "(a) Hybrid Cloud Storage Cost:\n- Total storage $= 10 \\times 1{,}024 = 10{,}240\\text{ GB}$.\n- Private (30%) $= 3{,}072\\text{ GB} \\implies 3{,}072 \\times 0.08 = \\text{USD } 245.76$.\n- Public (70%) $= 7{,}168\\text{ GB} \\implies 7{,}168 \\times 0.025 = \\text{USD } 179.20$.\n- Total monthly cost $= 245.76 + 179.20 = \\text{USD } 424.96$.\n(b) Virtual Network Subnetting:\n- Host bits: $2^5 - 2 = 30 < 50$; $2^6 - 2 = 62 \\ge 50 \\implies h = 6$ host bits.\n- New prefix $= 32 - 6 = /26$ (mask `255.255.255.192`); usable hosts/subnet $= 62$.\n- Borrowed bits $= 26 - 24 = 2 \\implies 2^2 = 4$ subnets; block size $= 256 - 192 = 64$.\n- Subnets:\n  1. `192.168.10.0` (usable `.1`–`.62`, broadcast `.63`)\n  2. `192.168.10.64` (usable `.65`–`.126`, broadcast `.127`)\n  3. `192.168.10.128` (usable `.129`–`.190`, broadcast `.191`)\n  4. `192.168.10.192` (usable `.193`–`.254`, broadcast `.255`).",
      rubric: [
        "2 marks: Part (a) 10,240 GB split (3,072 / 7,168), private/public costs, USD 424.96 total.",
        "2 marks: Part (b) host bits (6), /26 prefix, 62 usable hosts, 4 subnets, block size 64.",
        "2 marks: Part (b) all 4 subnet network, usable host, and broadcast addresses."
      ],
      commonTrap:
        "Using 10,000 GB instead of 10,240 GB in (a), or forgetting to subtract 2 for network + broadcast in (b)."
    },
    {
      id: "cc-wr14",
      lectureId: "lec-8",
      difficulty: "hard",
      origin: "predicted",
      source: "CC - Lecture 8.pdf (Slide 14) & CC - Lecture 9.pdf (Slides 10–15)",
      marks: 5,
      type: "numerical",
      question:
        "(a) A 32 GB RAM server runs 8 apps. Each VM needs 2 GB guest OS + 1 GB app; Containers need one 4 GB host OS + 1 GB per app. Compare total RAM and compute % RAM saved. (b) Five apps each need a 2,000-line image-import function: calculate % code saved via a shared library. (c) Six microservices (0.5 GB RAM each) run on Black Friday with 10 instances for Product Catalog and 1 each for the other 5: calculate total RAM.",
      modelAnswer:
        "(a) VM vs. Container RAM:\n- VMs: $8 \\times (2 + 1) = 24\\text{ GB}$.\n- Containers: $4\\text{ (host OS)} + 8 \\times 1 = 12\\text{ GB}$.\n- RAM saved $= 24 - 12 = 12\\text{ GB}$; Percentage saved $= (12 / 24) \\times 100\\% = 50\\%$. Containers are more resource-efficient.\n(b) Shared Library Code Savings:\n- Without library: $5 \\times 2{,}000 = 10{,}000\\text{ lines}$; With library: $2{,}000\\text{ lines}$.\n- Saved $= 8{,}000\\text{ lines} \\implies (8{,}000 / 10{,}000) \\times 100\\% = 80\\%$ code saved.\n(c) Microservices Black Friday RAM:\n- Product Catalog: $10 \\times 0.5 = 5\\text{ GB}$; Other 5 services: $5 \\times 0.5 = 2.5\\text{ GB}$.\n- Total RAM $= 5 + 2.5 = 7.5\\text{ GB}$.",
      rubric: [
        "2 marks: Part (a) 24 GB vs. 12 GB, 12 GB saved (50%).",
        "1.5 marks: Part (b) 10,000 vs. 2,000 LOC, 80% saved.",
        "1.5 marks: Part (c) 5 GB + 2.5 GB = 7.5 GB."
      ],
      commonTrap:
        "Omitting the 4 GB shared host OS in container RAM, or scaling all 6 microservices to 10 instances in (c)."
    },
    {
      id: "cc-wr15",
      lectureId: "lec-10",
      difficulty: "hard",
      origin: "predicted",
      source: "CC - Lecture 10.pdf (Slides 4, 12–16)",
      marks: 6,
      type: "numerical",
      question:
        "(a) Explain the four cloud vulnerability mitigation approaches (Shared Responsibility Model, Defense in Depth, Principle of Least Privilege, Patching & Updating).\n(b) A cloud system receives 10,000 malicious requests across three independent layers: Firewall (90% block), IDS/IPS (80% block), and Antivirus (70% block). Calculate remaining attacks after each layer, total blocked attacks, and overall blocking percentage.",
      modelAnswer:
        "(a) Four Mitigation Approaches:\n1. Shared Responsibility Model: CSP secures physical infrastructure, servers, networks, and hardware; Customer secures data, apps, IAM/permissions, encryption (at rest & in transit), strong passwords, and MFA.\n2. Defense in Depth: Stacking multiple independent security layers (firewalls, IDS/IPS, antivirus, encryption, backups, vulnerability scanners) to shrink the attack surface and ensure backup protection if one layer fails.\n3. Principle of Least Privilege: Grant users/apps only the minimum permissions required (e.g., read-only DB user cannot write/delete), limiting blast radius if compromised.\n4. Patching and Updating: Regularly fixing software vulnerabilities to block known exploits and improve performance.\n(b) Defense in Depth Calculation:\n- Layer 1 (Firewall, 90%): blocks $9{,}000 \\implies 1{,}000$ remain.\n- Layer 2 (IDS/IPS, 80%): blocks $1{,}000 \\times 0.80 = 800 \\implies 200$ remain.\n- Layer 3 (Antivirus, 70%): blocks $200 \\times 0.70 = 140 \\implies 60$ remain.\n- Total blocked $= 10{,}000 - 60 = 9{,}940$ attacks.\n- Overall blocking percentage $= (9{,}940 / 10{,}000) \\times 100\\% = 99.4\\%$.",
      rubric: [
        "3 marks: Clear explanation of all 4 mitigation approaches (0.75 mark each), clearly splitting CSP vs. Customer roles in Shared Responsibility.",
        "3 marks: Accurate layer-by-layer counts (1,000 -> 200 -> 60), 9,940 total blocked, and 99.4% overall block rate."
      ],
      commonTrap:
        "Adding layer percentages together or applying 80% and 70% to the original 10,000 instead of the surviving attacks."
    }
  ],
  flashcards: [
    {
      id: "cc-f1",
      lectureId: "lec-1",
      difficulty: "easy",
      front: "What is the road-network analogy mapping for computer networks?",
      back: "Vehicles = Data | Roads/highways = Cables, fiber, wireless | Tires/interface = Network adapters | Intersections = Routers, switches, hubs | Traffic rules = Network protocols (TCP/IP).",
      hint: "5 pairs from Lecture 1 Slide 8"
    },
    {
      id: "cc-f2",
      lectureId: "lec-1",
      difficulty: "easy",
      front: "Packet vs. Metadata vs. Network Adapter — what does each do?",
      back: "Packet: small chunk of data sent over a network. Metadata: info about the data used to order/reassemble packets. Network Adapter: divides data into packets at source and reassembles them at destination.",
      hint: "Sheet 1 Q2, Q3, Q15 & T/F #8"
    },
    {
      id: "cc-f3",
      lectureId: "lec-1",
      difficulty: "easy",
      front: "List the exact order of cloud evolution and the 5 main components of the cloud.",
      back: "Evolution: Early servers -> Server farms -> Cloud computing. 5 Components: (1) Physical Computers, (2) Virtual Computers, (3) Networking Devices, (4) Management Software (admins), (5) Service Software (users).",
      hint: "NOT 4 components! (Sheet 1 T/F #14)"
    },
    {
      id: "cc-f4",
      lectureId: "lec-1",
      difficulty: "easy",
      front: "What are the 5 essential components that make up a Data Center?",
      back: "Environmental Controls (power/cooling), Physical Security (cameras/biometrics), Storage Systems, Network Connectivity, and Redundancy & Disaster Recovery (backup power/generators/links).",
      hint: "Data centers are the physical foundation of the cloud"
    },
    {
      id: "cc-f5",
      lectureId: "lec-2",
      difficulty: "easy",
      front: "Define the 4 core characteristics of cloud computing (DSAR).",
      back: "Distributed Computing (multiple connected machines), Scalability (increase/decrease resources on demand), Availability (accessible anytime/anywhere), Resilience (continues working even when hardware fails).",
      hint: "Don't swap Scalability and Availability (Sheet 2 T/F #2)"
    },
    {
      id: "cc-f6",
      lectureId: "lec-2",
      difficulty: "easy",
      front: "What is the 'backbone' of cloud computing, and what are its 4 hardware improvements?",
      back: "Computer technology (NOT virtualization!) is the backbone. Improvements: more efficient CPUs (less energy/heat), smaller chips, solid-state drives (SSDs — no moving parts), and GPUs (fast AI/NLP/image processing).",
      hint: "Sheet 2 T/F #3 trap!"
    },
    {
      id: "cc-f7",
      lectureId: "lec-2",
      difficulty: "medium",
      front: "Distinguish Serverless Computing, Edge Computing, and Intent-Based Networking (IBN).",
      back: "Serverless: run code without managing servers; pay only when used. Edge: process data closer to where it's generated to cut latency. IBN: translate high-level business intent into automated network configuration.",
      hint: "Sheet 2 Q11, Q13 & T/F #4, #9, #10"
    },
    {
      id: "cc-f8",
      lectureId: "lec-2",
      difficulty: "easy",
      front: "What does SSO stand for, and why did IPv6 replace IPv4?",
      back: "SSO = Single Sign-On (one cloud account accesses multiple services). IPv4 had a limited pool of IP addresses; IPv6 provides a vastly larger address space for Internet-connected devices.",
      hint: "Sheet 2 Q14 & T/F #8"
    },
    {
      id: "cc-f9",
      lectureId: "lec-3",
      difficulty: "easy",
      front: "What is the Turing Test threshold, and what are the 4 ways Cloud enables AI?",
      back: "Passes if 30% of humans cannot distinguish it from a human (passed in 2014). 4 Cloud-AI Enablers: Data Storage (TB training sets), Processing Power (millions of CPUs), High Availability (offload from phones), Experimental Opportunities (e.g., IBM Quantum).",
      hint: "D-P-H-E"
    },
    {
      id: "cc-f10",
      lectureId: "lec-3",
      difficulty: "medium",
      front: "How does MIT's IoT 'Slot-Based Intersection' (2016) work in 4 steps?",
      back: "(1) Vehicles share speed/distance/trajectory & elect a leader -> (2) Leader sets priority -> (3) Leader assigns RED to its own lane and GREEN to perpendicular street -> (4) Leadership transfers to a vehicle in the perpendicular flow.",
      hint: "Leader gives GREEN to the cross street, not itself!"
    },
    {
      id: "cc-f11",
      lectureId: "lec-3",
      difficulty: "easy",
      front: "Match the 4 Lecture 3 analogies to IaaS, PaaS, SaaS, and DBaaS.",
      back: "IaaS = Empty kitchen with utilities | PaaS = Fully equipped kitchen | SaaS = Renting a car | DBaaS = Renting a fully managed storage facility.",
      hint: "Kitchen empty vs. equipped!"
    },
    {
      id: "cc-f12",
      lectureId: "lec-3",
      difficulty: "easy",
      front: "What is the garden analogy for Proprietary vs. Open-Source software?",
      back: "Proprietary = growing vegetables to sell for profit (private code, paid license, restricted). Open-Source = community garden (public code, shared collaboration, modifiable under license).",
      hint: "Lecture 3 Slide 22"
    },
    {
      id: "cc-f13",
      lectureId: "lec-4",
      difficulty: "easy",
      front: "Internet vs. Cloud analogy — which is the highway and which is the warehouse?",
      back: "Internet = Highway (connects devices worldwide). Cloud = Warehouse (remote servers providing storage, processing, and services). Neither is managed by a single company.",
      hint: "Lecture 4 Slide 3"
    },
    {
      id: "cc-f14",
      lectureId: "lec-4",
      difficulty: "medium",
      front: "What are the signature strengths & services of IBM Cloud, Azure, and AWS?",
      back: "IBM: Hybrid cloud, AI/NLP, Quantum (Watson, OpenShift, Code Engine, Qiskit). Azure: Enterprise support, MS integration, partner ecosystem, gaming (MS 365, Teams, PlayFab). AWS: Broad portfolio, community, CDN, analytics, AI (S3, CloudFront, EMR, Kinesis, QuickSight, SageMaker, Rekognition).",
      hint: "Lecture 4 Slides 5–11"
    },
    {
      id: "cc-f15",
      lectureId: "lec-4",
      difficulty: "medium",
      front: "Differentiate Nextcloud, OpenStack, OpenShift, and Eucalyptus + LAMP stack.",
      back: "Nextcloud = file storage & collaboration | OpenStack = cloud IaaS management | OpenShift = PaaS app dev/deploy | Eucalyptus = private/hybrid IaaS (AWS-compatible). LAMP = Linux, Apache, MySQL/MariaDB, PHP.",
      hint: "Lecture 4 Slides 12–13"
    },
    {
      id: "cc-f16",
      lectureId: "lec-5",
      difficulty: "medium",
      front: "Scaling Up (Vertical) vs. Scaling Out (Horizontal) — what is the core difference?",
      back: "Scaling Up (Vertical) = bigger machine (add RAM, storage GB, CPU/vCPU to an existing VM). Scaling Out (Horizontal) = more machines (add/remove replicated instances to share traffic).",
      hint: "Bigger box vs. More boxes"
    },
    {
      id: "cc-f17",
      lectureId: "lec-5",
      difficulty: "medium",
      front: "Demand-Based Scaling vs. Scheduled Scaling — give trigger and lecture example for each.",
      back: "Demand-Based: triggered by actual live traffic spikes (ABC Media / Nice Hands celebrity promo, +1 instance per +25% traffic up to 5). Scheduled: triggered at predefined times from historical logs (University Library: Mon–Tue peak, weekend low).",
      hint: "Live surge vs. Calendar schedule"
    },
    {
      id: "cc-f18",
      lectureId: "lec-5",
      difficulty: "hard",
      front: "What are the SLA downtime (99.9% over 30 days) and minimum-server formulas?",
      back: "30 days = 720 hrs = 43,200 min -> 99.9% allows $43{,}200 \\times 0.001 = 43.2\\text{ min} = 0.72\\text{ hr}$. Minimum servers $= \\lceil \\text{Demand} / \\text{Capacity} \\rceil$ (always ceiling!); Utilization $= \\frac{\\text{Demand}}{N \\times \\text{Capacity}} \\times 100\\%$.",
      hint: "Never round server counts down!"
    },
    {
      id: "cc-f19",
      lectureId: "lec-6",
      difficulty: "hard",
      front: "Formula for availability of $n$ independent redundant servers each with failure probability $p$?",
      back: "Service fails only if all $n$ fail: $P(\\text{all fail}) = p^n$, so $P(\\text{available}) = 1 - p^n$. For $n=3, p=0.04$: $1 - 0.04^3 = 1 - 0.000064 = 0.999936 = 99.9936\\%$.",
      hint: "NOT $(1-p)^n$!"
    },
    {
      id: "cc-f20",
      lectureId: "lec-6",
      difficulty: "hard",
      front: "What are the exact binary unit values for KB, MB, GB, and TB used in Lecture 6?",
      back: "$1\\text{ KB} = 2^{10} = 1{,}024\\text{ B}$, $1\\text{ MB} = 2^{20} = 1{,}048{,}576\\text{ B}$, $1\\text{ GB} = 2^{30} = 1{,}073{,}741{,}824\\text{ B}$, $1\\text{ TB} = 2^{40} = 1{,}099{,}511{,}627{,}776\\text{ B}$. Shortcut: $\\text{GB} = \\text{MB} / 1{,}024$.",
      hint: "Always use powers of 2, not powers of 10"
    },
    {
      id: "cc-f21",
      lectureId: "lec-7",
      difficulty: "medium",
      front: "How do Public, Private, Hybrid, and Multi-Cloud storage models differ?",
      back: "Public = shared provider infra (elastic, pay-as-you-go); Private = dedicated infra (strict security/compliance); Hybrid = private (sensitive) + public (non-sensitive); Multi-Cloud = multiple public providers (avoids vendor lock-in).",
      hint: "Hybrid = Priv+Pub; Multi = Multiple Public"
    },
    {
      id: "cc-f22",
      lectureId: "lec-7",
      difficulty: "medium",
      front: "Name the 4 layers of a Virtual Network from bottom to top.",
      back: "1. Hardware Layer (physical routers/servers) -> 2. Network Virtualization Layer (creates/manages virtual networks) -> 3. Virtual Network Layer (virtual routers, switches, firewalls, DHCP, DNS) -> 4. Applications & Services Layer.",
      hint: "H -> NV -> VN -> Apps"
    },
    {
      id: "cc-f23",
      lectureId: "lec-7",
      difficulty: "hard",
      front: "How do you subnet `192.168.10.0/24` for at least 50 VMs per subnet?",
      back: "Need $2^h - 2 \\ge 50 \\implies h = 6$ ($62$ usable hosts). Prefix $= 32 - 6 = /26$, borrowed bits $= 2 \\implies 4$ subnets, block size $= 64$: `.0`, `.64`, `.128`, `.192`.",
      hint: "Always subtract 2 for network + broadcast!"
    },
    {
      id: "cc-f24",
      lectureId: "lec-8",
      difficulty: "medium",
      front: "VM vs. Container: abstraction level, OS, startup speed, and isolation?",
      back: "VM: Hardware abstraction, own guest OS (can run mixed OSes), slower startup, heavier RAM, STRONGER isolation. Container: OS abstraction, shares host OS, starts in seconds, lightweight, LESS isolation than VMs.",
      hint: "Lunchbox analogy for containers"
    },
    {
      id: "cc-f25",
      lectureId: "lec-8",
      difficulty: "medium",
      front: "Docker vs. Kubernetes vs. Podman — key architectural traits?",
      back: "Docker: Client + background Daemon, CLI/GUI, Swarm orchestration. Kubernetes: Cluster orchestration of Pods (smallest deployable unit), self-healing, load balancing, `kubectl`, RBAC. Podman: Daemonless, rootless, supports Pods.",
      hint: "Podman = no daemon, no root"
    },
    {
      id: "cc-f26",
      lectureId: "lec-8",
      difficulty: "hard",
      front: "What is the formula to compare VM RAM vs. Container RAM for $N$ apps?",
      back: "$\\text{VM RAM} = N \\times (\\text{Guest OS} + \\text{App})$ vs. $\\text{Container RAM} = \\text{Host OS} + N \\times \\text{App}$. For 8 apps (2 GB guest, 4 GB host, 1 GB app): 24 GB vs. 12 GB = 50% RAM saved.",
      hint: "Add Host OS ONCE for containers!"
    },
    {
      id: "cc-f27",
      lectureId: "lec-9",
      difficulty: "medium",
      front: "What are the 5 steps to deploy a microservice using containers?",
      back: "(1) Write code -> (2) Create container image (Docker) -> (3) Test locally (Docker Compose) -> (4) Publish versioned image to a Container Registry (Docker Hub / ACR) -> (5) Deploy via Kubernetes or Docker Swarm.",
      hint: "W-C-T-P-D"
    },
    {
      id: "cc-f28",
      lectureId: "lec-9",
      difficulty: "easy",
      front: "What is a 'Front Door Identity', and what is the brute-force combination formula?",
      back: "Front Door Identity = username + password digital identity (like a building entrance guard). Search space $= C^L$ (character set size $C$ to the power of password length $L$).",
      hint: "$62^7$ (~59 min) vs. $94^{12}$ (~15.1M years) at $10^9$/sec"
    },
    {
      id: "cc-f29",
      lectureId: "lec-10",
      difficulty: "easy",
      front: "Contrast Encryption in Transit, Encryption at Rest, and Heuristics.",
      back: "In Transit: encrypts data moving across the internet (e.g., messages). At Rest: encrypts stored cloud data (e.g., employee records). Heuristics: behavior analysis flagging unusual patterns (e.g., card suddenly used abroad).",
      hint: "Moving vs. Stored vs. Behavior pattern"
    },
    {
      id: "cc-f30",
      lectureId: "lec-10",
      difficulty: "medium",
      front: "State the CIA triad, HIPAA vs. PCI DSS, and the 5 compliance best practices.",
      back: "CIA = Confidentiality, Integrity, Availability. HIPAA = US personal health info; PCI DSS = credit card info. 5 Best Practices: Assess -> Control -> Monitor -> Educate -> Review.",
      hint: "A-C-M-E-R"
    },
    {
      id: "cc-f31",
      lectureId: "lec-10",
      difficulty: "medium",
      front: "What are the 5 common Cloud Vulnerabilities and 4 Mitigation Approaches?",
      back: "5 Vulnerabilities: Misconfiguration, Poor Access Management (Phishing/Brute Force), Insecure APIs, System Vulnerabilities, Lack of Monitoring. 4 Mitigations: Shared Responsibility Model, Defense in Depth, Principle of Least Privilege, Patching & Updating.",
      hint: "Vulns = M-P-I-S-L | Mitigations = S-D-L-P"
    },
    {
      id: "cc-f32",
      lectureId: "lec-10",
      difficulty: "hard",
      front: "What are the formulas for Expected Annual Loss (ALE) and cascaded Defense in Depth?",
      back: "$\\text{EAL} = \\sum (\\text{Likelihood}_i \\times \\text{Impact}_i)$; $\\text{Net Saving} = \\text{Risk Reduction} - \\text{Cost}$. Defense in Depth overall block rate $= 1 - (1-b_1)(1-b_2)(1-b_3)$ (e.g., 90%, 80%, 70% -> $1 - 0.1\\times 0.2\\times 0.3 = 99.4\\%$).",
      hint: "Multiply surviving fractions — never add block percentages!"
    }
  ],
  mockExam: {
    title: "Cloud Computing — 75-MCQ Open-Slides Final Mock (Bubble Sheet)",
    durationMinutes: 120,
    totalMarks: 75,
    instructions: "Matches your official final exam announcement: 75 MCQs, Bubble Sheet, Open Slides (1 mark per MCQ). Practice fast slide lookup, spot wording traps, and verify every calculation.",
    sections: [
      {
        name: "Section A: Fast Slide Lookup, Foundations & Core Terms (Easy)",
        difficulty: "easy",
        marks: 25,
        mcqIds: ["cc-q1","cc-q2","cc-q3","cc-q4","cc-q5","cc-q6","cc-q7","cc-q8","cc-q9","cc-q10","cc-q16","cc-q17","cc-q18","cc-q20","cc-q21","cc-q53","cc-q54","cc-q56","cc-q59","cc-q60","cc-q61","cc-q64","cc-q65","cc-q66","cc-q81"],
        writtenIds: []
      },
      {
        name: "Section B: Models, Comparisons, Scenarios & Azure Labs (Medium)",
        difficulty: "medium",
        marks: 25,
        mcqIds: ["cc-q26","cc-q28","cc-q31","cc-q33","cc-q36","cc-q37","cc-q38","cc-q44","cc-q47","cc-q48","cc-q55","cc-q57","cc-q58","cc-q62","cc-q63","cc-q67","cc-q68","cc-q70","cc-q71","cc-q74","cc-q76","cc-q82","cc-q84","cc-q89","cc-q90"],
        writtenIds: []
      },
      {
        name: "Section C: Calculations, Subnetting, Security & Exam Traps (Hard)",
        difficulty: "hard",
        marks: 25,
        mcqIds: ["cc-q39","cc-q40","cc-q41","cc-q42","cc-q43","cc-q46","cc-q50","cc-q52","cc-q69","cc-q72","cc-q73","cc-q75","cc-q77","cc-q78","cc-q79","cc-q80","cc-q83","cc-q85","cc-q86","cc-q87","cc-q92","cc-q95","cc-q98","cc-q99","cc-q100"],
        writtenIds: []
      }
    ]
  }
};
