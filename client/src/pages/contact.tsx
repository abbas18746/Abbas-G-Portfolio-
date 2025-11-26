import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Linkedin, Phone, FileText, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Contact() {
  const contactLinks = [
    {
      icon: <Mail className="h-6 w-6" />,
      label: "Email",
      value: "Contact via Email",
      href: "mailto:abbas@example.com", // Placeholder
      color: "text-blue-500"
    },
    {
      icon: <Linkedin className="h-6 w-6" />,
      label: "LinkedIn",
      value: "Connect on LinkedIn",
      href: "https://linkedin.com", // Placeholder
      color: "text-blue-700"
    },
    {
      icon: <Phone className="h-6 w-6" />,
      label: "Phone",
      value: "+91 XXXXX XXXXX", // Placeholder
      href: "tel:+910000000000",
      color: "text-green-600"
    }
  ];

  return (
    <div className="container mx-auto px-6 py-16 min-h-[80vh] flex flex-col justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 max-w-2xl mx-auto text-center"
      >
        <h1 className="text-4xl font-display font-bold mb-4">Get in Touch</h1>
        <p className="text-muted-foreground text-lg">
          I'm always open to discussing new opportunities, collaborations, or just having a chat about business analysis and finance.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto w-full mb-12">
        {contactLinks.map((link, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <a href={link.href} target="_blank" rel="noopener noreferrer" className="block h-full">
              <Card className="h-full border-none shadow-sm bg-secondary/30 hover:bg-secondary/50 transition-all hover:-translate-y-1 duration-300 group cursor-pointer">
                <CardContent className="flex flex-col items-center justify-center p-8 text-center h-full">
                  <div className={`p-4 rounded-full bg-background mb-4 ${link.color} group-hover:scale-110 transition-transform duration-300`}>
                    {link.icon}
                  </div>
                  <h3 className="font-medium text-lg mb-1">{link.label}</h3>
                  <p className="text-muted-foreground text-sm flex items-center gap-1">
                    {link.value} <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </p>
                </CardContent>
              </Card>
            </a>
          </motion.div>
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-center"
      >
        <Button size="lg" className="rounded-full" onClick={() => window.print()}>
          <FileText className="mr-2 h-4 w-4" /> Download Resume
        </Button>
      </motion.div>
    </div>
  );
}