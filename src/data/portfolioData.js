export const personalInfo = {
  name: "Mohan Shankar G",
  title: "Full Stack Developer | AI & Computer Vision Engineer",
  intro:
    "I build web applications and computer vision systems using React, Node.js, and Python. My experience includes government complaint management platforms, highway asset detection, vehicle tracking, and e-commerce applications.",
  location: "Nidadavole, AP, India",
  phone: "+91 8985338792",
  whatsapp: "918985338792",
  email: "mohan.shankar62892@gmail.com",
  linkedin: "https://linkedin.com/in/mohan-shankar-1598432b7",
  github: "https://github.com/mohanShankarG",
  resumePdfUrl: "./Mohan_Shankar_Resume.pdf",
  profileImage: "", // Set to a local asset path (e.g. "./profile.jpg") when a genuine photo is added
  availability: "Open to Work",
  experienceYears: "3+",
  currentCompany: "Satra Service and Solutions Pvt. Ltd.",
  specializations: [
    "Full Stack Web",
    "Computer Vision",
    "Backend APIs",
    "Embedded Systems",
  ],
  stats: [
    { label: "Years Experience", value: "3+" },
    { label: "Projects", value: "7" },
    { label: "Roles", value: "3" },
  ],
};

export const professionalSummary =
  "Full Stack Developer with 3+ years of experience building web applications, REST APIs, and computer vision pipelines using React.js, Node.js, Express.js, MongoDB, PostgreSQL, and Python. Experienced in government platforms, highway asset detection, vehicle tracking, and embedded prototypes.";

export const aboutContent = {
  paragraphs: [
    "My career began in embedded systems and robotics, where I worked on assistive technologies and sensor-based applications. I later moved into full-stack development and SAP integration.",
    "Today, I work on government applications, computer vision, and highway infrastructure projects, combining web development with AI-powered automation.",
  ],
  specializations: [
    {
      icon: "Code2",
      title: "Full Stack Development",
      desc: "Building responsive interfaces and REST APIs with React.js, Node.js, and Express.js.",
    },
    {
      icon: "Eye",
      title: "AI & Computer Vision",
      desc: "Developing object detection and tracking pipelines with Python, YOLO, and OpenCV.",
    },
    {
      icon: "Zap",
      title: "Backend & Automation",
      desc: "Implementing role-based access, Redis queues, and scheduled Cron jobs.",
    },
    {
      icon: "Cpu",
      title: "Embedded Systems & IoT",
      desc: "Prototyping sensor-driven assistive devices with Raspberry Pi and Embedded C.",
    },
  ],
};

export const skillsData = {
  frontend: {
    title: "Frontend",
    icon: "Layout",
    skills: [
      "React.js",
      "JavaScript",
      "AngularJS",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Material UI",
    ],
  },
  backend: {
    title: "Backend",
    icon: "Server",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT",
      "RBAC",
      "Cron Jobs",
      "SAP ABAP",
    ],
  },
  databases: {
    title: "Databases",
    icon: "Database",
    skills: [
      "MongoDB",
      "PostgreSQL",
      "MySQL",
      "Redis",
      "Prisma",
      "Mongoose",
    ],
  },
  aiAndVision: {
    title: "AI & Computer Vision",
    icon: "Eye",
    skills: [
      "Python",
      "PyTorch",
      "YOLO",
      "OpenCV",
      "BoT-SORT",
      "ByteTrack",
      "Label Studio",
      "LabelImg",
    ],
  },
  cloudAndTools: {
    title: "Cloud & Tools",
    icon: "Wrench",
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "Postman",
      "Vercel",
      "Render",
      "Cloudinary",
    ],
  },
  embedded: {
    title: "Embedded & IoT",
    icon: "Cpu",
    skills: [
      "Raspberry Pi",
      "Embedded C",
      "ROS",
      "MQTT",
      "LiDAR",
      "Sensors",
      "GPIO",
    ],
  },
};

