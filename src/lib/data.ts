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

export const blogPostsForSeed: Omit<Blog, 'slug' | 'id'>[] = [
    {
        title: "Introduction to the Importance of IT Security",
        description: "A beginner's guide to the fundamental concepts of IT security and why it's more important than ever.",
        content: "In our interconnected world, digital information is constantly being created, shared, and stored. From personal photos to sensitive financial data, our lives are digitized. This makes Information Technology (IT) security not just a corporate concern, but a personal necessity. At its core, IT security revolves around three fundamental principles known as the CIA Triad: Confidentiality, Integrity, and Availability.\n\nConfidentiality ensures that data is accessible only to authorized individuals. It's about preventing sensitive information from reaching the wrong hands. Integrity maintains the consistency, accuracy, and trustworthiness of data over its entire lifecycle. It means the data you send is the data that's received, without any unauthorized modifications. Availability ensures that information is accessible by authorized users when they need it. It's about making sure systems and data are up and running. Common threats like malware, phishing attacks, and denial-of-service attacks all target one or more of these principles. Understanding this triad is the first step toward creating a secure digital environment for yourself and your organization.",
        author: "Nicole Charlly A. Matanguihan",
        date: "2025-11-29",
        imageId: "blog-intro-security",
        category: "Cybersecurity"
    },
    {
        title: "Career Opportunities in IT Security",
        description: "Exploring the diverse and rewarding career paths available in the world of IT security.",
        content: "The cybersecurity field is experiencing explosive growth, creating a high demand for skilled professionals. There's a wide array of roles to fit different skills and interests. A **Security Analyst** is often the first line of defense, monitoring networks for threats and analyzing security alerts. If you enjoy breaking things to make them stronger, a career as a **Penetration Tester (or Ethical Hacker)** might be for you; they simulate cyberattacks to find vulnerabilities before malicious actors do.\n\nFor those who love to build and design, a **Security Engineer** or **Architect** designs and implements secure network structures and systems. A **Cloud Security Engineer** specializes in securing cloud environments like AWS, Azure, or GCP, a role that's becoming increasingly critical. As you gain experience, you can move into leadership roles like **Security Manager** or even a **Chief Information Security Officer (CISO)**, who is responsible for the entire security strategy of an organization. To get started, focus on foundational knowledge in networking, operating systems, and basic programming, then pursue certifications like CompTIA Security+ or Certified Ethical Hacker (CEH) to validate your skills.",
        author: "Nicole Charlly A. Matanguihan",
        date: "2025-11-29",imageId: "blog-career-opportunities",
        category: "Cybersecurity"
    },
    {
        title: "Encryption Fundamentals",
        description: "Demystifying encryption, from symmetric and asymmetric keys to its real-world applications.",
        content: "Encryption is the process of converting data into a code to prevent unauthorized access. It's the cornerstone of digital privacy. There are two main types: symmetric and asymmetric.\n\n**Symmetric Encryption** uses a single key for both encrypting and decrypting data. It's very fast, but the challenge is securely sharing the key with the recipient. Think of it like a physical key to a house; anyone who has a copy can get in.\n\n**Asymmetric Encryption**, also known as public-key cryptography, uses a pair of keys: a public key and a private key. The public key can be shared with anyone and is used to encrypt data. However, that data can *only* be decrypted by the corresponding private key, which is kept secret. This solves the key-sharing problem. A great example is HTTPS (the padlock in your browser), which uses asymmetric encryption to securely establish a connection, and then generates a temporary symmetric key for the rest of the session to leverage its speed. Understanding this fundamental difference is key to grasping how we secure communications on the internet.",
        author: "Nicole Charlly A. Matanguihan",
        date: "2025-11-29",
        imageId: "blog-encryption",
        category: "Cybersecurity"
    },
    {
        title: "Cloud & Virtualization Fundamentals",
        description: "Understanding the unique security challenges and solutions in cloud and virtualized environments.",
        content: "Cloud computing has revolutionized how we build and deploy applications, but it introduces a new security landscape. The most important concept to understand is the **Shared Responsibility Model**. The cloud provider (like AWS or Azure) is responsible for the security *of* the cloud (the physical data centers, hardware, and core infrastructure), while you, the customer, are responsible for security *in* the cloud (your data, applications, access management, and network configurations).\n\nVirtualization, the technology that powers the cloud, also has its own risks. If an attacker compromises the hypervisor (the software that runs virtual machines), they could potentially control all the VMs running on it. Securing the cloud involves a multi-layered approach: properly configuring Identity and Access Management (IAM) roles to enforce the principle of least privilege, using network security groups to control traffic, encrypting data at rest and in transit, and continuously monitoring your environment for misconfigurations and threats. It's a shift from securing a perimeter to securing individual components and data flows.",
        author: "Nicole Charlly A. Matanguihan",
        date: "2025-11-29",
        imageId: "blog-cloud-virtualization",
        category: "Cloud"
    },
    {
        title: "Introduction to Web Application Security",
        description: "An overview of the most common vulnerabilities that plague web applications and how to prevent them.",
        content: "Web applications are a top target for cyberattacks because they are publicly accessible and often handle sensitive data. The **OWASP Top 10** is a standard awareness document for developers and web application security professionals. It represents a broad consensus about the most critical security risks to web applications.\n\nThese risks include vulnerabilities like **Injection** (such as SQL, NoSQL, and Command Injection), which allows attackers to execute unintended queries or commands; **Broken Authentication**, which can allow attackers to take over user accounts; and **Cross-Site Scripting (XSS)**, where attackers inject malicious scripts into trusted websites. Other key risks involve **Insecure Design**, **Security Misconfiguration**, and using **Vulnerable and Outdated Components**. Understanding these common pitfalls is the first step for any developer or security professional to start building more secure applications. Each of these vulnerabilities stems from trusting user input or failing to enforce proper security controls.",
        author: "Nicole Charlly A. Matanguihan",
        date: "2025-11-29",
        imageId: "blog-web-app-security",
        category: "Cybersecurity"
    },
    {
        title: "Command Injection",
        description: "A deep dive into command injection vulnerabilities, how they work, and how to prevent them.",
        content: "Command Injection is a severe vulnerability that allows an attacker to execute arbitrary commands on the host operating system through a vulnerable application. This often occurs when an application passes unsafe user-supplied data (forms, cookies, HTTP headers) to a system shell.\n\nFor example, imagine a web application has a feature to look up an IP address using a system command like `ping`. A vulnerable implementation in PHP might look like this: `$result = shell_exec('ping -c 4 ' . $_GET['ip']);`. If a user provides `8.8.8.8`, it works fine. But what if an attacker provides `8.8.8.8; cat /etc/passwd`? The shell would execute both commands, revealing sensitive system information. The impact can be devastating, leading to full system compromise.\n\n**How to Prevent It:**\n1. **Avoid Calling OS Commands Directly:** The best defense is to not use system commands with user input if at all possible. Use built-in language functions or libraries instead.\n2. **Input Validation and Sanitization:** Strictly validate user input against a whitelist of allowed characters and formats. Sanitize the input by escaping shell metacharacters like `;`, `&`, `|`, `(`, `)`, and `` ` ``. This ensures that any user-provided data is treated as a single, safe argument rather than part of the command itself.",
        author: "Nicole Charlly A. Matanguihan",
        date: "2025-11-29",
        imageId: "blog-command-injection",
        category: "Cybersecurity"
    },
    {
        title: "SQL Injection",
        description: "Understanding and preventing SQL injection, one of the oldest and most devastating web vulnerabilities.",
        content: "SQL Injection (SQLi) is a web security vulnerability that allows an attacker to interfere with the queries that an application makes to its database. It generally allows an attacker to view data that they are not normally able to retrieve. This might include data belonging to other users, or any other data that the application itself can access.\n\nThis happens when an application insecurely concatenates user input into a SQL query. For example, a login query might be constructed like this: `SELECT * FROM users WHERE username = '` + userName + `' AND password = '` + password + `'`. An attacker could enter `' OR '1'='1` as the username. The resulting query becomes `SELECT * FROM users WHERE username = '' OR '1'='1' AND password = '...'`, which always evaluates to true, bypassing authentication.\n\n**How to Prevent It:**\nThe most effective way to prevent SQL Injection is to use **Parameterized Queries** (also known as Prepared Statements). Instead of concatenating strings, you use placeholders (like `?` or `:name`) in your SQL query and then send the user input as separate parameters. The database driver then handles the input safely, ensuring it's treated as data and not as part of the SQL command. This single practice effectively neutralizes SQL injection vulnerabilities.",
        author: "Nicole Charlly A. Matanguihan",
        date: "2025-11-29",
        imageId: "blog-sql-injection",
        category: "Cybersecurity"
    },
    {
        title: "CWE-79: Cross-Site Scripting (XSS)",
        description: "A guide to Cross-Site Scripting (XSS) attacks, including stored, reflected, and DOM-based XSS.",
        content: "Cross-Site Scripting (XSS) is a vulnerability that occurs when an application includes untrusted data in a new web page without proper validation or escaping. XSS allows attackers to execute malicious scripts in the victim's browser, which can hijack user sessions, deface web sites, or redirect the user to malicious sites.\n\nThere are three main types:\n1. **Reflected XSS:** The malicious script comes from the current HTTP request. For example, a search result page might display the search term without escaping it.\n2. **Stored XSS:** The malicious script is permanently stored on the target servers, such as in a database, in a message forum, a visitor log, or a comment field. The victim retrieves the malicious script from the server when it requests the stored information.\n3. **DOM-based XSS:** The vulnerability exists in the client-side code rather than the server-side code. The browser environment (Document Object Model) is manipulated to execute the malicious script.\n\n**How to Prevent It:**\nThe primary defense against XSS is **Contextual Output Encoding**. This means that before you insert untrusted data into your HTML, you must escape it to prevent it from being interpreted as active content. For example, replace characters like `<` with `&lt;` and `>` with `&gt;`. Modern web frameworks often provide built-in functions for this purpose. A strong Content Security Policy (CSP) can also serve as a powerful second layer of defense.",
        author: "Nicole Charlly A. Matanguihan",
        date: "2025-11-29",
        imageId: "blog-xss",
        category: "Cybersecurity"
    },
    {
        title: "CWE-35: Path Traversal",
        description: "How attackers use path traversal to access restricted files and directories, and how to secure your file system.",
        content: "Path Traversal (also known as Directory Traversal or the 'dot-dot-slash' attack) allows an attacker to access files and directories that are stored outside the intended web root folder. By manipulating variables that reference files with `../` sequences and its variations, an attacker can navigate up the directory tree and access sensitive information like configuration files, source code, or system files.\n\nFor instance, an application might load an image using a URL like `https://example.com/loadImage?filename=avatar.jpg`. An attacker could change the URL to `https://example.com/loadImage?filename=../../../../etc/passwd`. If the application is vulnerable, it would read the system's password file and return it to the attacker.\n\n**How to Prevent It:**\n1. **Input Validation:** The application should validate the user input before processing it. Ideally, use a whitelist of allowed file names and reject any request that doesn't match.\n2. **Canonicalize the Path:** Before using the input, the application should canonicalize the file path. This involves resolving shortcuts like `../` to get the absolute path. The application should then verify that the resulting path is still within the intended directory. Most modern languages provide functions to do this safely.",
        author: "Nicole Charlly A. Matanguihan",
        date: "2025-11-29",
        imageId: "blog-path-traversal",
        category: "Cybersecurity"
    },
    {
        title: "Burp Suite Introduction",
        description: "A practical introduction to Burp Suite, the essential tool for web application security testing.",
        content: "Burp Suite is an integrated platform for performing security testing of web applications. Its various tools work together to support the entire testing process, from initial mapping and analysis of an application's attack surface, through to finding and exploiting security vulnerabilities. It acts as a Man-in-the-Middle (MitM) proxy, sitting between your browser and the web server.\n\n**How to Get Started:**\n1. **Setup the Proxy:** Configure your web browser to direct its traffic through the Burp Suite proxy listener (typically on `127.0.0.1:8080`). You will also need to install Burp's CA certificate in your browser to intercept HTTPS traffic without constant certificate warnings.\n2. **Explore the Target:** As you browse the target application, Burp Suite passively maps out the site structure in the 'Target' tab. This gives you a clear view of all the endpoints and resources.\n3. **Manual Testing with Repeater:** Find an interesting request in your proxy history, right-click, and 'Send to Repeater'. The Repeater module allows you to manually edit and resend the request over and over, modifying parameters to test for vulnerabilities like SQL injection or path traversal. This hands-on approach is crucial for understanding how a vulnerability works.",
        author: "Nicole Charlly A. Matanguihan",
        date: "2025-11-29",
        imageId: "blog-burp-suite",
        category: "Technology"
    },
    {
        title: "Network Traffic Analysis",
        description: "Learn how to analyze network traffic to detect anomalies, suspicious activity, and policy violations.",
        content: "Network Traffic Analysis involves capturing, reviewing, and analyzing network data to detect security threats and ensure network efficiency. By understanding the patterns of normal traffic (a baseline), security professionals can more easily spot anomalies that might indicate an attack, such as data exfiltration, malware communication, or a denial-of-service attempt.\n\n**How to Do It:**\n1. **Capture Packets:** Use tools like **Wireshark** or `tcpdump` to capture live network packets. You can capture all traffic or use filters to focus on specific protocols (like HTTP, DNS) or IP addresses.\n2. **Analyze with Wireshark:** Wireshark is a powerful GUI tool that decodes protocols and displays packet data in a human-readable format. Start by looking for common red flags: a large number of failed login attempts, unusual DNS queries to suspicious domains, large data transfers to external IPs, or traffic using non-standard ports. The 'Follow TCP Stream' feature is invaluable for reassembling conversations and seeing the exact data being exchanged, such as plaintext credentials or HTTP requests.",
        author: "Nicole Charlly A. Matanguihan",
        date: "2025-11-29",
        imageId: "blog-network-analysis",
        category: "Networking"
    },
    {
        title: "Email Security Fundamentals",
        description: "An overview of common email threats and the fundamental protocols (SPF, DKIM, DMARC) used to combat them.",
        content: "Email is a primary vector for cyberattacks like phishing and spoofing. To combat this, three key standards work together to authenticate email senders: SPF, DKIM, and DMARC.\n\n**Sender Policy Framework (SPF):** This is a DNS record that lists the mail servers authorized to send email for your domain. When a mail server receives an email, it checks the SPF record of the sender's domain to see if the sending server's IP is on that list. It helps prevent spammers from sending messages with forged 'From' addresses at your domain.\n\n**DomainKeys Identified Mail (DKIM):** This adds a digital signature to outgoing messages. The receiving server can verify this signature by looking up the public key in your domain's DNS records. A valid signature proves that the email was actually sent by your domain and that its content hasn't been tampered with.\n\n**Domain-based Message Authentication, Reporting, and Conformance (DMARC):** This is the policy layer. A DMARC record tells receiving mail servers what to do with emails that fail SPF or DKIM checks (e.g., `p=quarantine` or `p=reject`). It also provides a mechanism for reporting, so you can see who is sending email on behalf of your domain. Implementing all three is crucial for robust email security.",
        author: "Nicole Charlly A. Matanguihan",
        date: "2025-11-29",
        imageId: "blog-email-security",
        category: "Cybersecurity"
    },
    {
        title: "Introduction to Event Logs",
        description: "Discover the importance of event logs for security monitoring, incident response, and forensic analysis.",
        content: "Event logs are records of activities that occur on a computer system or network. They are the digital breadcrumbs that are essential for security monitoring, troubleshooting, and forensic investigations. On a Windows system, the Event Viewer provides access to logs for Applications, Security, and System events. On Linux, logs are typically found in the `/var/log` directory, with `syslog` being the standard for log management.\n\n**How to Use Them for Security:**\nAn individual log might not be suspicious, but patterns can reveal an attack. For example, a high volume of failed login attempts (Event ID 4625 on Windows) could indicate a brute-force attack. Successful logins from an unusual geographic location or at an odd time could signify a compromised account. For effective monitoring, logs from all systems should be forwarded to a centralized **Security Information and Event Management (SIEM)** system. A SIEM correlates log data from multiple sources, identifies patterns, and generates alerts for security teams to investigate. Without proper log management, it's nearly impossible to know what happened after a security incident.",
        author: "Nicole Charlly A. Matanguihan",
        date: "2025-11-29",
        imageId: "blog-event-logs",
        category: "Cybersecurity"
    }
];

export const blogs: Blog[] = blogPostsForSeed.map(post => ({
  ...post,
  id: slugify(post.title),
  slug: slugify(post.title),
}));
