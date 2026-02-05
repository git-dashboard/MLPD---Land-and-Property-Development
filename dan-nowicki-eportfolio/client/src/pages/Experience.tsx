/* Design: Experience page with timeline and achievement cards
 * Professional history with warm organic aesthetic
 */

import { Card, CardContent } from "@/components/ui/card";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import { Badge } from "@/components/ui/badge";
import { Building2, CheckCircle2 } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      company: "Austin Home Connection, LLC",
      location: "Austin, TX",
      role: "Real Estate Broker & Owner",
      period: "Present",
      achievements: [
        "Engineered $16M multi-tract land acquisition near Tesla Gigafactory by consolidating three ownership groups into tax-efficient exchanges",
        "Coordinated title, investors, and intermediaries to close within nine months",
        "Built consistent pipeline through broker/investor/landowner relationships with disciplined follow-up and rapid lead qualification",
        "Conducted comprehensive feasibility screening including ownership research, access/utility constraints, floodplain/topography analysis, and jurisdiction review",
        "Collaborated with civil engineers and municipal planners to evaluate site plans, infrastructure requirements, and development constraints",
        "Marketed and sold 60 acres of old-growth timberland through strategic positioning and targeted outreach",
        "Facilitated agricultural land sales by resolving complex estate matters with legal counsel",
        "Prepared and controlled LOIs, purchase agreements, amendments, and exhibits with audit-ready documentation and version control",
      ],
    },
    {
      company: "Keller Williams Realty",
      location: "Austin, TX",
      role: "Real Estate Sales Consultant",
      period: "Previous",
      achievements: [
        "Advised buyers and sellers using comparative market analysis and data-driven insights",
        "Developed negotiation strategies that maximized client outcomes across multiple transactions",
        "Managed contract-to-close coordination ensuring smooth transaction processes",
        "Built strong referral network through exceptional client service and relationship management",
      ],
    },
    {
      company: "NXP Semiconductors",
      location: "Austin, TX",
      role: "Senior Equipment Maintenance Technician",
      period: "Previous",
      achievements: [
        "Achieved greater than 98% equipment uptime through disciplined preventive maintenance and corrective actions",
        "Coordinated vendor and subcontractor work with precision and accountability",
        "Maintained audit-ready documentation and site access protocols",
        "Developed detailed technical documentation that improved team efficiency",
        "Troubleshot complex mechanical, optical, and electronic photomask and wafer inspection equipment",
      ],
    },
  ];

  const skills = [
    "Deal Sourcing & Pipeline Management",
    "Market Research & Site Screening",
    "Financial Analysis & Underwriting",
    "Due Diligence Leadership",
    "Contract Execution",
    "Stakeholder Coordination",
    "Municipal Relations",
    "Title Review & Entitlements",
    "Infrastructure Assessment",
    "Excel Financial Modeling",
    "GIS & Mapping Tools",
    "Google Earth Pro",
    "AI Tools Integration",
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-display font-bold text-foreground">
              Professional Experience
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              A proven track record in land acquisition, development analysis,
              and complex transaction execution
            </p>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-20">
        <div className="container">
          <div className="max-w-5xl mx-auto space-y-12">
            {experiences.map((exp, index) => (
              <Card
                key={index}
                className="border-border shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <CardContent className="p-8">
                  <div className="flex items-start gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Building2 className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1 space-y-4">
                      <div>
                        <h3 className="text-2xl font-display font-bold text-foreground">
                          {exp.role}
                        </h3>
                        <p className="text-lg font-medium text-primary">
                          {exp.company}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {exp.location} | {exp.period}
                        </p>
                      </div>
                      <div className="space-y-3">
                        {exp.achievements.map((achievement, idx) => (
                          <div key={idx} className="flex gap-3">
                            <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                            <p className="text-muted-foreground leading-relaxed">
                              {achievement}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Skills & Tools Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-display font-bold text-foreground">
                Skills & Technical Tools
              </h2>
              <p className="text-lg text-muted-foreground">
                Comprehensive expertise across the development lifecycle
              </p>
            </div>
            <div className="flex flex-wrap gap-3 justify-center">
              {skills.map((skill, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="px-4 py-2 text-sm font-medium rounded-full bg-card hover:bg-primary/10 transition-colors"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Highlight Section */}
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
              Ready to Add Value to Your Team
            </h2>
            <p className="text-lg text-white/90 leading-relaxed">
              I bring immediate value through deal sourcing, financial
              underwriting, relationship building, and disciplined pipeline
              management. Comfortable with travel and fast-paced environments
              where initiative and follow-through matter.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
