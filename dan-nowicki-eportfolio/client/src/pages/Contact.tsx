/* Design: Contact page with warm organic aesthetic
 * Contact information and professional links
 */

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import { Linkedin, Mail, MapPin, Phone, FileText } from "lucide-react";

export default function Contact() {
  const contactMethods = [
    {
      icon: Phone,
      title: "Phone",
      value: "(512) 633-1780",
      href: "tel:+15126331780",
      description: "Available for calls during business hours",
    },
    {
      icon: Mail,
      title: "Email",
      value: "dannowicki5@gmail.com",
      href: "mailto:dannowicki5@gmail.com",
      description: "Preferred method for initial contact",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Austin, TX",
      href: null,
      description: "Open to relocation for the right opportunity",
    },
    {
      icon: Linkedin,
      title: "LinkedIn",
      value: "Connect on LinkedIn",
      href: "https://www.linkedin.com/in/dannowicki",
      description: "Professional network and recommendations",
    },
  ];

  const availability = [
    "Available for immediate opportunities",
    "Open to relocation nationwide",
    "Comfortable with travel requirements",
    "Seeking land acquisition or development roles",
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-display font-bold text-foreground">
              Let's Connect
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              I'm excited to discuss how my expertise in land acquisition and
              development can add value to your organization
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              {contactMethods.map((method, index) => (
                <Card
                  key={index}
                  className="border-border shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <method.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1 space-y-2">
                        <h3 className="text-lg font-display font-semibold text-foreground">
                          {method.title}
                        </h3>
                        {method.href ? (
                          <a
                            href={method.href}
                            className="text-primary hover:text-primary/80 transition-colors font-medium block"
                            target={method.href.startsWith("http") ? "_blank" : undefined}
                            rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          >
                            {method.value}
                          </a>
                        ) : (
                          <p className="text-foreground font-medium">
                            {method.value}
                          </p>
                        )}
                        <p className="text-sm text-muted-foreground">
                          {method.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Availability Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <Card className="border-border shadow-lg">
              <CardContent className="p-8 space-y-6">
                <div className="text-center space-y-4">
                  <h2 className="text-3xl font-display font-bold text-foreground">
                    Current Availability
                  </h2>
                  <p className="text-lg text-muted-foreground">
                    Ready to contribute immediately to your team's success
                  </p>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  {availability.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-4 rounded-xl bg-background"
                    >
                      <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                      <p className="text-foreground font-medium">{item}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
              <CardContent className="p-12 space-y-6">
                <h2 className="text-3xl font-display font-bold text-foreground text-center">
                  What I Bring to Your Organization
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed text-lg">
                  <p>
                    I can add value immediately through deal sourcing and
                    qualification, supporting underwriting and deal structuring,
                    building relationships with landowners and municipalities,
                    coordinating due diligence, and maintaining pipeline
                    discipline.
                  </p>
                  <p>
                    My combination of a Master of Land & Property Development
                    from Texas A&M University and extensive transaction
                    experience as a licensed Texas Real Estate Broker positions
                    me to contribute from day one. I bring proven capabilities
                    in market research, financial feasibility analysis, and
                    contract execution — all core disciplines required to
                    source, evaluate, and secure land opportunities.
                  </p>
                  <p>
                    I am comfortable operating in fast-paced environments where
                    initiative and follow-through matter, and I welcome the
                    opportunity to discuss your target markets and how I can
                    help expand your pipeline and deliver qualified deal flow.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Resume Download */}
      <section
        className="py-20 relative texture-overlay"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://private-us-east-1.manuscdn.com/sessionFile/8T0fMhon5aYvwZ47x2tiZT/sandbox/zJdOsZXaD7jUXIAIKKAkyT-img-5_1770306252000_na1fn_c3VzdGFpbmFibGUtZGV2ZWxvcG1lbnQ.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvOFQwZk1ob241YVl2d1o0N3gydGlaVC9zYW5kYm94L3pKZE9zWlhhRDdqVVhJQUlLS0FreVQtaW1nLTVfMTc3MDMwNjI1MjAwMF9uYTFmbl9jM1Z6ZEdGcGJtRmliR1V0WkdWMlpXeHZjRzFsYm5RLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=j0uCWDvg2zkX~u67wveMqGZP6TmXVTO29NaqaeBoyTgFUCIAlJ1vZiG5UtUk5MPeHdAARx7-rWFM199eGlk25pdFwaSuKf4w53DQgf3oX4EqyKNXrhWbE92zYs4DdGHQr9yv9wl~wQinL6R5C4wEITq6yHjhNvbZnd0fPJ9D~uBC2WzjScMUk0v2Q8QN1hAgZwqndsGVtMzJ8OnHmIeEi4Qu2DEnED-4iBJphcYdeQNlTSwuOZvb8-uQiWPHyjqN47tIvUxPl5dpBcb-qnyEMnh3ESj27enskx3lUDGqQqqzYl5ODDSY7Yg~B80PjT0BfHEHN0nNSui92pFUKAhu~w__')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center text-white space-y-6">
            <FileText className="h-16 w-16 mx-auto text-white/90" />
            <h2 className="text-4xl font-display font-bold">
              Download My Resume
            </h2>
            <p className="text-lg text-white/90">
              Get a comprehensive overview of my experience, education, and
              qualifications
            </p>
            <Button
              size="lg"
              className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg"
              asChild
            >
              <a href="https://files.manuscdn.com/user_upload_by_module/session_file/310519663336481853/BYulklCwtfHuELFe.docx" download="Dan_Nowicki_Resume.docx" target="_blank" rel="noopener noreferrer">
                Download Resume
              </a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
