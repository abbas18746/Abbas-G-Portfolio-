import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Building2, GraduationCap, Briefcase } from "lucide-react";

export default function Experience() {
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
          <motion.div variants={item}>
            <Card className="border-none shadow-sm bg-secondary/30 hover:bg-secondary/50 transition-colors">
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                  <CardTitle className="text-xl">Accountant</CardTitle>
                  <Badge variant="secondary" className="w-fit flex items-center gap-1">
                    <Calendar className="h-3 w-3" /> Feb 2024 - Aug 2024
                  </Badge>
                </div>
                <CardDescription className="flex items-center gap-2 text-base">
                  <Building2 className="h-4 w-4" /> Ismail k Poonawala & Asso
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-outside ml-5 space-y-2 text-muted-foreground">
                  <li>Maintained and updated financial records using Tally ERP and Excel, ensuring accuracy and timely reporting.</li>
                  <li>Managed bank statements, purchase, and sales entries, reducing errors and improving record-keeping efficiency.</li>
                  <li>Collaborated with the team to streamline processes and improve data entry workflow.</li>
                  <li>Assisted the team with GST filing and supported compliance-related tasks.</li>
                  <li>Contributed to smooth and efficient daily accounting operations.</li>
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        </section>

        {/* Projects */}
        <section>
          <h2 className="text-2xl font-display font-semibold mb-6 flex items-center gap-2">
            <Briefcase className="h-6 w-6" /> Projects
          </h2>
          <motion.div variants={item}>
            <Card className="border-none shadow-sm bg-secondary/30 hover:bg-secondary/50 transition-colors">
              <CardHeader>
                <CardTitle className="text-xl">Gymshark Product Dashboard</CardTitle>
                <CardDescription className="flex items-center gap-2">
                  Tech Stack: Power BI, MySQL
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-outside ml-5 space-y-2 text-muted-foreground">
                  <li>Processed and cleaned a 45,000-row dataset using Power Query to prepare it for analysis.</li>
                  <li>Used MySQL for initial data validation and structural exploration.</li>
                  <li>Developed a Power BI dashboard with custom DAX calculations to track pricing trends and inventory variety.</li>
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        </section>

        {/* Education */}
        <section>
          <h2 className="text-2xl font-display font-semibold mb-6 flex items-center gap-2">
            <GraduationCap className="h-6 w-6" /> Education
          </h2>
          <div className="grid gap-6">
            <motion.div variants={item}>
              <Card className="border-none shadow-sm bg-secondary/30 hover:bg-secondary/50 transition-colors">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">Bachelor of Business Administration (BBA)</CardTitle>
                      <CardDescription>DES Pune University</CardDescription>
                    </div>
                    <Badge variant="outline">2024-2027</Badge>
                  </div>
                </CardHeader>
              </Card>
            </motion.div>

            <motion.div variants={item}>
              <Card className="border-none shadow-sm bg-secondary/30 hover:bg-secondary/50 transition-colors">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">HSC, Commerce</CardTitle>
                      <CardDescription>Vishwakarma Institute of Technology</CardDescription>
                    </div>
                    <Badge variant="outline">2022-2024</Badge>
                  </div>
                </CardHeader>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* Certifications */}
        <section>
          <h2 className="text-2xl font-display font-semibold mb-6 flex items-center gap-2">
             Certifications
          </h2>
          <motion.div variants={item}>
            <Card className="border-none shadow-sm bg-secondary/30 hover:bg-secondary/50 transition-colors">
              <CardHeader>
                <CardTitle className="text-lg">McKinsey Forward Program</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Gained hands-on experience in problem-solving, effective communication, and leadership development.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </section>

      </motion.div>
    </div>
  );
}