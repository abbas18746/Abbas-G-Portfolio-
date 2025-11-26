import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Skills() {
  const skillCategories = [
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
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, scale: 0.9 },
    show: { opacity: 1, scale: 1 }
  };

  return (
    <div className="container mx-auto px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 max-w-4xl mx-auto text-center"
      >
        <h1 className="text-4xl font-display font-bold mb-4">Skills & Expertise</h1>
        <p className="text-muted-foreground text-lg">A comprehensive overview of my technical and professional capabilities.</p>
      </motion.div>

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
      >
        {skillCategories.map((category, idx) => (
          <motion.div key={idx} variants={item}>
            <Card className="h-full border-none shadow-sm bg-secondary/30 hover:bg-secondary/50 transition-all hover:-translate-y-1 duration-300">
              <CardHeader>
                <CardTitle className="text-xl text-primary">{category.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span 
                      key={skill} 
                      className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-background border border-border text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}