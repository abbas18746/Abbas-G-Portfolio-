import React, { createContext, useContext, useState, useEffect } from "react";

// Define types for our data
export interface Profile {
  name: string;
  tagline: string;
  location: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tech: string;
  description: string[];
  link?: string;
}

export interface EducationItem {
  title: string;
  school: string;
  period: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface ContactLink {
  type: 'email' | 'linkedin' | 'phone';
  value: string;
  label: string;
}

export interface PortfolioData {
  profile: Profile;
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  skills: SkillCategory[];
  contact: ContactLink[];
}

interface PortfolioContextType {
  data: PortfolioData;
  updateProfile: (profile: Profile) => void;
  updateExperience: (experience: ExperienceItem[]) => void;
  updateProjects: (projects: ProjectItem[]) => void;
  updateEducation: (education: EducationItem[]) => void;
  updateSkills: (skills: SkillCategory[]) => void;
  resetToDefaults: () => void;
}

const defaultData: PortfolioData = {
  profile: {
    name: "Abbas Ghadiyali",
    tagline: "Business Administration Student exploring the intersection of Finance and Data Analytics.",
    location: "Pune, India"
  },
  experience: [
    {
      id: "exp1",
      role: "Accountant",
      company: "Ismail k Poonawala & Asso",
      period: "Feb 2024 - Aug 2024",
      description: [
        "Maintained and updated financial records using Tally ERP and Excel, ensuring accuracy and timely reporting.",
        "Managed bank statements, purchase, and sales entries, reducing errors and improving record-keeping efficiency.",
        "Collaborated with the team to streamline processes and improve data entry workflow.",
        "Assisted the team with GST filing and supported compliance-related tasks.",
        "Contributed to smooth and efficient daily accounting operations."
      ]
    }
  ],
  projects: [
    {
      id: "proj1",
      title: "Gymshark Product Dashboard",
      tech: "Power BI, MySQL",
      description: [
        "Processed and cleaned a 45,000-row dataset using Power Query to prepare it for analysis.",
        "Used MySQL for initial data validation and structural exploration.",
        "Developed a Power BI dashboard with custom DAX calculations to track pricing trends and inventory variety."
      ],
      link: "https://example.com/dashboard"
    }
  ],
  education: [
    { title: "Bachelor of Business Administration (BBA)", school: "DES Pune University", period: "2024-2027" },
    { title: "HSC, Commerce", school: "Vishwakarma Institute of Technology", period: "2022-2024" }
  ],
  skills: [
    {
      title: "Technical Skills",
      skills: ["MySQL", "Excel", "Tableau", "Power BI", "Power Query"]
    },
    {
      title: "Accounting",
      skills: ["Tally ERP", "Financial Reporting", "GST Filing", "Bank Reconciliation"]
    },
    {
      title: "AI Tools",
      skills: ["ChatGPT", "Claude", "Google Gemini"]
    },
    {
      title: "Business Analysis",
      skills: ["Requirements Gathering", "Stakeholder Management", "Data Analysis"]
    },
    {
      title: "Soft Skills",
      skills: ["Communication", "Problem Solving", "Leadership", "Team Collaboration"]
    }
  ],
  contact: [
    { type: 'email', value: "abbas@example.com", label: "Email" },
    { type: 'linkedin', value: "https://linkedin.com", label: "LinkedIn" },
    { type: 'phone', value: "+91 XXXXX XXXXX", label: "Phone" }
  ]
};

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<PortfolioData>(() => {
    const saved = localStorage.getItem("portfolio_data");
    return saved ? JSON.parse(saved) : defaultData;
  });

  useEffect(() => {
    localStorage.setItem("portfolio_data", JSON.stringify(data));
  }, [data]);

  const updateProfile = (profile: Profile) => {
    setData(prev => ({ ...prev, profile }));
  };

  const updateExperience = (experience: ExperienceItem[]) => {
    setData(prev => ({ ...prev, experience }));
  };

  const updateProjects = (projects: ProjectItem[]) => {
    setData(prev => ({ ...prev, projects }));
  };

  const updateEducation = (education: EducationItem[]) => {
    setData(prev => ({ ...prev, education }));
  };

  const updateSkills = (skills: SkillCategory[]) => {
    setData(prev => ({ ...prev, skills }));
  };

  const resetToDefaults = () => {
    setData(defaultData);
  };

  return (
    <PortfolioContext.Provider value={{ data, updateProfile, updateExperience, updateProjects, updateEducation, updateSkills, resetToDefaults }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (context === undefined) {
    throw new Error("usePortfolio must be used within a PortfolioProvider");
  }
  return context;
}