export const experienceData = [
  {
    role: "Full Stack Developer",
    company: "Satra Service and Solutions Pvt. Ltd.",
    location: "Ahmedabad, Gujarat / Remote",
    period: "Dec 2024 – Present",
    type: "Full-Time",
    highlights: [
      "Built complaint management and audit dashboard modules for the GujMarg road safety portal using React.js, Node.js, and Express.js.",
      "Implemented jurisdiction-based officer assignment, escalation tracking up to the CMO, and role-based access control.",
      "Integrated YOLOv11 road asset detection into Redis batch queues with chainage-based deduplication and PostgreSQL/Prisma storage.",
      "Developed Python, OpenCV, and BoT-SORT vehicle tracking pipelines alongside scheduled Cron jobs for rankings and record archival.",
    ],
    tech: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Python", "YOLO", "BoT-SORT", "Redis"],
  },
  {
    role: "Full Stack & SAP ABAP Integration Developer",
    company: "Synozon Technology",
    location: "India",
    period: "Aug 2023 – Oct 2024",
    type: "Internship",
    highlights: [
      "Developed CRM modules using React.js, JavaScript, Node.js, and Express.js for customer and order tracking.",
      "Built REST APIs supporting account workflows, authentication, and backend data synchronization.",
      "Integrated SAP ABAP services and middleware to synchronize customer records and business transactions.",
      "Managed MongoDB data operations and validated API endpoints using Postman test collections.",
    ],
    tech: ["React.js", "Node.js", "Express.js", "JavaScript", "MongoDB", "SAP ABAP", "REST APIs", "Postman"],
  },
  {
    role: "Embedded Developer / Jr. Software Engineer",
    company: "Pantech Solutions R&D",
    location: "India",
    period: "Dec 2021 – Mar 2023",
    type: "Full-Time",
    highlights: [
      "Developed embedded prototypes and assistive robotics projects using Embedded C, C/C++, Python, and Arduino.",
      "Integrated ultrasonic, IR, LiDAR, IMU, and environmental sensors with motor drivers on Raspberry Pi.",
      "Built prototype software for a smart assistive wheelchair, an elderly care robot, and an EV prototype.",
      "Implemented messaging bot webhook notifications as prototype emergency alert workflows.",
    ],
    tech: ["Raspberry Pi", "Embedded C", "Python", "Arduino", "Sensors", "Robotics", "ROS", "MQTT"],
  },
];

