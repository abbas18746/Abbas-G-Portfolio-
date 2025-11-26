import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import background from "@assets/generated_images/minimalist_abstract_white_and_light_gray_geometric_shapes.png";

export default function Home() {
  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex items-center">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage: `url(${background})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-sm font-medium tracking-wider text-muted-foreground uppercase mb-4 block">
              Portfolio
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-primary mb-6 leading-[1.1]">
              Abbas Ghadiyali
            </h1>
            <h2 className="text-xl md:text-2xl text-muted-foreground font-light mb-8 leading-relaxed">
              Business Administration Student exploring the intersection of <span className="text-foreground font-medium">Finance</span> and <span className="text-foreground font-medium">Data Analytics</span>.
            </h2>
            
            <div className="flex flex-wrap gap-4">
              <Link 
                href="/experience" 
                className={cn(buttonVariants({ size: "lg" }), "rounded-full px-8 text-base group")}
              >
                View Experience
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              
              <Link 
                href="/contact" 
                className={cn(buttonVariants({ variant: "outline", size: "lg" }), "rounded-full px-8 text-base bg-background/50 backdrop-blur-sm hover:bg-background/80")}
              >
                Contact Me
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}