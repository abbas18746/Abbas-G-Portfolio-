import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Building2, GraduationCap, Briefcase, ArrowRight, ExternalLink } from "lucide-react";
import { usePortfolio } from "@/hooks/use-portfolio";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Experience() {
  const { data } = usePortfolio();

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
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="container mx-auto px-6 py-16 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12"
      >
        <h1 className="text-4xl font-display font-bold mb-4">Experience & Education</h1>
        <p className="text-muted-foreground text-lg">My professional journey and academic background.</p>
      </motion.div>

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-12"
      >
        {/* Work Experience */}
        <section>
          <h2 className="text-2xl font-display font-semibold mb-6 flex items-center gap-2">
            <Briefcase className="h-6 w-6" /> Work Experience
          </h2>
          {data.experience.map((exp) => (
            <motion.div key={exp.id} variants={item} className="mb-6">
              <Card className="border-none shadow-sm bg-secondary/30 hover:bg-secondary/50 transition-colors">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                    <CardTitle className="text-xl">{exp.role}</CardTitle>
                    <Badge variant="secondary" className="w-fit flex items-center gap-1">
                      <Calendar className="h-3 w-3" /> {exp.period}
                    </Badge>
                  </div>
                  <CardDescription className="flex items-center gap-2 text-base">
                    <Building2 className="h-4 w-4" /> {exp.company}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc list-outside ml-5 space-y-2 text-muted-foreground">
                    {exp.description.map((desc, i) => (
                      <li key={i}>{desc}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </section>

        {/* Projects */}
        <section>
          <h2 className="text-2xl font-display font-semibold mb-6 flex items-center gap-2">
            <Briefcase className="h-6 w-6" /> Projects
          </h2>
          {data.projects.map((proj) => (
            <motion.div key={proj.id} variants={item} className="mb-6">
              <Card className="border-none shadow-sm bg-secondary/30 hover:bg-secondary/50 transition-colors">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl flex items-center gap-2">
                        {proj.title}
                      </CardTitle>
                      <CardDescription className="flex items-center gap-2">
                        Tech Stack: {proj.tech}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc list-outside ml-5 space-y-2 text-muted-foreground">
                    {proj.description.map((desc, i) => (
                      <li key={i}>{desc}</li>
                    ))}
                  </ul>
                  {proj.link && (
                    <div className="mt-4">
                      <a 
                        href={proj.link} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="inline-flex items-center text-sm font-medium text-primary hover:underline"
                      >
                        View Project <ExternalLink className="ml-1 h-3 w-3" />
                      </a>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </section>

        {/* Education */}
        <section>
          <h2 className="text-2xl font-display font-semibold mb-6 flex items-center gap-2">
            <GraduationCap className="h-6 w-6" /> Education
          </h2>
          <div className="grid gap-6">
            {data.education.map((edu, idx) => (
              <motion.div key={idx} variants={item}>
                <Card className="border-none shadow-sm bg-secondary/30 hover:bg-secondary/50 transition-colors">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{edu.title}</CardTitle>
                        <CardDescription>{edu.school}</CardDescription>
                      </div>
                      <Badge variant="outline">{edu.period}</Badge>
                    </div>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        <motion.div variants={item} className="flex justify-end pt-8">
          <Link href="/skills">
            <Button size="lg" className="group">
              Next: Skills
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}