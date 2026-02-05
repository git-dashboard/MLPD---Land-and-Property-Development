/* Design: About page with warm organic aesthetic
 * Career journey, personal philosophy, and interests
 */

import { Card, CardContent } from "@/components/ui/card";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import { Award, Heart, Lightbulb, Target, Users } from "lucide-react";

export default function About() {
  const values = [
    {
      icon: Users,
      title: "Collaboration",
      description:
        "I believe the best outcomes arise when we work together, leveraging diverse perspectives and experiences. Whether at home, work, or within the broader community, a team-oriented approach amplifies our collective potential.",
    },
    {
      icon: Target,
      title: "Precision & Problem-Solving",
      description:
        "My background in troubleshooting complex systems has given me a deep understanding of intricate processes and analytical thinking that translates directly to land development challenges.",
    },
    {
      icon: Lightbulb,
      title: "Innovation & Curiosity",
      description:
        "With a curious, innovative mindset, I approach each project with fresh eyes, seeking creative solutions that balance environmental, social, and financial sustainability.",
    },
    {
      icon: Heart,
      title: "Community Impact",
      description:
        "My focus extends beyond individual transactions to decisions that benefit entire communities, creating lasting value for all stakeholders involved.",
    },
    {
      icon: Award,
      title: "Continuous Learning",
      description:
        "Pursuing my MLPD degree at 63 demonstrates my commitment to growth and staying at the forefront of industry best practices and emerging trends.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-display font-bold text-foreground">
              About Dan
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              A journey from semiconductor technology to land development,
              guided by collaboration, innovation, and community impact
            </p>
          </div>
        </div>
      </section>

      {/* Career Journey Section */}
      <section className="py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="space-y-6">
              <h2 className="text-4xl font-display font-bold text-foreground">
                My Journey
              </h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed text-lg">
                <p>
                  First and foremost, I am a devoted husband, father, and friend
                  who believes in the power of collaboration. The best outcomes
                  arise when we work together, leveraging diverse perspectives
                  and experiences. Whether at home, work, or within the broader
                  global community, a team-oriented approach amplifies our
                  collective potential far beyond what any single individual
                  could achieve.
                </p>
                <p>
                  This journey began with electronics, where my skills were
                  honed troubleshooting complex mechanical, optical, and highly
                  specialized electronic photomask and wafer inspection
                  equipment in the semiconductor industry. Working at companies
                  like NXP Semiconductors in Austin, I achieved greater than 98%
                  equipment uptime through disciplined preventive maintenance,
                  corrective actions, and detailed technical documentation. This
                  foundation gave me a deep understanding of intricate systems
                  and problem-solving that would prove invaluable in my next
                  chapter.
                </p>
                <p>
                  A move from Silicon Valley to Austin sparked an interest in
                  real estate. What started as a side project — buying and
                  renovating properties for supplemental income — soon turned
                  into a full-fledged passion. This led me to transition from
                  the high-tech world into real estate sales, ultimately
                  becoming a licensed Texas Real Estate Broker and delving
                  deeper into the land and homebuilding industry, a path I never
                  expected but am incredibly grateful for today.
                </p>
                <p>
                  Through my brokerage work at Austin Home Connection, I
                  engineered significant transactions including a $16M
                  multi-tract land assemblage near the Tesla Gigafactory. This
                  complex deal required consolidating three ownership groups
                  into tax-efficient exchanges, coordinating title and exchange
                  intermediaries, and maintaining momentum from first contact
                  through closing within nine months. I also marketed and sold
                  60 acres of old-growth timberland and facilitated agricultural
                  land sales by resolving complex estate matters with legal
                  counsel.
                </p>
                <p>
                  Fast forward to today, and I have earned a Master of Land and
                  Property Development degree from Texas A&M University with a
                  strong focus on creating solutions that balance environmental,
                  social, and financial sustainability in our ever-evolving
                  world. My aim is to help contribute to decisions that benefit
                  not just individuals but entire communities.
                </p>
              </div>
            </div>

            {/* Personal Interest */}
            <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
              <CardContent className="p-8 space-y-4">
                <h3 className="text-2xl font-display font-semibold text-foreground">
                  Beyond Work
                </h3>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  On a separate note, a passion of mine is the joy of fly
                  fishing whenever possible, as it is truly a "Zen-like"
                  experience with a sensory feeling of being at one with
                  yourself and nature that many should experience at some point
                  in their lives. This practice of patience, observation, and
                  connection with the environment mirrors my approach to land
                  development — thoughtful, deliberate, and respectful of the
                  natural world.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-display font-bold text-foreground">
                Core Values & Philosophy
              </h2>
              <p className="text-lg text-muted-foreground">
                The principles that guide my professional approach
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {values.map((value, index) => (
                <Card
                  key={index}
                  className="border-border shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                  <CardContent className="p-6 space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                      <value.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-display font-semibold text-foreground">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Closing Statement */}
      <section className="py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <Card className="border-secondary/20 bg-gradient-to-br from-secondary/5 to-transparent">
              <CardContent className="p-12 text-center space-y-6">
                <h2 className="text-3xl font-display font-bold text-foreground">
                  Looking Forward
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  With a curious, innovative mindset and a genuine enjoyment of
                  building meaningful relationships, this new journey excites me
                  for the opportunities ahead and the ability to connect with
                  you while embarking on this next chapter of our careers
                  together.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
