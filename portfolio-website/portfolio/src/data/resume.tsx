import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon ,Rss,BookOpen} from "lucide-react";

export const DATA = {
  name: "Tushar Tyagi",
  initials: "TT",
  url: "https://github.com/01tushar26",
  location: "India",
  locationLink: "https://www.google.com/maps/place/india",
  description:
    "Backend Engineer with hands-on experience building scalable REST APIs, microservices, and AI-powered systems. I specialise in backend development with Java and Spring Boot, cloud-native deployments on AWS, and AI application development.",
  summary:
    "Backend Engineer passionate about building production-grade systems. Currently working on scalable microservices and building **[Learnify](https://github.com/01tushar26/Learnify_Major)**, a learning tool that turns any document or lecture video into an interactive, hallucination-free study companion. I specialise in backend development with Java and Spring Boot, cloud-native deployments, and AI-powered application development.",
  avatarUrl: "/me.jpg",
  skills: [
     "Java",
    
    "Spring Boot",
    "Spring AI",
    "Spring",
    "JWT",
    "JavaScript",
    "React.js",
    "MySQL",
    "PostgreSQL",
    "Redis",
    "Docker",
    "Kubernetes",
    "AWS",
  
    "Microservices",
    "JUnit",
    "Mockito",
    "Jenkins",
    "Github Actions",
    "Flyway",
    "RAGs",
    "CI/CD",
    "Nginx",
    "RabbitMQ",
    "WebSocket",
    "WebRTC",
  

  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
  ],
  contact: {
    email: "tushartyagi2601@gmail.com",
    tel: "",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/01tushar26",
        icon: Icons.github,
        navbar: true,
      },
    
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/tushartyagi2601/",
        icon: Icons.linkedin,
        navbar: true,
      },
      // X: {
      //   name: "X",
      //   url: "https://x.com/tushartyagi2601",
      //   icon: Icons.x,
      //   navbar: true,
      // },
      Resume: {
        name: "Resume",
        url: "https://drive.google.com/file/d/1Qh1TWjVi6j_VcWvoxr8iCzIPiwL0tHE6/view?usp=sharing",
        icon: Icons.fileText,
        navbar: true,
      },
        Blogs: {
        name: "Blogs",
        url: "https://medium.com/@tushartyagi2601",
        icon: NotebookIcon,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:tushartyagi2601@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "THDC India Limited",
      href: "https://thdc.co.in/",
      badges: "",
      location: "Rishikesh, India",
      title: "Intern",
      logoUrl: "/thdc.png",
      start: "Jul 2025",
      end: "Aug 2025",
      description:
        "Worked on cybersecurity and web development projects. Developed applications using React.js with MVC architecture. Gained experience in secure coding practices and deployment workflows.",
    },
    // {
    //   company: "Computer Market Hub",
    //   href: "https://computermarkethub.com",
    //   badges: [],
    //   location: "Remote",
    //   title: "Artificial Intelligence Intern",
    //   logoUrl: "/cmhlogo.jpeg",
    //   start: "August 2024",
    //   end: "December 2024",
    //   description:
    //     "• Spearheaded Jess chatbot for Jessup Cellars, achieving 78% user satisfaction\n• Orchestrated data pipelines processing 2K+ daily data points, improving model performance by 40%\n• Architected AI sentiment analysis system processing 5K+ Hebrew posts with 87% accuracy\n• Delivered 3 specialized AI agents, reducing manual processing time by 35%",
    // },
  ],
  education: [
    {
      school: "Govind Ballabh Pant Institute of Engineering and Technology",
      href: "https://gbpiet.ac.in/",
      degree: "Bachelor of Technology in Computer Science",
      logoUrl: "/gbpiet.png",
      start: "2022",
      end: "2026",
    },
  ],
  projects: [
     {
      title: "Learnify",
      href: "https://github.com/01tushar26/Learnify_Major",
      dates: "2024",
      active: true,
      description:
        "A study assistant that turns any PDF or lecture video into an interactive tutor. Chat with your documents and auto-generate MCQ quizzes through a two-stage RAG pipeline: pgvector similarity search, then cross-encoder reranking, so every answer stays accurate and grounded at ~3 sec latency. Built as an async microservice system (API gateway, video and RAG workers on RabbitMQ) with Groq Whisper transcription in 99 languages, plus Google OAuth2 login with rotating JWT tokens."
      ,technologies: [
        "Spring Boot",
        "Spring AI",
        "pgVector",
        "PostgreSQL",
        "Docker",
        "React",
        "RabbitMq",
        "RAG",
        "Vectors",
        "FFMpeg",
        "Whisper",
        "Cross Encoder",
        "Cohere Rerank",
        "Bi-Encoder",
        
        "MultiContainer Docker",
        "React"
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/01tushar26/Learnify_Major",
          icon: <Icons.github className="size-3" />,
        },
        {
    type: "Demo",
    href: "https://drive.google.com/file/d/12O6mslE8s1_Hp1HIdH_vWEF4GnKuuxBP/view?usp=sharing",
    icon: <Icons.youtube className="size-3" />,
  },
      ],
      image: "",
      video: "",
    },
    {
      title: "DevHive",
      href: "https://github.com/01tushar26/DevHive",
      dates: "2025",
      active: true,
      description:
        "A real-time collaborative development workspace with a built-in code editor, video calling, and synchronized whiteboards. Sync Monaco Editor and whiteboard interactions across multiple users via WebSockets, while WebRTC enables peer-to-peer video collaboration and Redis Pub/Sub keeps changes fast and consistent across instances.",
      technologies: [
        "Spring Boot",
        "WebSocket",
        "STOMP",
        "Redis",
        "Pub/Sub Pattern",
        "LiveKit",
        "WebRTC",
        "PostgreSQL",
        "React",
        "Monaco Editor",
        "JWT",
        "Docker",
        "Redis Cache",
        "Nginx",
        "AWS EC2",
        "GitHub Actions",
        "Excalidraw",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/01tushar26/DevHive",
          icon: <Icons.github className="size-3" />,
        },
       {
          type: "Website",
          href: "https://devhive.tushardev.me",
          icon: <Icons.globe className="size-3" />,
        },
        {
    type: "Demo",
    href: "https://drive.google.com/file/d/1ijXrqovLRy38tfhum5PD85UQix9b_LYS/view?usp=sharing",
    icon: <Icons.youtube className="size-3" />,
  },
      ],
      image: "",
      video: "",
    },
   
    {
      title: "BookMyStay",
      href: "https://github.com/01tushar26/BookMyStay",
      dates: "2024",
      active: true,
      description:
        "Hotel booking backend with dynamic pricing via Decorator Pattern, cron-based inventory updates, JWT authentication, role-based authorization, Stripe payments, API rate limiting with Bucket4j, Flyway migrations, and monitoring via Spring Boot Actuator.",
      technologies: [
        "Spring Boot",
        "PostgreSQL",
        "Bucket4j",
        "Flyway",
        "JWT",
        "Stripe",
        "Nginx",
        "EC2",
        "AWS",
        "Docker",
        "SupaBase",
        "GitHub Actions(CI/CD)",

      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/01tushar26/BookMyStay",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Website",
          href: "https://bookmystay.tushardev.me/api/v1/swagger-ui/index.html",
          icon: <Icons.globe className="size-3" />,
        },
        {
    type: "Demo",
    href: "https://drive.google.com/file/d/1lw_3RSZ22-o0I5VlCKqhCH-5KcKfGEHr/view?usp=sharing",
    icon: <Icons.youtube className="size-3" />,
  },
      ],
      image: "",
      video: "",
    },
    {
      title: "Code-Buddy",
      href: "https://github.com/01tushar26/ResearchAssistant",
      dates: "2024",
      active: true,
      description:
        "AI-powered Chrome Extension for code summarization and refactoring. Polymorphic AI service layer with Spring Profiles for flexible inference routing. Structured API responses with global exception handling.",
      technologies: [
        "Spring Boot",
        "Ollama",
        "HuggingFace",
        "Chrome Extension",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/01tushar26/ResearchAssistant",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "YouTube SEO Tags Generator",
      href: "https://github.com/01tushar26/Youtube_seo_thumbnails",
      dates: "2024",
      active: true,
      description:
        "Web app to generate SEO tags using YouTube Data API v3. Server-side rendering with Thymeleaf and a thumbnail preview/download feature.",
      technologies: [
        "Spring Boot",
        "Thymeleaf",
        "Tailwind",
        "YouTube Data API",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/01tushar26/Youtube_seo_thumbnails",
          icon: <Icons.github className="size-3" />,
        },
         {
          type: "Website",
          href: "https://youtube-seo-thumbnails.tushardev.me/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
  ],
  
  hackathons: [
    {
      title: "Smart India Hackathon (SIH)",
      dates: "August 25th - 26th, 2022",
      location: "India",
      description:
        "Represented 6-member team in designing IoT-based Sewage Problem Alert system, securing top finalist position among 30,000+ participating teams. Developed a comprehensive solution for real-time sewage monitoring and alerting.",
      image: "",
      links: [],
    },
    {
      title: "Hack JKLU",
      dates: "March 3rd - 4th, 2023",
      location: "India",
      description:
        "Conceptualised and prototyped Blockchain-based eVault system with 256-bit encryption, earning 3rd place recognition for innovation. Built a secure digital vault solution leveraging blockchain technology for enhanced data protection.",
      image: "",
      win: "3rd Place Winner",
      links: [],
    },
  ],
  blogs: [
    {
    title: "Why Your RAG Pipeline Doesn’t Give Grounded Answers (and How to Fix It)",
    description:
      "Before you blame the LLM, look at the retrieval step before it. Your pipeline hands the model the top k chunks, but the most relevant chunk is not always inside those top k. Sometimes the real answer sits at rank 7 while you only pass 4. Sometimes a chunk that just talks about the topic beats the chunk that actually contains the answer. If the right chunk never reaches the LLM, no prompt can save you.In this blog, we will see how retrieval actually works, why it misses, and how to optimize it with re-ranking.",
    date: "OCT 2026",
    href: "https://medium.com/@tushartyagi2601/why-your-rag-pipeline-doesnt-give-grounded-answers-and-how-to-fix-it-a63ed6172e56",
    tags: ["RAG", "LLM", "Semantic Search", "Generative AI"],
  },
  {
    title: "Peeking Behind the Video Call: A WebRTC Deep Dive",
    description:
      "Ever wondered how a video call reaches the other person in real time? It’s not going through a server like a website does — it’s closer to a direct connection. But two devices behind two different routers finding each other and connecting directly is not that simple. In this blog, I break down how that whole thing works — client-server vs P2P, why NAT makes P2P hard, and how STUN, TURN, ICE, and WebRTC solve it.",
    date: "July 2026",
    href: "https://medium.com/@tushartyagi2601/peeking-behind-the-video-call-a-webrtc-deep-dive-6851ef9fb900",
    tags: ["WebRTC", "Real Time Communication"],
  },
  
] ,
openSource: [
  {
    title: "Add RestClient watcher (resolves #660)",
    project: "codecentric/chaos-monkey-spring-boot",
    description:
      "Resolved issue #660 by adding a RestClient watcher alongside the existing RestTemplate and WebClient watchers (+305 lines, 14 files). It includes a ClientHttpRequestInterceptor, a RestClient.Builder customizer, and a BeanPostProcessor that uses mutate() to cover already-built (immutable) clients.\n\nAdded the chaos.monkey.watcher.restClient property with runtime toggling via the actuator endpoint. Wrote integration tests (exception, latency, disabled watcher) and updated the docs and changelog, with no change to existing behavior.",
    date: "2026",
    href: "https://github.com/codecentric/chaos-monkey-spring-boot/pull/678",
    status: "Merged",
    tags: ["Java", "Spring Boot", "Actuator", "Chaos Engineering"],
  },
],
} as const;
