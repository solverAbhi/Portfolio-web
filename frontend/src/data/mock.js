// Mock data for Abhishek Saraswat's Portfolio

export const personalInfo = {
  name: "Abhishek Saraswat",
  title: "Software Developer",
  location: "Agra, Uttar Pradesh, India",
  email: "saraswatabhi0007@gmail.com",
  phone: "+91 7248449441",
  github: "https://github.com/solverAbhi",
  linkedin: "https://www.linkedin.com/in/abhisheksaraswatt/",
  leetcode: "https://leetcode.com/solverAbhi",
  twitter: "https://twitter.com/@abhisaraswat12",
  bio: "Full Stack Developer and Open Source Contributor with expertise in MERN stack, enterprise security, and cloud technologies. Passionate about building secure, scalable solutions and solving complex algorithmic problems."
};

export const stats = [
  { label: "LeetCode Problems", value: "900+", icon: "code" },
  { label: "Enterprise Clients", value: "12+", icon: "building" },
  { label: "Certifications", value: "5", icon: "rocket" },
  { label: "Interns Mentored", value: "4+", icon: "users" }
];

export const experience = [
  {
    id: 1,
    company: "miniOrange",
    role: "Software Developer",
    duration: "September 2024 - Present",
    location: "India",
    achievements: [
      "Engineered and deployed VPN architecture for 1,600+ Android devices across 8+ enterprise customers, reducing unauthorized access by 99.9%",
      "Designed and developed a Spring Boot microservices aggregation service for Android and iOS analytics, reducing maintenance by 45%",
      "Architected and implemented certificate-based SSO for Android apps, integrating with G Suite and AD, deployed for 4+ enterprise clients",
      "Automated Microsoft Exchange ActiveSync setup on Apple devices, reducing IT support tickets by 80%"
    ],
    technologies: ["Spring Boot", "Node.js", "React.js", "AWS", "VPNs", "SSO"]
  },
  {
    id: 2,
    company: "miniOrange",
    role: "Software Developer Intern",
    duration: "June 2024 - August 2024",
    location: "India",
    achievements: [
      "Configured and optimized WiFi-policy enforcement for MDM using Node.js and React.js, blocking 99.9% of unauthorized access",
      "Integrated passcode enforcement for Android/iOS, reducing unauthorized access by 99.90%",
      "Implemented per-app VPN for Apple devices, enhancing data privacy for 200+ users"
    ],
    technologies: ["Node.js", "React.js", "Android", "iOS", "MDM"]
  }
];

export const education = [
  {
    id: 1,
    institution: "Tula's Institute, Dehradun",
    degree: "B.Tech in Computer Science & Engineering",
    duration: "2020 - 2024",
    description: "Focused on Data Structures, Algorithms, Computer Networks, and System Design"
  }
];

export const skills = {
  languages: ["JavaScript", "Java", "TypeScript", "C", "C++", "SQL"],
  frameworks: ["Spring Boot", "Node.js", "React.js", "Express.js", "Redux", "RESTful APIs"],
  devops: ["Docker", "CI/CD", "GitHub Actions", "Jenkins", "Terraform"],
  cloud: ["AWS EC2", "AWS S3", "Lambda", "CloudFront", "IAM", "CloudWatch", "VPC"],
  security: ["VPNs", "WireGuard", "IKEv2", "IPsec", "Firewalls", "SSL/TLS", "Cloudflare"],
  databases: ["MongoDB", "Redis", "PostgreSQL", "MySQL"],
  tools: ["Git", "GitHub", "Android Studio", "Wireshark", "Linux", "Postman", "IntelliJ IDEA"]
};

