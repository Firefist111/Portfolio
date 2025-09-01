import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Phone, Send } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Let's discuss opportunities and bring your ideas to life
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="animate-slide-up">
            <h3 className="text-2xl font-semibold mb-8 text-tech-cyan">
              Let's Connect
            </h3>
            
            <div className="space-y-6 mb-8">
              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-full bg-tech-blue/10 border border-tech-blue/30">
                  <Mail className="h-5 w-5 text-tech-blue" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Email</p>
                  <a href="mailto:aniketnaik2004@gmail.com" className="text-muted-foreground hover:text-tech-blue transition-colors">
                    aniketnaik2004@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-full bg-tech-blue/10 border border-tech-blue/30">
                  <Phone className="h-5 w-5 text-tech-blue" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Phone</p>
                  <a href="tel:+919167716719" className="text-muted-foreground hover:text-tech-blue transition-colors">
                    9167716719
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-full bg-tech-blue/10 border border-tech-blue/30">
                  <MapPin className="h-5 w-5 text-tech-blue" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Location</p>
                  <p className="text-muted-foreground">Mumbai, Maharashtra</p>
                </div>
              </div>
            </div>

            <div className="text-muted-foreground">
              <p className="mb-4">
                I'm currently open to internship opportunities and freelance projects. 
                Whether you have a project in mind or just want to chat about technology, 
                I'd love to hear from you!
              </p>
              <p>
                Response time: Usually within 24 hours ⚡
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <Card className="bg-gradient-card border-tech-blue/20 shadow-card">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6 text-tech-cyan">
                  Send a Message
                </h3>
                
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-foreground mb-2">
                        First Name
                      </label>
                      <Input
                        id="firstName"
                        placeholder="John"
                        className="bg-background/50 border-tech-blue/30 focus:border-tech-blue"
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-foreground mb-2">
                        Last Name
                      </label>
                      <Input
                        id="lastName"
                        placeholder="Doe"
                        className="bg-background/50 border-tech-blue/30 focus:border-tech-blue"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                      Email
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john.doe@example.com"
                      className="bg-background/50 border-tech-blue/30 focus:border-tech-blue"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                      Subject
                    </label>
                    <Input
                      id="subject"
                      placeholder="Let's work together"
                      className="bg-background/50 border-tech-blue/30 focus:border-tech-blue"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                      Message
                    </label>
                    <Textarea
                      id="message"
                      placeholder="Tell me about your project or opportunity..."
                      rows={6}
                      className="bg-background/50 border-tech-blue/30 focus:border-tech-blue resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-tech-blue hover:bg-tech-blue/90 text-background shadow-glow"
                  >
                    <Send className="mr-2 h-4 w-4" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;