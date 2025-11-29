import type { Project, SkillSet, Blog } from "./definitions";
import { slugify } from "./utils";

export const skills: SkillSet = {
  cloud: [
    "Cloud Computing Paradigms",
    "IaaS, PaaS, SaaS",
    "AWS Services",
    "Virtualization",
    "Cloud Security Architecture",
    "Shared Responsibility Model",
  ],
  programming: [
    "Java",
    "PHP (Laravel)",
    "JavaScript (Node.js/Express, React Native)",
    "Python",
    "HTML/CSS",
    "Oracle SQL",
    "MySQL",
    "DynamoDB",
    "GitHub",
    "Docker"
  ],
  development: [
    "Full-Stack Development",
    "REST API Development",
    "Responsive Front-End Design",
    "Mobile App Development (React Native)",
    "Web Hosting (VMs, IIS)"
  ],
  security: [
    "Linux & Windows Server Hardening",
    "Encryption Fundamentals",
    "Network Traffic Analysis",
    "Event Log Management",
    "Email Security (SPF, DKIM, DMARC)"
  ],
  pentesting: [
    "OWASP Top 10",
    "SQL Injection (SQLi)",
    "Command Injection",
    "Cross-Site Scripting (XSS)",
    "Path Traversal",
    "Burp Suite"
  ],
  soft: [
    "Problem-Solving & Analysis",
    "Adaptability & Quick Learning",
    "Teamwork & Collaboration",
    "Technical Communication"
  ]
};

export const projects: Project[] = [
  {
    id: "cloud-dashboard",
    title: "Cloud Monitoring Dashboard",
    description: "A real-time dashboard for visualizing cloud infrastructure metrics.",
    longDescription: "This project involved creating a comprehensive dashboard to monitor key performance indicators of a cloud environment. It connects to various cloud APIs (like AWS CloudWatch) to pull metrics for CPU usage, memory, network traffic, and application latency. The frontend is built with React and uses data visualization libraries to present the information in an intuitive way.",
    technologies: ["React", "TypeScript", "Node.js", "AWS SDK", "Chart.js"],
    liveLink: "#",
    repoLink: "#",
    imageId: "project-cloud-dashboard",
  },
  {
    id: "web-security-scanner",
    title: "Web Application Security Scanner",
    description: "A tool to automatically scan web apps for common vulnerabilities.",
    longDescription: "Developed a security tool that automates the process of finding vulnerabilities like SQL Injection, XSS, and CSRF. The tool crawls a target website and runs a series of tests against each endpoint. It generates a detailed report with findings and remediation advice. This project deepened my understanding of web security principles.",
    technologies: ["Python", "Flask", "OWASP ZAP API", "SQLite"],
    liveLink: "#",
    repoLink: "#",
    imageId: "project-security-scanner",
  },
  {
    id: "portfolio-website",
    title: "Personal Portfolio Website",
    description: "This very website, built to showcase my skills and projects.",
    longDescription: "My personal portfolio, designed to be a central hub for my professional identity. It's built with Next.js for high performance and SEO, styled with Tailwind CSS for a modern look, and leverages server components and server actions. The site is fully responsive and includes AI-powered features for blog suggestions and feedback analysis.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Genkit"],
    liveLink: "/",
    repoLink: "#",
    imageId: "project-portfolio-site",
  },
  {
    id: "serverless-cicd-pipeline",
    title: "Serverless CI/CD Pipeline",
    description: "An automated pipeline for deploying serverless applications.",
    longDescription: "Designed and implemented a CI/CD pipeline for serverless applications using AWS services like CodePipeline, CodeBuild, and CloudFormation. The pipeline automatically builds, tests, and deploys code changes to a Lambda function, ensuring fast and reliable releases. This project provided hands-on experience with Infrastructure as Code and DevOps best practices.",
    technologies: ["AWS CodePipeline", "AWS Lambda", "CloudFormation", "Python"],
    repoLink: "#",
    imageId: "project-ci-cd-pipeline",
  },
];