export const projectsData = [
  {
    id: "gujmarg",
    title: "GujMarg – Road Safety Portal",
    subtitle: "Gujarat Government Complaint Management",
    category: "Full Stack Web",
    badge: "Government Project",
    period: "2024 – Present",
    client: "Gujarat Government / Satra Service and Solutions",
    description:
      "A government road safety platform that allows citizens to report road issues, assigns complaints to responsible officers, and tracks resolution through hierarchical escalation and audit workflows.",
    highlights: [
      "Automated officer assignment based on jurisdiction and issue category",
      "Hierarchical SLA escalation tracking up to the Chief Minister's Office (CMO)",
      "Web Audit, Citizen Audit, and scheduled Cron jobs for rankings and archival",
    ],
    tech: ["React.js", "Node.js", "Express.js", "PostgreSQL", "RBAC", "Cron Jobs"],
    modal: {
      overview:
        "A citizen-facing road safety and complaint management portal built for Gujarat Government civic operations with end-to-end complaint lifecycle tracking.",
      problem:
        "Road damage complaints needed consistent routing to the right field officers, transparent status tracking, and structured escalation when unresolved.",
      contribution: [
        "Developed React.js dashboard interfaces and Web Audit / Citizen Audit modules.",
        "Built Node.js and Express.js REST APIs with server-side pagination, sorting, and filtering.",
        "Implemented automated officer assignment, RBAC route guards, and hierarchical escalation logic.",
        "Set up scheduled Cron jobs for daily officer ranking updates and automated record archival.",
      ],
      features: [
        "Citizen complaint submission with location coordinates and media attachments",
        "Automated jurisdiction and category-based officer assignment",
        "Multi-level escalation workflow up to the CMO",
        "Role-based access control for admin, supervisor, and field-officer roles",
        "Server-side pagination, multi-column sorting, and status filters",
        "Scheduled Cron jobs for officer rankings and archival",
      ],
      architecture: {
        Frontend: "React.js, Material UI, Vite, Axios",
        Backend: "Node.js, Express.js, Cron Jobs",
        Database: "PostgreSQL, MongoDB",
        Security: "JWT, RBAC, Input Validation",
      },
      challenges: [
        "Coordinating hierarchical escalation rules across multiple officer roles without duplicate assignments.",
        "Keeping complaint listing tables responsive with server-side filtering and pagination.",
      ],
      results: [
        "Unified complaint intake, officer resolution tracking, and audit reporting in one portal.",
        "Automated recurring ranking calculations and closed-record archival through scheduled jobs.",
      ],
      fullTech: ["React.js", "Material UI", "Node.js", "Express.js", "PostgreSQL", "MongoDB", "JWT", "RBAC", "Cron Jobs"],
    },
  },
  {
    id: "road-asset-detection",
    title: "Road Asset Detection System",
    subtitle: "Highway Survey Computer Vision Pipeline",
    category: "AI & Computer Vision",
    badge: "Computer Vision",
    period: "2025 – Present",
    client: "Satra Service and Solutions",
    description:
      "A computer vision system that identifies road signs, kilometre stones, and other highway assets from survey images and videos using YOLO and automated batch processing.",
    highlights: [
      "YOLOv11 detection for guard rails, signage, and kilometre stones",
      "Asynchronous batch inference managed with Redis task queues",
      "Chainage-based deduplication to prevent repeat counts across frames",
    ],
    tech: ["Python", "YOLO", "OpenCV", "Redis", "PostgreSQL", "Prisma"],
    modal: {
      overview:
        "An automated highway inspection pipeline that processes survey images and video feeds to detect, classify, and catalog roadside safety assets.",
      problem:
        "Manually reviewing highway survey footage to inventory signs, guard rails, and kilometre stones is slow and prone to duplicate counting across overlapping video frames.",
      contribution: [
        "Integrated custom YOLOv11 inference into automated batch-processing pipelines.",
        "Implemented Redis-backed worker queues to handle survey frame batches asynchronously.",
        "Built chainage-based deduplication logic to merge repeated detections across consecutive frames.",
        "Connected detection outputs to PostgreSQL using Prisma ORM for reporting.",
      ],
      features: [
        "YOLOv11 asset detection for signage, guard rails, and kilometre stones",
        "Batch inference pipeline for survey video feeds and dashcam images",
        "Asynchronous job queue processing with Redis workers",
        "Chainage-based spatial deduplication across consecutive frames",
        "Structured inspection outputs with bounding boxes and confidence scores",
      ],
      architecture: {
        Model: "YOLOv11 (custom road asset classes)",
        Processing: "Python, OpenCV, Batch Inference",
        Queue: "Redis Task Queue & Worker Processes",
        Backend: "Node.js, Express.js, Prisma, PostgreSQL",
      },
      challenges: [
        "Preventing identical roadside assets from being counted repeatedly across consecutive video frames.",
        "Avoiding processing bottlenecks during large video survey batches using queue workers.",
      ],
      results: [
        "Streamlined road furniture cataloging from raw video surveys into structured database records.",
      ],
      fullTech: ["Python", "YOLOv11", "PyTorch", "OpenCV", "Redis", "Node.js", "Express.js", "PostgreSQL", "Prisma"],
    },
  },
  {
    id: "nirupaa",
    title: "Nirupaa – Fashion E-Commerce",
    subtitle: "Full-Stack Retail Web Application",
    category: "Full Stack Web",
    badge: "Personal Project",
    period: "2024 – Present",
    client: "Personal Project",
    description:
      "A full-stack fashion e-commerce application featuring product browsing, search, filtering, shopping cart, checkout, user authentication, and an admin dashboard for managing products, images, and orders.",
    highlights: [
      "Responsive React storefront with category, size, and price filtering",
      "JWT authentication, RBAC, cart state, and order checkout flows",
      "Image optimization pipeline using Multer, Sharp, and Cloudinary",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Cloudinary"],
    modal: {
      overview:
        "A full-stack clothing store built with React.js, Node.js, Express.js, and MongoDB covering storefront shopping, authentication, media handling, and admin management.",
      contribution: [
        "Designed and built the React storefront, filtering, cart, checkout, and admin dashboard.",
        "Created REST APIs for products, users, authentication, and order workflows.",
        "Implemented JWT authentication and role-based access control for admin routes.",
        "Added image processing with Multer, Sharp, and Cloudinary storage.",
      ],
      features: [
        "Product catalog with dynamic search, category, and price filtering",
        "Shopping cart and checkout order flow",
        "JWT-based authentication and role-based admin access",
        "Admin dashboard for managing products, inventory, and orders",
        "Automated image resizing and compression via Sharp and Multer",
        "Cloudinary media storage and Vercel/Render deployment",
      ],
      architecture: {
        Frontend: "React.js, Tailwind CSS",
        Backend: "Node.js, Express.js, REST APIs",
        Database: "MongoDB, Mongoose",
        Media: "Multer, Sharp, Cloudinary",
        Deployment: "Vercel, Render",
      },
      challenges: [
        "Optimizing uploaded product images for fast storefront loading without manual resizing.",
        "Maintaining clean separation between customer storefront routes and admin controls.",
      ],
      fullTech: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "REST APIs", "JWT", "RBAC", "MongoDB", "Mongoose", "Cloudinary", "Multer", "Sharp", "Vercel", "Render"],
    },
  },
  {
    id: "vehicle-detection",
    title: "Vehicle Detection & Tracking",
    subtitle: "Traffic Video Analytics Pipeline",
    category: "AI & Computer Vision",
    badge: "Computer Vision",
    period: "2024 – Present",
    client: "Satra Service and Solutions",
    description:
      "A computer vision application that detects and tracks vehicles across traffic videos using YOLO, OpenCV, and BoT-SORT, supported by annotated datasets for traffic density analysis.",
    highlights: [
      "Multi-object vehicle detection and tracking with YOLO and BoT-SORT",
      "Frame preprocessing and video analytics built in Python and OpenCV",
      "Dataset preparation and annotation using LabelImg and Label Studio",
    ],
    tech: ["Python", "PyTorch", "YOLO", "OpenCV", "BoT-SORT", "Label Studio"],
    modal: {
      overview:
        "A video-processing pipeline for detecting vehicle classes and tracking trajectories across highway traffic footage.",
      problem:
        "Analyzing traffic volume and congestion from raw highway video requires persistent vehicle tracking rather than single-frame detection alone.",
      contribution: [
        "Built vehicle detection and multi-object tracking scripts in Python and OpenCV.",
        "Configured BoT-SORT to maintain vehicle IDs across consecutive video frames.",
        "Annotated and curated training datasets using LabelImg and Label Studio.",
      ],
      features: [
        "YOLO-based vehicle detection across multiple vehicle classes",
        "Continuous trajectory tracking using BoT-SORT",
        "OpenCV preprocessing for video frame streams",
        "Dataset annotation workflow with Label Studio and LabelImg",
        "Traffic volume output to support corridor density analysis",
      ],
      architecture: {
        Detection: "Python, PyTorch, YOLO",
        Tracking: "BoT-SORT",
        Video: "OpenCV",
        Annotation: "Label Studio, LabelImg",
      },
      challenges: [
        "Maintaining consistent tracking IDs during partial occlusions and varying vehicle speeds.",
      ],
      fullTech: ["Python", "PyTorch", "YOLO", "BoT-SORT", "OpenCV", "Label Studio", "LabelImg"],
    },
  },
  {
    id: "crm-sap",
    title: "CRM & SAP Integration",
    subtitle: "Customer Records & Backend Sync",
    category: "Full Stack Web",
    badge: "Enterprise Integration",
    period: "2023 – 2024",
    client: "Synozon Technology",
    description:
      "A full-stack customer relationship management application integrated with SAP ABAP services to manage customer records, sales workflows, and backend data synchronization through REST APIs and MongoDB.",
    highlights: [
      "React.js UI for customer profiles, account hierarchies, and orders",
      "Node.js and Express.js REST APIs synchronized with SAP ABAP services",
      "MongoDB persistence with Postman collections for API verification",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "SAP ABAP", "Postman"],
    modal: {
      overview:
        "A CRM web application connecting customer-facing React interfaces and Node.js/Express.js APIs with SAP ABAP backend workflows.",
      problem:
        "Customer interactions, ticket updates, and order records needed consistent synchronization between web CRM workflows and SAP ABAP backend tables.",
      contribution: [
        "Built CRM screens using React.js and JavaScript for customer and order tracking.",
        "Developed Node.js and Express.js REST APIs for account and workflow operations.",
        "Worked on SAP ABAP integration, RFCs, and ticket/order synchronization.",
        "Managed MongoDB queries and tested API endpoints using Postman.",
      ],
      features: [
        "Customer profile, interaction history, and order-tracking modules",
        "REST API layer connecting frontend workflows with SAP ABAP services",
        "MongoDB Atlas and Compass workflows for record management and inspection",
        "Postman test collections and OAuth 2.0 authentication support",
      ],
      architecture: {
        Frontend: "React.js, JavaScript",
        Backend: "Node.js, Express.js, REST APIs",
        Integration: "SAP ABAP (RFCs, B2B Ticket Sync)",
        Database: "MongoDB",
        Testing: "Postman, OAuth 2.0",
      },
      challenges: [
        "Aligning asynchronous REST payloads with legacy SAP ABAP data formats.",
      ],
      results: [
        "Streamlined synchronization between customer support records and backend order workflows.",
      ],
      fullTech: ["React.js", "JavaScript", "Node.js", "Express.js", "REST APIs", "MongoDB", "SAP ABAP", "Postman", "OAuth 2.0"],
    },
  },
  {
    id: "smart-wheelchair",
    title: "Smart Assistive Wheelchair",
    subtitle: "Sensor-Based Mobility Prototype",
    category: "Embedded / IoT",
    badge: "Prototype",
    period: "2021 – 2023",
    client: "Pantech Solutions R&D",
    description:
      "An assistive mobility prototype built with Raspberry Pi, ultrasonic and IR obstacle sensors, automated motor control, and prototype emergency notification alerts via messaging bot webhooks.",
    highlights: [
      "Ultrasonic and IR sensors for obstacle detection and automatic stopping",
      "Embedded motor control written in Python and Embedded C",
      "Prototype alert workflow sending location notifications via bot webhooks",
    ],
    tech: ["Raspberry Pi", "Embedded C", "Python", "Sensors", "GPIO", "MQTT"],
    modal: {
      overview:
        "An embedded assistive wheelchair prototype exploring sensor-driven obstacle avoidance, automated motor braking, and emergency alert messaging.",
      contribution: [
        "Integrated ultrasonic and IR sensors with motor drivers via GPIO.",
        "Wrote obstacle-detection and automatic stop control logic in Python and Embedded C.",
        "Implemented prototype webhook alert integration to notify configured contacts.",
      ],
      features: [
        "Real-time obstacle proximity sensing using ultrasonic and IR modules",
        "Automated motor deceleration and emergency stop on close obstacles",
        "Prototype alert dispatch via messaging bot webhooks (demonstration/test setup)",
        "Companion EV prototype work covering battery monitoring and PWM motor control",
      ],
      architecture: {
        Controller: "Raspberry Pi (Linux SBC), GPIO",
        Sensors: "Ultrasonic, IR, Gyro/Accelerometer",
        Actuation: "Relays, Motor Drivers",
        Firmware: "Python, Embedded C, C++",
        Alerts: "Messaging Bot Webhooks (Prototype)",
      },
      challenges: [
        "Filtering noisy sensor readings to avoid false emergency stops during movement.",
      ],
      fullTech: ["Raspberry Pi", "Embedded C", "C/C++", "Python", "Sensors", "GPIO", "Robotics"],
    },
  },
  {
    id: "elderly-care-robot",
    title: "Elderly Care Robot",
    subtitle: "Assistive Monitoring Robot Prototype",
    category: "Embedded / IoT",
    badge: "Prototype",
    period: "2022 – 2023",
    client: "Pantech Solutions R&D",
    description:
      "A robotic assistance prototype combining environmental and vital-sign sensors, room navigation, camera-based fall detection, spoken medication reminders, and prototype emergency alert workflows to support elderly care.",
    highlights: [
      "Vital-sign and climate sensing with MAX30102 and DHT22 modules",
      "LiDAR navigation, IR track guidance, and MPU6050 tilt stability",
      "Camera fall detection (YOLOv8) with spoken reminders and prototype alerts",
    ],
    tech: ["Raspberry Pi", "ROS", "Python", "LiDAR", "YOLO", "MQTT"],
    modal: {
      overview:
        "An assistive healthcare robot prototype designed to demonstrate remote patient monitoring, room navigation, medication reminders, and alert workflows when a caregiver is away.",
      contribution: [
        "Integrated MAX30102 pulse oximeter, DHT22 climate, and MPU6050 IMU sensors.",
        "Implemented LiDAR room mapping, IR track following, and ROS motor control.",
        "Added YOLOv8 camera-based pose/fall detection and text-to-speech medication prompts.",
        "Built a prototype MQTT web dashboard and automated alert notification script.",
      ],
      features: [
        "Heart rate/SpO2 sensing (MAX30102) and ambient climate monitoring (DHT22)",
        "Room mapping and navigation with LiDAR and IR floor-track sensors",
        "Tilt and impact monitoring via 6-axis IMU (MPU6050)",
        "Camera-based pose estimation and fall detection using YOLOv8 and PyTorch",
        "Text-to-speech (TTS) reminders for medication schedules",
        "Prototype buzzer and messaging-bot alert workflow for configured test contacts",
      ],
      architecture: {
        Controller: "Raspberry Pi, ROS, DC Geared Motors",
        Sensors: "MAX30102, DHT22, MPU6050, IR, Ultrasonic",
        Navigation: "LiDAR SLAM, IR Track Guidance",
        Vision: "Web Camera, YOLOv8, PyTorch, OpenCV",
        AudioAndUI: "Text-to-Speech (TTS), MQTT, HTML/CSS/JS Dashboard",
      },
      challenges: [
        "Coordinating navigation, sensor polling, and vision inference on constrained embedded hardware.",
      ],
      fullTech: ["Raspberry Pi", "ROS", "Python", "LiDAR", "YOLOv8", "PyTorch", "OpenCV", "MQTT", "Sensors", "TTS", "JavaScript"],
    },
  },
];

