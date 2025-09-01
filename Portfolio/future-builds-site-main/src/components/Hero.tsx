import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, Download } from "lucide-react";
import heroBackground from "@/assets/hero-background.jpg";

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBackground}
          alt="Hero Background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-hero opacity-10"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="text-center max-w-4xl mx-auto animate-fade-in">
          <div className="mb-6">
            <span className="text-tech-cyan text-lg font-medium">Hello, I'm</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-gradient">Aniketh Naik</span>
          </h1>
          
          <h2 className="text-2xl md:text-3xl text-muted-foreground mb-8">
            Final Year Software Engineering Student
          </h2>
          
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            I'm a final-year Software Engineering student with a passion for creating digital experiences that matter. My journey began with curiosity about how websites work, and has evolved into a deep love for problem-solving through code.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              onClick={() => scrollToSection("projects")}
              size="lg"
              className="bg-tech-blue hover:bg-tech-blue/90 text-background shadow-glow"
            >
              View My Work
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-tech-cyan text-tech-cyan hover:bg-tech-cyan hover:text-background"
            >
              <Download className="mr-2 h-4 w-4" />
              Download CV
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6">
            <a
              href="https://github.com/Firefist111"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-tech-blue/30 hover:border-tech-blue hover:bg-tech-blue/10 transition-all duration-300 group"
            >
              <Github className="h-6 w-6 text-tech-blue group-hover:scale-110 transition-transform" />
            </a>
            <a
              href="https://www.linkedin.com/in/aniket-naik-43a998251/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-tech-blue/30 hover:border-tech-blue hover:bg-tech-blue/10 transition-all duration-300 group"
            >
              <Linkedin className="h-6 w-6 text-tech-blue group-hover:scale-110 transition-transform" />
            </a>
            <a
              href="mailto:aniketnaik2004@gmail.com"
              className="p-3 rounded-full border border-tech-blue/30 hover:border-tech-blue hover:bg-tech-blue/10 transition-all duration-300 group"
            >
              <Mail className="h-6 w-6 text-tech-blue group-hover:scale-110 transition-transform" />
            </a>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-4 h-4 bg-tech-cyan rounded-full opacity-60 animate-float"></div>
      <div className="absolute top-40 right-20 w-6 h-6 bg-tech-purple rounded-full opacity-40 animate-float" style={{ animationDelay: '1s' }}></div>
      <div className="absolute bottom-40 left-20 w-8 h-8 bg-tech-blue rounded-full opacity-30 animate-float" style={{ animationDelay: '2s' }}></div>
    </section>
  );
};

export default Hero;