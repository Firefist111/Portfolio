import { Github, Linkedin, Mail, Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-tech-blue/20 py-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-muted-foreground text-sm">
              © {currentYear} Aniketh Naik. Made with{" "}
              <Heart className="inline h-4 w-4 text-tech-blue mx-1" />
              and lots of coffee.
            </p>
          </div>
          
          <div className="flex space-x-4">
            <a
              href="https://github.com/Firefist111"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full hover:bg-tech-blue/10 transition-colors group"
            >
              <Github className="h-5 w-5 text-muted-foreground group-hover:text-tech-blue transition-colors" />
            </a>
            <a
              href="https://www.linkedin.com/in/aniket-naik-43a998251/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full hover:bg-tech-blue/10 transition-colors group"
            >
              <Linkedin className="h-5 w-5 text-muted-foreground group-hover:text-tech-blue transition-colors" />
            </a>
            <a
              href="mailto:aniketnaik2004@gmail.com"
              className="p-2 rounded-full hover:bg-tech-blue/10 transition-colors group"
            >
              <Mail className="h-5 w-5 text-muted-foreground group-hover:text-tech-blue transition-colors" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;