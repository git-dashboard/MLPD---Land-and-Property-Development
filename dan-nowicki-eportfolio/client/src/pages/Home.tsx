/* Design: Warm organic home page with Texas Hill Country aesthetic
 * Hero with background image, about section, skills showcase, CTA
 * Soft shadows, rounded corners, earth-toned palette
 */

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import {
  BarChart3,
  Building2,
  FileText,
  Handshake,
  Landmark,
  MapPin,
  TrendingUp,
} from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const skills = [
    {
      icon: MapPin,
      title: "Deal Sourcing & Pipeline Management",
      description:
        "Broker/owner outreach, structured follow-up, and lead qualification to build consistent deal flow.",
    },
    {
      icon: BarChart3,
      title: "Market Research & Site Screening",
      description:
        "Comprehensive CMAs, MLS analytics, ownership research, and constraint analysis.",
    },
    {
      icon: TrendingUp,
      title: "Financial Analysis & Underwriting",
      description:
        "Proformas, DCF modeling, sensitivity analysis, and compelling deal narratives.",
    },
    {
      icon: Landmark,
      title: "Due Diligence Leadership",
      description:
        "Title review, entitlement pathways, and infrastructure/utility assessment.",
    },
    {
      icon: FileText,
      title: "Contract Execution",
      description:
        "LOIs, PSAs, term negotiations, closing coordination, and document control.",
    },
    {
      icon: Handshake,
      title: "Stakeholder Coordination",
      description:
        "Collaboration with civil engineers, municipal planners, and development teams.",
    },
  ];

  const stats = [
    { value: "$16M", label: "Multi-Tract Land Assemblage" },
    { value: "60 Acres", label: "Timberland Marketing & Sale" },
    { value: "MLPD", label: "Texas A&M Graduate" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section
        className="relative min-h-[600px] flex items-center justify-center texture-overlay"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('https://private-us-east-1.manuscdn.com/sessionFile/8T0fMhon5aYvwZ47x2tiZT/sandbox/zJdOsZXaD7jUXIAIKKAkyT-img-1_1770306248000_na1fn_aGVyby1iYWNrZ3JvdW5k.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvOFQwZk1ob241YVl2d1o0N3gydGlaVC9zYW5kYm94L3pKZE9zWlhhRDdqVVhJQUlLS0FreVQtaW1nLTFfMTc3MDMwNjI0ODAwMF9uYTFmbl9hR1Z5YnkxaVlXTnJaM0p2ZFc1ay5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=GA-n0RnBTOTc6QUW31~SzIrMIFHADNkyAquu8hYIhgB3nY2vbLnq7gM8e24y8lQW4TtQm~cK99svWyl~Pq7L4QY29fRlzHEMHK9Nt~DYBiwYGfZbAOV-W~tL4NQiwR4bgfrHUce8Uwwh6Drsa9RbX2tAUvxiELTZHJMI9FbSKhq3Mz5rdbDZCMAhYHdb-skGXTMhOrDLU6Y1aIssQyoeQWSQ3QEz0S1okXFaCTf6UKCiJtVSInOMmHtyxwBAuvZPjdkF0oqFAn4yxtRLBULGIhxO4hw~qLxuAREvtYS5WkStJcPHzje1y7qb7Rm97v8MgYq6Ge5w~4Ogc98d7mABdg__')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center text-white space-y-6">
            <h1 className="text-5xl md:text-7xl font-display font-bold text-balance">
              Dan Nowicki
            </h1>
            <p className="text-xl md:text-2xl font-medium text-white/90">
              Land & Property Development Professional
            </p>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              Texas A&M MLPD Graduate | Licensed Real Estate Broker |
              Specializing in Land Acquisition, Development Analysis & Deal
              Execution
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                size="lg"
                className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg"
                asChild
              >
                <Link href="/projects">
                  View Projects
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
                asChild
              >
                <Link href="/contact">
                  Get in Touch
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-card">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center space-y-2">
                <div className="text-4xl md:text-5xl font-display font-bold text-primary">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
                Howdy!
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Thank you for visiting my professional portfolio. I am a
                  devoted husband, father, and friend who believes in the power
                  of collaboration. The best outcomes arise when we work
                  together, leveraging diverse perspectives and experiences.
                </p>
                <p>
                  My journey began with electronics, where I honed my skills
                  troubleshooting complex mechanical and electronic equipment in
                  the semiconductor industry. This foundation gave me a deep
                  understanding of intricate systems and problem-solving.
                </p>
                <p>
                  A move from Silicon Valley to Austin sparked my interest in
                  real estate. What started as a side project soon turned into a
                  full-fledged passion, leading me to transition into real
                  estate sales and ultimately becoming a Broker specializing in
                  land and homebuilding.
                </p>
                <p>
                  Now, having earned a Master of Land and Property Development
                  degree from Texas A&M University, I focus on creating
                  solutions that balance environmental, social, and financial
                  sustainability — contributing to decisions that benefit entire
                  communities.
                </p>
              </div>
              <Button
                variant="outline"
                size="lg"
                className="rounded-full"
                asChild
              >
                <Link href="/about">
                  Learn More About Me
                </Link>
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://private-us-east-1.manuscdn.com/sessionFile/8T0fMhon5aYvwZ47x2tiZT/sandbox/xewVBL431FW5cgCArjkvBq-img-1_1770307647000_na1fn_bGFuZC1kZXYtYWJzdHJhY3QtbmV3.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvOFQwZk1ob241YVl2d1o0N3gydGlaVC9zYW5kYm94L3hld1ZCTDQzMUZXNWNnQ0Fyamt2QnEtaW1nLTFfMTc3MDMwNzY0NzAwMF9uYTFmbl9iR0Z1WkMxa1pYWXRZV0p6ZEhKaFkzUXRibVYzLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=Xtby~Sc-mm9J5j9GyPGhQJT37nMFjYWe3TAhVJ9mIHgDvE~tfIAvnnPS-B8qzapdYSSLj2S1Un3fhX7Mste3eRw7-0FE9FpT3UWz0okFvO1Al0Ebc9adOIzMX5TeQfuS~bB-UsBpPLC3Ra4-E41Cd~vrIA3T5KpqGmS7Z6LUVBXjo0vWHfP9o~r-TvfR11qYpl8fVpxoojcKe3iz8SHsXc8mOPup1ME8BC-td2E6kbwPqyMV9e6QzWrlWzd0nN7qFJjvDfoP~WS-iBIDf5JDbt3hiPWciQ2J-te2EnKkhXYMVlGRcPZrHOs4k0LlwtADxeD5sazrmXwoi7UhzJIMCg__"
                  alt="Land Development Abstract"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
              Core Competencies
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive expertise in land acquisition, development analysis,
              and transaction execution
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skills.map((skill, index) => (
              <Card
                key={index}
                className="border-border shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <CardContent className="p-6 space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <skill.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-display font-semibold text-foreground">
                    {skill.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {skill.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="py-20 relative texture-overlay"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://private-us-east-1.manuscdn.com/sessionFile/8T0fMhon5aYvwZ47x2tiZT/sandbox/zJdOsZXaD7jUXIAIKKAkyT-img-4_1770306249000_na1fn_cmVhbC1lc3RhdGUtY29sbGFib3JhdGlvbg.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvOFQwZk1ob241YVl2d1o0N3gydGlaVC9zYW5kYm94L3pKZE9zWlhhRDdqVVhJQUlLS0FreVQtaW1nLTRfMTc3MDMwNjI0OTAwMF9uYTFmbl9jbVZoYkMxbGMzUmhkR1V0WTI5c2JHRmliM0poZEdsdmJnLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=bIoLy65xjOfj2FARu1iNONr3B8ejPEIcX9W6s7P4SXXx2wIdnuOg7bvU-J6jWdmYko9sCYBoaRcn2KLly~tTxb68oGRkAcW~0AfNg3WVt5ITQYEk2AptY~o-p~UXLpxyhKLyoDcixp3ol12dGsM5KNDS0A0ZQwBktCSXJVlIRxOFRllU~eBW6WHBMnxLLMsqs4UKMLWUyuN4OJAt6KKxmqAeoxtYnem9qJ0P~f0PntjzYzxvP184AljogO33yGEKfMdDKNuFU2AgwRokPviUehi~~fuEXGAt~yFrtY93twtP~2WLiVL7I3nLQA6Ae~eQkklnbhCFslO5JWT~IhS~2g__')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center text-white space-y-6">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-balance">
              Let's Build Something Together
            </h2>
            <p className="text-lg text-white/90 leading-relaxed">
              With a curious, innovative mindset and genuine enjoyment of
              building meaningful relationships, I'm excited for the
              opportunities ahead and the ability to connect with you while
              embarking on this next chapter of our careers together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                size="lg"
                className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg"
                asChild
              >
                <Link href="/projects">
                  View Projects
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
                asChild
              >
                <Link href="/contact">
                  Contact Me
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
