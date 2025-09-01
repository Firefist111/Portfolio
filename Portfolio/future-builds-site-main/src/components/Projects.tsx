import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Big Mart Sales Prediction",
    description: "The Big Mart Sales Prediction project applies machine learning techniques to forecast sales of retail products based on attributes like item type, outlet size, and location. By analyzing historical data, the model identifies patterns influencing sales performance. This helps retailers optimize inventory, improve decision-making, and enhance revenue forecasting.",
    image: "/placeholder.svg",
    technologies: ["Python", "Machine Learning", "Data Analysis", "Pandas", "Scikit-learn"],
    github: "https://github.com/Firefist111/BigMart-Sales-Prediction",
    live: null,
    featured: true
  },
  {
    title: "E-commerce App",
    description: "The E-commerce App is a full-stack application that allows users to browse products, add items to a cart, and securely complete purchases. It includes features like user authentication, order tracking, and payment integration. The app enhances the shopping experience with a responsive interface and efficient database management.",
    image: "/placeholder.svg",
    technologies: ["JavaScript", "Node.js", "Express", "MongoDB", "HTML/CSS"],
    github: "https://github.com/Firefist111/E-commerce-App",
    live: null,
    featured: true
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A showcase of my recent work and contributions to the development community
          </p>
        </div>

        {/* Featured Projects */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {projects
            .filter(project => project.featured)
            .map((project, index) => (
              <Card
                key={index}
                className="group bg-gradient-card border-tech-blue/20 shadow-card hover:shadow-glow transition-all duration-300 overflow-hidden animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader className="p-0">
                  <div className="relative overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-hero opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <CardTitle className="text-xl mb-3 text-foreground group-hover:text-tech-cyan transition-colors">
                    {project.title}
                  </CardTitle>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge
                        key={techIndex}
                        variant="secondary"
                        className="bg-tech-blue/10 text-tech-blue border-tech-blue/30"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="border-tech-blue text-tech-blue hover:bg-tech-blue hover:text-background"
                    >
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-4 w-4" />
                        Code
                      </a>
                    </Button>
                    {project.live && (
                      <Button
                        asChild
                        size="sm"
                        className="bg-tech-cyan hover:bg-tech-cyan/90 text-background"
                      >
                        <a href={project.live} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="mr-2 h-4 w-4" />
                          Live Demo
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
        </div>

        {/* Other Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects
            .filter(project => !project.featured)
            .map((project, index) => (
              <Card
                key={index}
                className="group bg-gradient-card border-tech-blue/20 shadow-card hover:shadow-glow transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${(index + 2) * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <CardTitle className="text-lg mb-3 text-foreground group-hover:text-tech-cyan transition-colors">
                    {project.title}
                  </CardTitle>
                  <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech, techIndex) => (
                      <Badge
                        key={techIndex}
                        variant="secondary"
                        className="bg-tech-blue/10 text-tech-blue border-tech-blue/30 text-xs"
                      >
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{project.technologies.length - 3} more
                      </Badge>
                    )}
                  </div>

                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="border-tech-blue text-tech-blue hover:bg-tech-blue hover:text-background"
                  >
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-3 w-3" />
                      View Code
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