export const projects = [
  {
    id: 1,
    title: "WHAPPY",
    description: "Real-time chat application with JWT authentication, built using MERN stack and Socket.io. Features include message delivery, scalability, and Zustand state management. Handles 10+ concurrent interactions seamlessly.",
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "Socket.io", "JWT", "Tailwind CSS", "Zustand"],
    image: "https://github.com/solverAbhi/Snappy/assets/118924633/6e2bf7cf-e180-4fa3-9321-15770926a907",
    github: "https://github.com/solverAbhi/chat-app",
    live: "#",
    featured: true
  },
  {
    id: 2,
    title: "JOB-ZEE",
    description: "MERN-based job-seeking platform designed for seamless job matching and applications. Launched with 10+ active users and 20+ job listings, helping 10+ individuals find opportunities.",
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "Redux", "JWT"],
    image: "https://github.com/solverAbhi/Cryptonains/assets/118924633/d322dbb9-9bac-4794-b00e-f9618662a878",
    github: "https://github.com/solverAbhi/JOB-ZEE",
    live: "#",
    featured: true
  },
  {
    id: 3,
    title: "Frappie Chat Application",
    description: "Advanced real-time chat application with both frontend (C++) and backend (Python) components. Features robust message handling, user authentication, and scalable architecture for enterprise use.",
    technologies: ["Python", "C++", "WebSocket", "Real-time Communication"],
    image: "https://github.com/solverAbhi/Snappy/assets/118924633/6e2bf7cf-e180-4fa3-9321-15770926a907",
    github: "https://github.com/solverAbhi/Frappie-Chat-application",
    live: "#",
    featured: true
  },
  {
    id: 4,
    title: "Algo VPN Server",
    description: "Secure VPN server configuration and deployment solution using Algo VPN. Implements WireGuard protocol for enterprise-grade security and privacy. Includes automated setup and configuration management.",
    technologies: ["VPN", "WireGuard", "Jinja", "Network Security", "Linux"],
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop",
    github: "https://github.com/solverAbhi/algo-vpn-server",
    live: "#",
    featured: false
  },
  {
    id: 5,
    title: "Snappy Chat",
    description: "Dynamic real-time chat application with robust user authentication, secure login/signup, and personalized avatar settings. Utilizes WebSocket for seamless real-time communication.",
    technologies: ["React.js", "Node.js", "Socket.io", "MongoDB", "WebSocket"],
    image: "https://github.com/solverAbhi/Snappy/assets/118924633/6e2bf7cf-e180-4fa3-9321-15770926a907",
    github: "https://github.com/solverAbhi/Snappy",
    live: "#",
    featured: false
  },
  {
    id: 6,
    title: "Cryptonian",
    description: "Responsive web application providing real-time insights into cryptocurrency prices and values. Features responsive design optimized for all devices with dynamic React interfaces.",
    technologies: ["React.js", "JavaScript", "CSS", "Crypto API"],
    image: "https://github.com/solverAbhi/Cryptonains/assets/118924633/b49f5996-6d1a-42bd-a865-0e109a5c40a2",
    github: "https://github.com/solverAbhi/Cryptonains",
    live: "#",
    featured: false
  },
  {
    id: 7,
    title: "GPT ChatBot",
    description: "Responsive MERN stack web application integrated with OpenAI. Features secure message storage, JWT authentication, HTTP-Only Cookies, and password encryption.",
    technologies: ["MERN", "OpenAI API", "JWT", "TypeScript"],
    image: "https://github.com/solverAbhi/Cryptonains/assets/118924633/d322dbb9-9bac-4794-b00e-f9618662a878",
    github: "https://github.com/solverAbhi/MERN-AI",
    live: "#",
    featured: false
  },
  {
    id: 8,
    title: "Paytm Clone",
    description: "Full-featured payment platform clone replicating Paytm's core functionalities. Includes wallet management, transaction processing, and secure payment gateway integration.",
    technologies: ["React.js", "Node.js", "MongoDB", "Payment Gateway"],
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=400&fit=crop",
    github: "https://github.com/solverAbhi/paytm-clone",
    live: "#",
    featured: false
  },
  {
    id: 9,
    title: "Book Management System",
    description: "Comprehensive book management system for libraries and bookstores. Features include inventory tracking, user management, borrowing system, and analytics dashboard.",
    technologies: ["JavaScript", "Node.js", "Express.js", "MongoDB"],
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800&h=400&fit=crop",
    github: "https://github.com/solverAbhi/bookmanagement",
    live: "#",
    featured: false
  },
  {
    id: 10,
    title: "Banking System",
    description: "Secure banking system implementation in C with core banking operations including account management, transactions, balance inquiries, and transaction history.",
    technologies: ["C", "Data Structures", "File Handling"],
    image: "https://images.unsplash.com/photo-1501167786227-4cba60f6d58f?w=800&h=400&fit=crop",
    github: "https://github.com/solverAbhi/bankingSystem",
    live: "#",
    featured: false
  },
  {
    id: 11,
    title: "Amazon Web Clone",
    description: "E-commerce website clone replicating Amazon's UI/UX. Features product listings, shopping cart, product search, and responsive design for all devices.",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=800&h=400&fit=crop",
    github: "https://github.com/solverAbhi/amazon-webclone",
    live: "#",
    featured: false
  },
  {
    id: 12,
    title: "Video Player",
    description: "Custom video player application with advanced controls, playlist management, and playback features. Built with modern JavaScript for smooth performance.",
    technologies: ["JavaScript", "HTML5 Video API", "CSS"],
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&h=400&fit=crop",
    github: "https://github.com/solverAbhi/vedio-player",
    live: "#",
    featured: false
  }
];