export const systemPipelines = [
  {
    id: "gujmarg-flow",
    tabLabel: "GujMarg",
    title: "GujMarg Complaint & Escalation Flow",
    steps: [
      {
        step: "01",
        title: "Complaint Submission",
        desc: "Citizens submit road issues with location coordinates and supporting media.",
      },
      {
        step: "02",
        title: "Automated Assignment",
        desc: "The backend routes complaints to the responsible officer by jurisdiction and category.",
      },
      {
        step: "03",
        title: "SLA Escalation",
        desc: "Scheduled checks escalate unresolved complaints hierarchically up to the CMO.",
      },
      {
        step: "04",
        title: "Resolution & Audit",
        desc: "Officers update repair status with proof photos for citizen and web audit review.",
      },
      {
        step: "05",
        title: "Ranking & Archival",
        desc: "Daily Cron jobs update officer rankings and archive closed records.",
      },
    ],
  },
  {
    id: "vision-flow",
    tabLabel: "Road Asset Detection",
    title: "Road Asset Detection Pipeline",
    steps: [
      {
        step: "01",
        title: "Video Ingestion",
        desc: "Survey video footage is ingested and split into frame batches.",
      },
      {
        step: "02",
        title: "Redis Job Queue",
        desc: "Worker processes pull frame batches asynchronously from Redis.",
      },
      {
        step: "03",
        title: "YOLO Inference",
        desc: "YOLOv11 detects road signs, guard rails, and kilometre stones with bounding boxes.",
      },
      {
        step: "04",
        title: "Deduplication",
        desc: "Chainage-based matching removes repeat detections across adjacent frames.",
      },
      {
        step: "05",
        title: "Database Sync",
        desc: "Structured asset records are stored in PostgreSQL through Prisma ORM.",
      },
    ],
  },
  {
    id: "nirupaa-flow",
    tabLabel: "Nirupaa",
    title: "Nirupaa Order & Media Flow",
    steps: [
      {
        step: "01",
        title: "Browse & Filter",
        desc: "Users search and filter clothing items by category, size, and price.",
      },
      {
        step: "02",
        title: "Cart & Auth",
        desc: "Cart state syncs with JWT authentication and RBAC for admin actions.",
      },
      {
        step: "03",
        title: "Order Storage",
        desc: "Validated checkout orders are persisted in MongoDB via Mongoose.",
      },
      {
        step: "04",
        title: "Image Processing",
        desc: "Multer receives uploaded product photos and Sharp resizes and compresses them.",
      },
      {
        step: "05",
        title: "Media Hosting",
        desc: "Processed assets are stored on Cloudinary and served to the React storefront.",
      },
    ],
  },
  {
    id: "tracking-flow",
    tabLabel: "Vehicle Tracking",
    title: "Vehicle Detection & Tracking Flow",
    steps: [
      {
        step: "01",
        title: "Frame Capture",
        desc: "OpenCV reads traffic videos and prepares frames for detection.",
      },
      {
        step: "02",
        title: "Vehicle Detection",
        desc: "YOLO identifies cars, buses, trucks, and two-wheelers in each frame.",
      },
      {
        step: "03",
        title: "Object Tracking",
        desc: "BoT-SORT links detections across frames to retain persistent vehicle IDs.",
      },
      {
        step: "04",
        title: "Traffic Analysis",
        desc: "Aggregated counts help evaluate vehicle density across highway corridors.",
      },
      {
        step: "05",
        title: "Dataset Iteration",
        desc: "Edge cases are annotated in Label Studio and LabelImg to refine models.",
      },
    ],
  },
  {
    id: "crm-flow",
    tabLabel: "CRM & SAP",
    title: "CRM & SAP ABAP Sync Flow",
    steps: [
      {
        step: "01",
        title: "React Intake",
        desc: "Sales and support teams update customer records and orders in React.js.",
      },
      {
        step: "02",
        title: "REST API Layer",
        desc: "Node.js and Express.js APIs validate payloads and enforce authentication.",
      },
      {
        step: "03",
        title: "SAP ABAP Bridge",
        desc: "REST requests synchronize tickets and orders with SAP ABAP services.",
      },
      {
        step: "04",
        title: "MongoDB Storage",
        desc: "Customer interactions and workflow logs are stored in MongoDB.",
      },
      {
        step: "05",
        title: "API Verification",
        desc: "Postman collections verify endpoint responses and sync consistency.",
      },
    ],
  },
  {
    id: "embedded-flow",
    tabLabel: "Smart Wheelchair",
    title: "Smart Wheelchair Prototype Flow",
    steps: [
      {
        step: "01",
        title: "Sensor Polling",
        desc: "Ultrasonic and IR sensors continuously measure nearby obstacles.",
      },
      {
        step: "02",
        title: "Obstacle Response",
        desc: "Motor control slows or halts movement when an obstacle enters range.",
      },
      {
        step: "03",
        title: "Alert Trigger",
        desc: "An impact event or manual button activates the emergency state.",
      },
      {
        step: "04",
        title: "Webhook Dispatch",
        desc: "A Raspberry Pi script sends a prototype alert payload via messaging bot APIs.",
      },
      {
        step: "05",
        title: "Contact Notification",
        desc: "Configured test contacts receive status details and coordinates.",
      },
    ],
  },
  {
    id: "auto-robo-flow",
    tabLabel: "Elderly Care Robot",
    title: "Elderly Care Robot Prototype Flow",
    steps: [
      {
        step: "01",
        title: "Room Navigation",
        desc: "LiDAR mapping and IR track sensors guide the robot around obstacles.",
      },
      {
        step: "02",
        title: "Vitals & Climate",
        desc: "MAX30102 and DHT22 read heart rate, SpO2, temperature, and humidity.",
      },
      {
        step: "03",
        title: "Fall Detection",
        desc: "A web camera running YOLOv8 tracks posture to flag possible falls.",
      },
      {
        step: "04",
        title: "Audio & Balance",
        desc: "Text-to-speech gives medication prompts while MPU6050 monitors tilt.",
      },
      {
        step: "05",
        title: "Prototype Alerting",
        desc: "MQTT, a local buzzer, and bot webhooks notify configured test contacts.",
      },
    ],
  },
];

export const educationData = [
  {
    degree: "B.Tech – Computer Science and Engineering",
    institution: "Andhra University",
    location: "Visakhapatnam",
    period: "2015–2019",
  },
  {
    degree: "Intermediate – MPC",
    institution: "Narayana Junior College",
    location: "Nidadavole",
    period: "2013–2015",
  },
];

export const achievementsData = [
  {
    title: "Best Trainee Certificate",
    issuer: "Karpagam Engineering College, Coimbatore",
    category: "technical",
    icon: "Award",
  },
  {
    title: "Robotics Programs & Project Presentations",
    issuer: "Karpagam Engineering College, Coimbatore",
    category: "technical",
    icon: "Cpu",
  },
  {
    title: "1st Place – Basketball & Cricket",
    issuer: "Nidadavole Basketball Assoc & Nidadavole Cricket Assoc",
    category: "sports",
    icon: "Trophy",
  },
];