const blogPosts: Omit<Blog, 'slug'>[] = [
    {
        title: "Introduction to IT Security",
        description: "A beginner's guide to the fundamental concepts of IT security and why it's more important than ever.",
        content: "In today's digital age, IT security is not just for corporations. This post breaks down the basics: confidentiality, integrity, and availability. We'll explore common threats like malware and phishing, and discuss simple yet effective steps you can take to protect your digital life. This is the first step on a journey to becoming more security-conscious.",
        author: "Nicole C. Matanguihan",
        date: "2024-07-20",
        imageId: "blog-intro-security",
        category: "Cybersecurity"
    },
    {
        title: "Career Opportunities in Cybersecurity",
        description: "Exploring the diverse and rewarding career paths available in the world of cybersecurity.",
        content: "The demand for cybersecurity professionals is booming. This article dives into various roles, from Penetration Tester and Security Analyst to Cloud Security Engineer and Chief Information Security Officer (CISO). We'll look at the skills required for each role, average salaries, and how to get started in this exciting field.",
        author: "Nicole C. Matanguihan",
        date: "2024-07-22",
        imageId: "blog-career-opportunities",
        category: "Cybersecurity"
    },
    {
        title: "Encryption Fundamentals",
        description: "Demystifying encryption, from symmetric and asymmetric keys to its real-world applications.",
        content: "Encryption is the bedrock of modern digital communication. In this post, we'll unravel the magic behind it. Learn the difference between symmetric and asymmetric encryption, understand what a public key is, and see how technologies like TLS/SSL keep your online activities private. No advanced math required!",
        author: "Nicole C. Matanguihan",
        date: "2024-07-25",
        imageId: "blog-encryption",
        category: "Cybersecurity"
    },
    {
        title: "Cloud & Virtualization Security",
        description: "Understanding the unique security challenges and solutions in cloud and virtualized environments.",
        content: "Moving to the cloud offers incredible benefits, but it also introduces new security paradigms. This post covers the Shared Responsibility Model, securing virtual machines and containers, and best practices for Identity and Access Management (IAM) in the cloud. We'll explore how to leverage cloud-native security tools to build a robust defense.",
        author: "Nicole C. Matanguihan",
        date: "2024-07-28",
        imageId: "blog-cloud-virtualization",
        category: "Cloud"
    },
    {
        title: "Introduction to Web Application Security",
        description: "An overview of the most common vulnerabilities that plague web applications and how to prevent them.",
        content: "Web applications are a primary target for attackers. This article introduces the OWASP Top 10, a list of the most critical web application security risks. We'll provide a high-level overview of threats like SQL injection, Cross-Site Scripting (XSS), and insecure design, setting the stage for deeper dives into each topic.",
        author: "Nicole C. Matanguihan",
        date: "2024-08-01",
        imageId: "blog-web-app-security",
        category: "Cybersecurity"
    },
    {
        title: "Anatomy of a Command Injection Attack",
        description: "A deep dive into command injection vulnerabilities, how they work, and how to prevent them.",
        content: "Command injection allows an attacker to execute arbitrary commands on the host operating system. This post explains how these vulnerabilities arise from insecurely handling user input. We'll walk through a real-world example, show the potential impact, and cover secure coding practices to prevent this dangerous flaw.",
        author: "Nicole C. Matanguihan",
        date: "2024-08-05",
        imageId: "blog-command-injection",
        category: "Cybersecurity"
    },
    {
        title: "SQL Injection: The Timeless Threat",
        description: "Understanding and preventing SQL injection, one of the oldest and most devastating web vulnerabilities.",
        content: "SQL Injection has been around for decades, yet it remains a top threat. Learn how attackers manipulate SQL queries to steal data, bypass authentication, and even take control of database servers. We'll demonstrate an attack and focus on the most effective defense: parameterized queries (prepared statements).",
        author: "Nicole C. Matanguihan",
        date: "2024-08-08",
        imageId: "blog-sql-injection",
        category: "Cybersecurity"
    },
    {
        title: "XSS: When Websites Attack You",
        description: "A guide to Cross-Site Scripting (XSS) attacks, including stored, reflected, and DOM-based XSS.",
        content: "Cross-Site Scripting (XSS) turns a trusted website into a delivery mechanism for malicious scripts. This post explores the different types of XSS and how they can be used to steal session cookies, deface websites, or redirect users. We will cover the importance of input validation and output encoding as primary defenses.",
        author: "Nicole C. Matanguihan",
        date: "2024-08-12",
        imageId: "blog-xss",
        category: "Cybersecurity"
    },
    {
        title: "Exploring with Path Traversal",
        description: "How attackers use path traversal to access restricted files and directories, and how to secure your file system.",
        content: "Also known as the 'dot-dot-slash' attack, path traversal is a vulnerability that lets attackers read arbitrary files on the server. This can lead to the exposure of sensitive data, source code, and configuration files. We'll explain the mechanics of the attack and the critical need for proper input sanitization and secure file system permissions.",
        author: "Nicole C. Matanguihan",
        date: "2024-08-15",
        imageId: "blog-path-traversal",
        category: "Cybersecurity"
    },
    {
        title: "Getting Started with Burp Suite",
        description: "A practical introduction to Burp Suite, the essential tool for web application security testing.",
        content: "Burp Suite is the swiss-army knife for any web penetration tester. This introductory guide will walk you through setting up the proxy, exploring its key features like the Repeater and Intruder, and performing your first manual security tests. This is a hands-on guide to get you up and running with this powerful tool.",
        author: "Nicole C. Matanguihan",
        date: "2024-08-18",
        imageId: "blog-burp-suite",
        category: "Technology"
    }
];

export const blogs: Blog[] = blogPosts.map(post => ({
  ...post,
  slug: slugify(post.title),
}));
