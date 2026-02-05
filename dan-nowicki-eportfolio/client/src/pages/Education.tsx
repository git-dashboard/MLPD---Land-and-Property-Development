/* Design: Education page with academic credentials and coursework
 * Warm organic aesthetic highlighting Texas A&M MLPD program
 */

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import { BookOpen, GraduationCap } from "lucide-react";

export default function Education() {
  const degrees = [
    {
      degree: "Master of Land & Property Development (MLPD)",
      institution: "Texas A&M University",
      location: "College Station, TX",
      year: "December 2025",
      description:
        "Professional degree integrating business analysis, land acquisition, financial modeling, physical design, development strategy, and sustainable building practices. Comprehensive curriculum covering all aspects of real estate development from site selection through project delivery.",
      highlights: [
        "Business Analysis & Financial Modeling",
        "Land Acquisition & Due Diligence",
        "Physical Design & Site Planning",
        "Development Strategy & Feasibility",
        "Sustainable Building Practices",
        "Municipal Relations & Entitlements",
        "Infrastructure Planning",
        "Market Analysis & Research",
      ],
    },
    {
      degree: "Bachelor of Science in Management",
      institution: "Park University",
      location: "",
      year: "Completed",
      description:
        "Foundation in business management, organizational behavior, and strategic planning that supports real estate development decision-making.",
      highlights: [],
    },
    {
      degree: "Electronics Technology Certificate",
      institution: "DeVry University",
      location: "",
      year: "Completed",
      description:
        "Technical foundation in complex systems troubleshooting and analytical problem-solving that translates to development challenges.",
      highlights: [],
    },
  ];

  const certifications = [
    {
      title: "Texas Real Estate Broker License",
      status: "Active",
      description: "Licensed to practice real estate brokerage in Texas",
    },
    {
      title: "REALTOR®",
      status: "Active",
      description: "Member of the National Association of REALTORS®",
    },
    {
      title: "ABR - Accredited Buyer's Representative",
      status: "Active",
      description: "Specialized training in buyer representation",
    },
    {
      title: "CNE - Certified Negotiation Expert",
      status: "Active",
      description: "Advanced negotiation strategies and techniques",
    },
    {
      title: "GRI - Graduate, REALTOR® Institute",
      status: "Active",
      description: "Comprehensive real estate education program",
    },
  ];

  const mlpdCourses = [
    "Real Estate Development Fundamentals",
    "Land Acquisition & Due Diligence",
    "Financial Analysis & Feasibility Studies",
    "Site Planning & Physical Design",
    "Infrastructure & Utilities Planning",
    "Entitlements & Municipal Relations",
    "Construction Management",
    "Sustainable Development Practices",
    "Market Analysis & Research Methods",
    "Development Finance & Capital Markets",
    "Legal Aspects of Development",
    "Project Management & Delivery",
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section
        className="py-20 relative texture-overlay"
        style={{
          backgroundImage: `linear-gradient(rgba(80, 0, 0, 0.7), rgba(80, 0, 0, 0.7)), url('https://private-us-east-1.manuscdn.com/sessionFile/8T0fMhon5aYvwZ47x2tiZT/sandbox/zJdOsZXaD7jUXIAIKKAkyT-img-3_1770306253000_na1fn_dGV4YXMtYW0tYWNhZGVtaWM.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvOFQwZk1ob241YVl2d1o0N3gydGlaVC9zYW5kYm94L3pKZE9zWlhhRDdqVVhJQUlLS0FreVQtaW1nLTNfMTc3MDMwNjI1MzAwMF9uYTFmbl9kR1Y0WVhNdFlXMHRZV05oWkdWdGFXTS5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=od46bG07mbRV9Ve1bZ1yKF4cZ-iIg-uBXxZPKEH2dawv2as~eyv3GZxiZ63rU~t8JayrOChjwiWvwfP1UmwJsKQTJFllJuVA7RFZIvCoQ98jh-3q79MhdNkqmjIIKUjt6ccm~uAReoglA2Uomlp8ekGmM3-GeJi7Jynu9Qbe~3Ho7oBLCwxLqqNYea1ZES2fuwsXx44bScgeZ2Jd9ZRDChDD7YWuvtCcs99DoouHki8bH9i2K0dQsuNpYJOYYHBgI4oxUCgEuLEjkopj2vjWkZoXo~7ar64~lg7WRUGchp7JxGrsM1~GCQAr-1-okD-qYMVgF26HmfexbZ-HhlKPJQ__')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white space-y-6">
            <h1 className="text-5xl md:text-6xl font-display font-bold">
              Education & Credentials
            </h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Advanced education in land and property development combined with
              professional certifications and technical expertise
            </p>
          </div>
        </div>
      </section>

      {/* Degrees Section */}
      <section className="py-20">
        <div className="container">
          <div className="max-w-5xl mx-auto space-y-12">
            {degrees.map((edu, index) => (
              <Card
                key={index}
                className="border-border shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <CardContent className="p-8">
                  <div className="flex items-start gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <GraduationCap className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1 space-y-4">
                      <div>
                        <h3 className="text-2xl font-display font-bold text-foreground">
                          {edu.degree}
                        </h3>
                        <p className="text-lg font-medium text-primary">
                          {edu.institution}
                        </p>
                        {edu.location && (
                          <p className="text-sm text-muted-foreground">
                            {edu.location} | {edu.year}
                          </p>
                        )}
                        {!edu.location && (
                          <p className="text-sm text-muted-foreground">
                            {edu.year}
                          </p>
                        )}
                      </div>
                      <p className="text-muted-foreground leading-relaxed">
                        {edu.description}
                      </p>
                      {edu.highlights.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {edu.highlights.map((highlight, idx) => (
                            <Badge
                              key={idx}
                              variant="secondary"
                              className="rounded-full"
                            >
                              {highlight}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* MLPD Coursework Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-display font-bold text-foreground">
                MLPD Program Coursework
              </h2>
              <p className="text-lg text-muted-foreground">
                Comprehensive curriculum covering all aspects of real estate
                development
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mlpdCourses.map((course, index) => (
                <Card
                  key={index}
                  className="border-border hover:border-primary/50 transition-colors"
                >
                  <CardContent className="p-4 flex items-center gap-3">
                    <BookOpen className="h-5 w-5 text-primary flex-shrink-0" />
                    <p className="text-sm font-medium text-foreground">
                      {course}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-20">
        <div className="container">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-display font-bold text-foreground">
                Professional Licenses & Certifications
              </h2>
              <p className="text-lg text-muted-foreground">
                Active credentials demonstrating ongoing professional commitment
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {certifications.map((cert, index) => (
                <Card
                  key={index}
                  className="border-border shadow-md hover:shadow-lg transition-shadow"
                >
                  <CardContent className="p-6 space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-display font-semibold text-foreground">
                        {cert.title}
                      </h3>
                      <Badge
                        variant="secondary"
                        className="bg-primary/10 text-primary rounded-full"
                      >
                        {cert.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {cert.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <Card className="border-primary/20 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-12 text-center space-y-6">
                <h2 className="text-3xl font-display font-bold text-foreground">
                  Commitment to Excellence
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Pursuing my MLPD degree at 63 demonstrates my commitment to
                  continuous learning and staying at the forefront of industry
                  best practices. This advanced education, combined with decades
                  of practical experience, positions me to deliver exceptional
                  value in land acquisition and development roles.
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
