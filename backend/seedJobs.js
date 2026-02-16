// Simple job seeder script for local development
// Run with: npm run seed

const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/job_recommendation";

// Define a minimal Job schema matching the main app
const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    company: { type: String, required: true },
    location: { type: String, required: true },
    minSalary: { type: Number },
    maxSalary: { type: Number },
    jobType: {
      type: String,
      enum: ["remote", "onsite", "hybrid"],
      required: true,
    },
    experienceLevel: {
      type: String,
      enum: ["junior", "mid", "senior"],
      required: true,
    },
    requiredSkills: { type: [String], default: [] },
    description: { type: String, required: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, required: true },
  },
  { timestamps: true }
);

const Job = mongoose.model("Job", jobSchema);

const randomObjectId = () => new mongoose.Types.ObjectId();

const jobs = [
  {
    title: "Frontend Developer (React)",
    company: "TechVista Labs",
    location: "Bangalore",
    minSalary: 600000,
    maxSalary: 1200000,
    jobType: "hybrid",
    experienceLevel: "mid",
    requiredSkills: ["JavaScript", "TypeScript", "React", "HTML", "CSS", "Tailwind"],
    description:
      "Work on modern React-based web applications, building reusable UI components and collaborating closely with designers and backend engineers.",
  },
  {
    title: "Backend Developer (Node.js)",
    company: "CloudBridge Solutions",
    location: "Hyderabad",
    minSalary: 800000,
    maxSalary: 1600000,
    jobType: "onsite",
    experienceLevel: "mid",
    requiredSkills: ["Node.js", "Express", "MongoDB", "REST APIs", "Git"],
    description:
      "Design and implement scalable REST APIs using Node.js and MongoDB, focusing on performance, security, and clean code practices.",
  },
  {
    title: "Full Stack Developer (MERN)",
    company: "InnoSoft Systems",
    location: "Pune",
    minSalary: 900000,
    maxSalary: 1800000,
    jobType: "remote",
    experienceLevel: "mid",
    requiredSkills: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JavaScript",
      "TypeScript",
    ],
    description:
      "Build end-to-end features across the MERN stack, from responsive UIs to secure APIs, in a product-focused agile environment.",
  },
  {
    title: "Data Analyst",
    company: "Insight Analytics",
    location: "Mumbai",
    minSalary: 500000,
    maxSalary: 1100000,
    jobType: "onsite",
    experienceLevel: "junior",
    requiredSkills: ["Python", "SQL", "Data Analysis", "Pandas", "Excel"],
    description:
      "Analyze large datasets to generate business insights, build dashboards, and support decision-making for product and marketing teams.",
  },
  {
    title: "Machine Learning Engineer",
    company: "AI Nexus",
    location: "Bangalore",
    minSalary: 1200000,
    maxSalary: 2500000,
    jobType: "hybrid",
    experienceLevel: "senior",
    requiredSkills: [
      "Python",
      "Machine Learning",
      "TensorFlow",
      "Data Science",
      "Scikit-learn",
    ],
    description:
      "Design, train, and deploy ML models for recommendation systems and prediction tasks, working closely with data scientists and backend teams.",
  },
  {
    title: "DevOps Engineer",
    company: "ScaleOps India",
    location: "Chennai",
    minSalary: 900000,
    maxSalary: 2000000,
    jobType: "remote",
    experienceLevel: "mid",
    requiredSkills: ["AWS", "Docker", "Kubernetes", "CI/CD", "Linux"],
    description:
      "Manage CI/CD pipelines, container orchestration, and cloud infrastructure to ensure reliable and scalable deployments.",
  },
  {
    title: "UI/UX Designer",
    company: "DesignCraft Studio",
    location: "Delhi",
    minSalary: 500000,
    maxSalary: 1000000,
    jobType: "onsite",
    experienceLevel: "mid",
    requiredSkills: ["Figma", "UI Design", "UX Research", "Prototyping", "Design Systems"],
    description:
      "Design intuitive user experiences and clean visual interfaces for web and mobile applications, collaborating with product and engineering.",
  },
  {
    title: "Software Engineer",
    company: "NextGen Softwares",
    location: "Kolkata",
    minSalary: 700000,
    maxSalary: 1500000,
    jobType: "hybrid",
    experienceLevel: "mid",
    requiredSkills: ["Java", "Spring Boot", "REST APIs", "SQL", "Git"],
    description:
      "Develop robust backend services using Java and Spring Boot, integrating with SQL databases and external services.",
  },
  {
    title: "Python Developer",
    company: "DataWave Technologies",
    location: "Ahmedabad",
    minSalary: 600000,
    maxSalary: 1300000,
    jobType: "onsite",
    experienceLevel: "mid",
    requiredSkills: ["Python", "Django", "Flask", "REST APIs", "PostgreSQL"],
    description:
      "Build backend services and REST APIs in Python using Django and Flask, with a focus on clean architecture and testability.",
  },
  {
    title: "React Developer",
    company: "PixelEdge Web",
    location: "Jaipur",
    minSalary: 500000,
    maxSalary: 1100000,
    jobType: "remote",
    experienceLevel: "junior",
    requiredSkills: ["JavaScript", "React", "HTML", "CSS", "Git"],
    description:
      "Implement responsive user interfaces in React, working closely with designers and backend developers in a remote-first environment.",
  },
  {
    title: "Full Stack Engineer (React/Node)",
    company: "UrbanStack Technologies",
    location: "Noida",
    minSalary: 800000,
    maxSalary: 1700000,
    jobType: "hybrid",
    experienceLevel: "mid",
    requiredSkills: ["React", "Node.js", "Express", "MongoDB", "TypeScript"],
    description:
      "Deliver full-stack features across React and Node.js, collaborating with product managers to ship user-centric functionality.",
  },
  {
    title: "Backend Engineer (Go/Node)",
    company: "CloudStride",
    location: "Gurugram",
    minSalary: 1000000,
    maxSalary: 2200000,
    jobType: "onsite",
    experienceLevel: "senior",
    requiredSkills: ["Node.js", "Go", "Microservices", "Docker", "Kubernetes"],
    description:
      "Build and maintain highly available microservices, with a focus on performance, scalability, and observability.",
  },
  {
    title: "Data Analyst (BI)",
    company: "Insight Metrics",
    location: "Pune",
    minSalary: 450000,
    maxSalary: 900000,
    jobType: "onsite",
    experienceLevel: "junior",
    requiredSkills: ["SQL", "Power BI", "Excel", "Data Visualization"],
    description:
      "Create dashboards and reports for business stakeholders, transforming raw data into actionable insights.",
  },
  {
    title: "Machine Learning Engineer (NLP)",
    company: "Verbo AI",
    location: "Hyderabad",
    minSalary: 1300000,
    maxSalary: 2400000,
    jobType: "remote",
    experienceLevel: "senior",
    requiredSkills: ["Python", "NLP", "TensorFlow", "PyTorch", "Data Science"],
    description:
      "Develop NLP models for classification and recommendation tasks, optimizing for both accuracy and performance.",
  },
  {
    title: "DevOps Engineer (Kubernetes)",
    company: "InfraCloud India",
    location: "Bangalore",
    minSalary: 1000000,
    maxSalary: 2100000,
    jobType: "hybrid",
    experienceLevel: "mid",
    requiredSkills: ["Kubernetes", "Docker", "AWS", "CI/CD", "Terraform"],
    description:
      "Manage Kubernetes clusters, automate infrastructure provisioning, and improve CI/CD workflows for engineering teams.",
  },
  {
    title: "UI Engineer",
    company: "CreativePixels",
    location: "Chandigarh",
    minSalary: 500000,
    maxSalary: 950000,
    jobType: "onsite",
    experienceLevel: "junior",
    requiredSkills: ["HTML", "CSS", "JavaScript", "Tailwind", "React"],
    description:
      "Implement pixel-perfect UI components and animations, ensuring consistency across multiple products and platforms.",
  },
  {
    title: "Software Engineer (Product)",
    company: "Productify",
    location: "Indore",
    minSalary: 700000,
    maxSalary: 1400000,
    jobType: "remote",
    experienceLevel: "mid",
    requiredSkills: ["JavaScript", "React", "Node.js", "MongoDB", "Git"],
    description:
      "Work as part of a cross-functional product team, delivering features across the stack from API to UI.",
  },
  {
    title: "Python Developer (Data Platform)",
    company: "DataSphere",
    location: "Lucknow",
    minSalary: 650000,
    maxSalary: 1300000,
    jobType: "hybrid",
    experienceLevel: "mid",
    requiredSkills: ["Python", "ETL", "Airflow", "SQL", "AWS"],
    description:
      "Develop data ingestion pipelines and transformation workflows to power analytics and reporting use-cases.",
  },
  {
    title: "React Native Developer",
    company: "MobilityX",
    location: "Kochi",
    minSalary: 600000,
    maxSalary: 1300000,
    jobType: "onsite",
    experienceLevel: "mid",
    requiredSkills: ["React Native", "JavaScript", "TypeScript", "Git"],
    description:
      "Build and maintain cross-platform mobile applications using React Native, focusing on performance and usability.",
  },
  {
    title: "Full Stack Developer (Python/React)",
    company: "StackForge",
    location: "Surat",
    minSalary: 800000,
    maxSalary: 1600000,
    jobType: "remote",
    experienceLevel: "mid",
    requiredSkills: ["Python", "Django", "React", "PostgreSQL", "Docker"],
    description:
      "Implement full stack features for internal tools and customer-facing dashboards using Django and React.",
  },
  {
    title: "Backend Developer (Node.js & MongoDB)",
    company: "ScaleHub",
    location: "Patna",
    minSalary: 550000,
    maxSalary: 1100000,
    jobType: "onsite",
    experienceLevel: "junior",
    requiredSkills: ["Node.js", "Express", "MongoDB", "REST APIs"],
    description:
      "Help build backend services and APIs for SaaS products, with mentorship from senior engineers.",
  },
  {
    title: "Frontend Developer (TypeScript)",
    company: "BrightUI",
    location: "Bhopal",
    minSalary: 550000,
    maxSalary: 1150000,
    jobType: "hybrid",
    experienceLevel: "junior",
    requiredSkills: ["TypeScript", "React", "HTML", "CSS", "Tailwind"],
    description:
      "Create scalable and type-safe frontend components using React and TypeScript, working in an agile team.",
  },
  {
    title: "DevOps Engineer (Cloud Native)",
    company: "CloudNative Labs",
    location: "Mumbai",
    minSalary: 1100000,
    maxSalary: 2200000,
    jobType: "remote",
    experienceLevel: "senior",
    requiredSkills: ["Kubernetes", "Docker", "AWS", "GitOps", "Monitoring"],
    description:
      "Lead DevOps initiatives around cloud-native tooling, observability, and GitOps workflows for microservices.",
  },
  {
    title: "Machine Learning Engineer (Recommendations)",
    company: "RecoTech",
    location: "Bangalore",
    minSalary: 1200000,
    maxSalary: 2300000,
    jobType: "hybrid",
    experienceLevel: "mid",
    requiredSkills: ["Python", "Machine Learning", "Recommendation Systems", "TensorFlow"],
    description:
      "Design and deploy recommendation algorithms for personalized content and product suggestions at scale.",
  },
  {
    title: "Full Stack Developer (Java/React)",
    company: "EnterpriseWorks",
    location: "Chennai",
    minSalary: 900000,
    maxSalary: 1900000,
    jobType: "onsite",
    experienceLevel: "mid",
    requiredSkills: ["Java", "Spring Boot", "React", "SQL", "Docker"],
    description:
      "Develop enterprise-grade features using Java on the backend and React on the frontend, integrating with existing systems.",
  },
];

async function seed() {
  try {
    console.log("Connecting to MongoDB:", MONGODB_URI);
    await mongoose.connect(MONGODB_URI);
    console.log("Connected. Clearing existing jobs...");

    await Job.deleteMany({});

    const createdById = randomObjectId();
    const docs = jobs.map((job) => ({
      ...job,
      createdBy: createdById,
    }));

    await Job.insertMany(docs);
    console.log(`Inserted ${docs.length} jobs.`);
  } catch (err) {
    console.error("Error seeding jobs:", err);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

seed();

