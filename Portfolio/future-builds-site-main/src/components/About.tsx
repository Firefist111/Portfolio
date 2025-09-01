import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const skills = [
  { category: "Languages", items: ["JavaScript", "Python", "C"] },
  { category: "Frontend", items: ["HTML/CSS", "Bootstrap"] },
  { category: "Backend", items: ["Node.js", "Express", "MongoDB", "SQL"] },
  { category: "Tools", items: ["Git", "GitHub", "Firebase", "Supabase"] },
];

const About = () => {
  return (
    <section id="about" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Driven by curiosity and powered by caffeine ☕
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Bio Section */}
          <div className="animate-slide-up">
            <Card className="bg-gradient-card border-tech-blue/20 shadow-card">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6 text-tech-cyan">My Journey</h3>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    I'm a final-year Software Engineering student with a passion for creating 
                    digital experiences that matter. My journey began with curiosity about how 
                    websites work, and has evolved into a deep love for problem-solving through code.
                  </p>
                  <p>
                    Currently studying at Mumbai University, I'm in my final year focusing on 
                    full-stack development and machine learning applications that solve real-world problems.
                  </p>
                  <p>
                    When I'm not coding, I enjoy playing outdoor sports, which help me stay active and 
                    build teamwork skills. In my free time, I also like exploring new activities that 
                    keep me engaged and energized.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Skills Section */}
          <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <h3 className="text-2xl font-semibold mb-8 text-center lg:text-left">
              <span className="text-gradient">Technical Skills</span>
            </h3>
            <div className="space-y-6">
              {skills.map((skillGroup, index) => (
                <Card key={index} className="bg-gradient-card border-tech-blue/20 shadow-card">
                  <CardContent className="p-6">
                    <h4 className="text-lg font-semibold text-tech-cyan mb-4">
                      {skillGroup.category}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {skillGroup.items.map((skill, skillIndex) => (
                        <Badge
                          key={skillIndex}
                          variant="secondary"
                          className="bg-tech-blue/10 text-tech-blue border-tech-blue/30 hover:bg-tech-blue/20 transition-colors"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;