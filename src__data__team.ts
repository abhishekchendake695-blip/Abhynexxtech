export interface Section { title: string; items: string[] }
export interface Member {
  slug: string; name: string; role: string; place: string; photo: string; summary: string;
  links: { label: string; href: string }[]; sections: Section[]; skills: { group: string; items: string[] }[];
}

export const team: Member[] = [
  {
    slug: "abhishek",
    name: "Abhishek Chendake",
    role: "Founder, Android and AI developer",
    place: "Solapur, Maharashtra",
    photo: "team/abhishek.jpg",
    summary:
      "Software and AI application developer with hands-on project work in Android development, Python, AI and API integration, and web technologies. Builds useful digital products, explores AI-powered applications and keeps improving through self-learning.",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/abhishek-chendake-4b24a1438" },
      { label: "Portfolio", href: "https://abhishekchendake695-blip.github.io/Abhi-portfolio-/" },
    ],
    skills: [
      { group: "Android", items: ["Kotlin", "Jetpack Compose", "Android Studio", "Room"] },
      { group: "AI and voice", items: ["AI and API integration", "Voice assistants", "Multilingual", "Claude API", "OpenAI API", "Gemini API", "LangChain", "Hugging Face", "Prompt engineering", "AI agents", "Speech-to-Text", "Text-to-Speech"] },
      { group: "Web", items: ["React", "TypeScript", "Tailwind", "Vite"] },
      { group: "Backend", items: ["Python", "Django", "FastAPI", "REST APIs", "Postman"] },
      { group: "Data", items: ["SQL", "PostgreSQL", "MySQL", "SQLite", "Redis", "Firebase", "Supabase", "Power BI", "Excel", "Google Analytics"] },
      { group: "Cloud and DevOps", items: ["Git", "GitHub", "GitHub Actions", "Docker", "Linux", "Vercel", "Netlify", "Render", "Google Cloud", "Cloudflare"] },
      { group: "Design", items: ["Figma", "Canva"] },
      { group: "Tools", items: ["Claude Code", "VS Code", "Jupyter", "Google Search Console", "Google Business Profile"] },
    ],
    sections: [
      {
        title: "Projects",
        items: [
          "Niki v1.3: an Android AI voice assistant for conversation and mobile assistance, with Marathi, Hindi and English interaction, study tools, web research support and selected phone-task automation.",
          "Abhynex Jarvis: a personal AI-assistant project exploring voice-based interaction.",
          "Personal portfolio website to present projects, technical interests and learning achievements.",
        ],
      },
      {
        title: "Learning and certifications",
        items: [
          "Microsoft Learn: Introduction to AI Concepts; Work Smarter with AI; Introduction to Generative AI and Agents; Microsoft 365 Copilot administration; Microsoft 365 core services, security and data protection",
          "Claude Academy: Claude on Google Cloud; AI Fluency: Framework and Foundations; Claude Code in Action",
        ],
      },
      {
        title: "Education",
        items: ["Mechanical Engineering, N. K. Orchid College of Engineering and Technology, Solapur", "Higher Secondary (Science), DBF College of Arts and Science, Solapur"],
      },
      {
        title: "Published books",
        items: ["The Ocean of Thoughts (Marathi)", "The Search for the Unknown (Marathi)", "The Better Version of You (English)"],
      },
      { title: "Languages", items: ["Marathi", "Hindi", "English", "Spanish"] },
    ],
  },
  {
    slug: "adeeti",
    name: "Adeeti Borate",
    role: "Python developer, aspiring data scientist",
    place: "Pandharpur, Maharashtra",
    photo: "team/adeeti.jpg",
    summary:
      "Final-year Information Technology Engineering student, Python developer and aspiring data scientist. Works with Django, Java, MySQL and data analytics, and enjoys building innovative solutions, learning new technologies and working with creative teams.",
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/adeeti-borate-043267379" }],
    skills: [
      { group: "Programming", items: ["Python", "Java", "SQL", "C", "C++"] },
      { group: "Web", items: ["HTML", "CSS", "JavaScript", "Bootstrap", "Django", "Flask"] },
      { group: "Database", items: ["MySQL"] },
      { group: "Data science and analytics", items: ["NumPy", "Pandas", "Matplotlib", "Seaborn", "Data cleaning", "Exploratory data analysis", "Data visualization"] },
      { group: "Tools", items: ["Jupyter Notebook", "Google Colab", "VS Code", "Git", "GitHub", "MySQL Workbench"] },
      { group: "Other", items: ["Problem solving", "Debugging", "Analytical thinking", "Team collaboration", "Continuous learning"] },
    ],
    sections: [
      {
        title: "Projects",
        items: ["Event Management Website: a responsive site in HTML, CSS and Bootstrap with separate pages for weddings, birthdays and baby showers, light animations and a clean layout."],
      },
      {
        title: "Internships",
        items: [
          "Data Science internship (6 months, ongoing), Pandharpur: data analysis, data visualization and real-world problem-solving.",
          "3-month internship at Sagveek Technologies, Pune: Python programming, data handling and development tools.",
          "Python Virtual Internship, Uptricks Services Pvt. Ltd., Nov 2025 to Jan 2026: loops, functions, debugging and problem-solving.",
        ],
      },
      {
        title: "Certifications",
        items: ["Python Virtual Internship Certificate", "National Level Hackathon participation certificate", "Oracle AI Foundations Associate certificate"],
      },
      {
        title: "Education",
        items: ["Information Technology, SVERI College of Engineering (Polytechnic), Pandharpur."],
      },
      { title: "Languages", items: ["English", "Hindi", "Marathi"] },
    ],
  },
];