export const achievements = [
  {
    id: 1,
    title: "LeetCode Champion",
    description: "Solved over 900 problems on LeetCode, demonstrating strong algorithmic and problem-solving skills",
    category: "achievement"
  },
  {
    id: 2,
    title: "CodeHeaven 2023",
    description: "Ranked 104th out of 5000+ participants in competitive programming competition",
    category: "achievement"
  },
  {
    id: 3,
    title: "Hacktoberfest 2023",
    description: "Secured MLH Badge for merging 10+ pull requests in open-source projects",
    category: "achievement"
  },
  {
    id: 4,
    title: "UTKRIST Runner-up",
    description: "Achieved Second Runner-up position in intra-college coding competition",
    category: "award"
  },
  {
    id: 5,
    title: "Team Mentor",
    description: "Mentored and trained 4+ software development interns",
    category: "achievement"
  },
  {
    id: 6,
    title: "GitHub Quickdraw",
    description: "Earned GitHub Quickdraw achievement for fast issue/PR closure",
    category: "achievement"
  },
  {
    id: 7,
    title: "GitHub Pair Extraordinaire",
    description: "Recognized for exceptional collaboration and pair programming contributions",
    category: "achievement"
  },
  {
    id: 8,
    title: "GitHub Pull Shark",
    description: "Earned for making significant pull request contributions to open-source projects",
    category: "achievement"
  }
];

export const certifications = [
  {
    id: 1,
    title: "Android Enterprise Certified Professional",
    issuer: "Android, Inc",
    date: "January 2025",
    description: "Advanced certification demonstrating expertise in Android Enterprise solutions, device management, and enterprise security implementations",
    credentialUrl: "#"
  },
  {
    id: 2,
    title: "Android Enterprise Certified Associate",
    issuer: "Android, Inc",
    date: "September 2024",
    description: "Certified in Android Enterprise fundamentals, including device deployment, management, and enterprise mobility solutions",
    credentialUrl: "#"
  },
  {
    id: 3,
    title: "Data Structures and Algorithms",
    issuer: "Coding Ninjas",
    date: "August 2022",
    description: "Comprehensive certification covering data structures, algorithms, problem-solving techniques, and algorithmic complexity analysis",
    credentialUrl: "#"
  },
  {
    id: 4,
    title: "The Web Developer Bootcamp",
    issuer: "Udemy",
    date: "January 2023",
    description: "Full-stack web development bootcamp covering JavaScript, React.js, MongoDB, Express.js, and Node.js (MERN stack)",
    credentialUrl: "#"
  },
  {
    id: 5,
    title: "Hacktoberfest 2023 Completion",
    issuer: "Major League Hacking (MLH)",
    date: "October 2023",
    description: "Successfully completed Hacktoberfest by contributing 10+ pull requests to open-source projects",
    credentialUrl: "#"
  }
];

export const services = [
  {
    id: 1,
    title: "Web Applications",
    description: "Developing tailored web applications for businesses, focusing on customized solutions that meet unique needs and drive growth. Creating dynamic and impactful digital solutions.",
    icon: "globe"
  },
  {
    id: 2,
    title: "Enterprise Security",
    description: "Specializing in VPN architecture, SSO implementation, and network security solutions. Ensuring 99.9% reduction in unauthorized access through robust security measures.",
    icon: "shield"
  },
  {
    id: 3,
    title: "Cloud Solutions",
    description: "Architecting and deploying scalable cloud infrastructure using AWS services. Expertise in EC2, S3, Lambda, and CloudFormation for enterprise-grade solutions.",
    icon: "cloud"
  },
  {
    id: 4,
    title: "Code Optimization",
    description: "Simplifying and optimizing code complexity, transforming intricate algorithms into clean and efficient solutions. Enhancing readability and performance.",
    icon: "code-2"
  }
];
