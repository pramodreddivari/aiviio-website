export interface Course {
  id: string;
  title: string;
  description: string;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  tag?: string;
  syllabus: string[];
}

export interface Category {
  id: string;
  title: string;
  description: string;
  icon: string;
  courses: Course[];
}

export const categories: Category[] = [
  {
    id: "generative-ai",
    title: "Generative AI",
    description: "Master the latest generative AI tools and techniques to create content, code, and more.",
    icon: "Sparkles",
    courses: [
      {
        id: "microsoft-applied-genai",
        title: "Microsoft Applied Generative AI Program",
        description: "Comprehensive program covering Microsoft's generative AI ecosystem including Azure OpenAI, Copilot integrations, and enterprise AI solutions.",
        duration: "12 Weeks",
        level: "Intermediate",
        tag: "Trending",
        syllabus: [
          "Introduction to Microsoft AI Ecosystem",
          "Azure OpenAI Service Fundamentals",
          "Hands-on: Building with Microsoft Copilot",
          "Advanced Enterprise AI Solutions",
          "Final Project: End-to-End Microsoft AI Application",
        ],
      },
      {
        id: "generative-ai-specialization",
        title: "Generative AI Specialization",
        description: "Deep dive into generative AI architectures, from GANs to diffusion models and large language models.",
        duration: "10 Weeks",
        level: "Advanced",
        tag: "Trending",
        syllabus: [
          "Foundations of Generative AI",
          "GANs, VAEs & Diffusion Models",
          "Hands-on: Training Generative Models",
          "Advanced: Fine-tuning & RLHF",
          "Final Project: Build a Generative AI System",
        ],
      },
      {
        id: "advanced-genai-certification",
        title: "Advanced Generative AI Certification",
        description: "Earn an industry-recognized certification in advanced generative AI techniques and deployment strategies.",
        duration: "8 Weeks",
        level: "Advanced",
        syllabus: [
          "Introduction to Advanced GenAI Concepts",
          "Model Architecture & Optimization",
          "Hands-on: Production Deployment",
          "Advanced: Safety, Ethics & Governance",
          "Final Project: Certified AI Solution",
        ],
      },
      {
        id: "generative-ai-for-developers",
        title: "Generative AI for Developers",
        description: "Learn to integrate generative AI APIs into applications, build AI-powered features, and deploy intelligent solutions.",
        duration: "6 Weeks",
        level: "Intermediate",
        syllabus: [
          "Introduction to GenAI APIs & SDKs",
          "Working with OpenAI, Gemini & Claude APIs",
          "Hands-on: Building AI-Powered Applications",
          "Advanced: RAG, Agents & Function Calling",
          "Final Project: Full-Stack AI Application",
        ],
      },
      {
        id: "github-copilot-for-developers",
        title: "GitHub Copilot for Developers",
        description: "Supercharge your coding workflow with GitHub Copilot — the AI-powered pair programmer that helps you write better code faster.",
        duration: "5 Weeks",
        level: "Intermediate",
        tag: "Trending",
        syllabus: [
          "Introduction to AI-Assisted Coding & Copilot Setup",
          "Writing Code with Copilot: Completions, Suggestions & Chat",
          "Hands-on Practice: Building Projects with Copilot",
          "Advanced Copilot: Testing, Refactoring & Multi-file Workflows",
          "Final Project: Develop a Full Application Using Copilot",
        ],
      },
    ],
  },
  {
    id: "ai-ml",
    title: "AI & ML",
    description: "Build a strong foundation in artificial intelligence and machine learning algorithms.",
    icon: "Brain",
    courses: [
      {
        id: "ml-fundamentals",
        title: "Machine Learning Fundamentals",
        description: "Learn core ML algorithms, model training, and evaluation techniques from scratch.",
        duration: "8 Weeks",
        level: "Beginner",
        syllabus: [
          "Introduction to Machine Learning",
          "Supervised Learning: Regression & Classification",
          "Hands-on: Scikit-learn & Model Building",
          "Unsupervised Learning & Clustering",
          "Final Project: End-to-End ML Pipeline",
        ],
      },
      {
        id: "deep-learning",
        title: "Deep Learning with TensorFlow",
        description: "Master neural networks and deep learning using TensorFlow and Keras.",
        duration: "10 Weeks",
        level: "Intermediate",
        tag: "Trending",
        syllabus: [
          "Introduction to Neural Networks",
          "Building Models with TensorFlow & Keras",
          "CNNs for Image Recognition",
          "RNNs & LSTMs for Sequential Data",
          "Final Project: Deploy a Deep Learning Model",
        ],
      },
      {
        id: "nlp-fundamentals",
        title: "Natural Language Processing",
        description: "Learn text processing, sentiment analysis, and language models.",
        duration: "8 Weeks",
        level: "Intermediate",
        syllabus: [
          "Introduction to NLP & Text Preprocessing",
          "Feature Extraction & Word Embeddings",
          "Sentiment Analysis & Text Classification",
          "Transformers & Pre-trained Models",
          "Final Project: Build an NLP Application",
        ],
      },
    ],
  },
  {
    id: "data-science-ai",
    title: "Data Science with AI",
    description: "Combine data science methodologies with AI to extract insights and build intelligent systems.",
    icon: "Database",
    courses: [
      {
        id: "python-for-data-science",
        title: "Python for Data Science",
        description: "Master Python libraries for data manipulation, analysis, and visualization.",
        duration: "6 Weeks",
        level: "Beginner",
        syllabus: [
          "Python Basics & Environment Setup",
          "NumPy & Pandas for Data Manipulation",
          "Data Visualization with Matplotlib & Seaborn",
          "Statistical Analysis & Hypothesis Testing",
          "Final Project: Exploratory Data Analysis",
        ],
      },
      {
        id: "ai-powered-analytics",
        title: "AI-Powered Analytics",
        description: "Use AI to automate data analysis and generate actionable insights.",
        duration: "8 Weeks",
        level: "Intermediate",
        syllabus: [
          "Introduction to AI in Data Science",
          "Automated EDA & Feature Engineering",
          "Predictive Modeling with AI",
          "AI Tools for Data Storytelling",
          "Final Project: AI-Driven Data Report",
        ],
      },
      {
        id: "big-data-ai",
        title: "Big Data & AI",
        description: "Handle large-scale datasets using big data tools combined with AI techniques.",
        duration: "10 Weeks",
        level: "Advanced",
        tag: "Trending",
        syllabus: [
          "Introduction to Big Data Ecosystem",
          "Spark & Distributed Computing",
          "ML at Scale with PySpark",
          "Real-time Data Processing",
          "Final Project: Big Data AI Pipeline",
        ],
      },
    ],
  },
  {
    id: "cyber-security-ai",
    title: "Cyber Security with AI",
    description: "Learn to protect digital assets using AI-powered security tools and techniques.",
    icon: "Shield",
    courses: [
      {
        id: "ai-threat-detection",
        title: "AI for Threat Detection",
        description: "Use machine learning to detect and respond to cybersecurity threats in real time.",
        duration: "8 Weeks",
        level: "Intermediate",
        tag: "Trending",
        syllabus: [
          "Introduction to Cybersecurity & AI",
          "Network Traffic Analysis with ML",
          "Anomaly Detection Techniques",
          "Building AI-Powered Security Tools",
          "Final Project: Threat Detection System",
        ],
      },
      {
        id: "ethical-hacking-ai",
        title: "Ethical Hacking with AI",
        description: "Learn penetration testing and vulnerability assessment using AI tools.",
        duration: "8 Weeks",
        level: "Intermediate",
        syllabus: [
          "Introduction to Ethical Hacking",
          "Reconnaissance & Scanning with AI",
          "Exploitation & AI-Assisted Attacks",
          "Defense Strategies & Remediation",
          "Final Project: Security Audit Report",
        ],
      },
      {
        id: "security-automation",
        title: "Security Automation",
        description: "Automate security operations using AI and scripting.",
        duration: "6 Weeks",
        level: "Beginner",
        syllabus: [
          "Introduction to Security Automation",
          "Scripting for Security Tasks",
          "AI in SIEM & Log Analysis",
          "Automated Incident Response",
          "Final Project: Automated Security Pipeline",
        ],
      },
    ],
  },
  {
    id: "business-analytics-ai",
    title: "Business Analytics with AI",
    description: "Drive data-driven business decisions using AI-enhanced analytics tools.",
    icon: "TrendingUp",
    courses: [
      {
        id: "business-intelligence",
        title: "Business Intelligence with AI",
        description: "Build dashboards and reports powered by AI-driven insights.",
        duration: "6 Weeks",
        level: "Beginner",
        syllabus: [
          "Introduction to Business Intelligence",
          "Data Warehousing & ETL Basics",
          "Dashboard Design with Power BI / Tableau",
          "AI-Enhanced Reporting & Forecasting",
          "Final Project: BI Dashboard for a Business Case",
        ],
      },
      {
        id: "predictive-analytics",
        title: "Predictive Analytics",
        description: "Build predictive models to forecast business outcomes and trends.",
        duration: "8 Weeks",
        level: "Intermediate",
        tag: "Trending",
        syllabus: [
          "Introduction to Predictive Analytics",
          "Regression & Time Series Forecasting",
          "Classification for Business Problems",
          "Model Deployment & Monitoring",
          "Final Project: Business Forecasting Model",
        ],
      },
      {
        id: "marketing-analytics-ai",
        title: "Marketing Analytics with AI",
        description: "Optimize marketing campaigns using AI-powered analytics.",
        duration: "6 Weeks",
        level: "Beginner",
        syllabus: [
          "Introduction to Marketing Analytics",
          "Customer Segmentation with AI",
          "Campaign Performance Analysis",
          "AI for Personalization & Recommendations",
          "Final Project: Marketing Strategy Report",
        ],
      },
    ],
  },
  {
    id: "data-analytics-ai",
    title: "Data Analytics with AI",
    description: "Analyze and visualize data effectively using modern AI-powered tools.",
    icon: "BarChart3",
    courses: [
      {
        id: "excel-ai-analytics",
        title: "Excel & AI Analytics",
        description: "Enhance your Excel skills with AI add-ins and automation features.",
        duration: "5 Weeks",
        level: "Beginner",
        syllabus: [
          "Advanced Excel for Analytics",
          "Power Query & Data Transformation",
          "AI Features in Excel (Copilot, Ideas)",
          "Dashboard Creation & Visualization",
          "Final Project: Automated Analytics Dashboard",
        ],
      },
      {
        id: "sql-data-analytics",
        title: "SQL for Data Analytics",
        description: "Master SQL queries for data extraction, analysis, and reporting.",
        duration: "6 Weeks",
        level: "Beginner",
        syllabus: [
          "SQL Fundamentals & Database Design",
          "Advanced Queries: Joins, Subqueries & CTEs",
          "Window Functions & Aggregations",
          "SQL with AI Tools for Query Generation",
          "Final Project: Data Analysis with SQL",
        ],
      },
      {
        id: "tableau-powerbi",
        title: "Tableau & Power BI Mastery",
        description: "Create stunning data visualizations and interactive dashboards.",
        duration: "6 Weeks",
        level: "Beginner",
        syllabus: [
          "Introduction to Data Visualization",
          "Tableau: Charts, Maps & Dashboards",
          "Power BI: Data Modeling & Reports",
          "AI-Powered Insights in BI Tools",
          "Final Project: Interactive Business Dashboard",
        ],
      },
    ],
  },
];

export function getCategoryById(id: string): Category | undefined {
  return categories.find((c) => c.id === id);
}

export function getCourseById(categoryId: string, courseId: string): Course | undefined {
  const category = getCategoryById(categoryId);
  return category?.courses.find((c) => c.id === courseId);
}
