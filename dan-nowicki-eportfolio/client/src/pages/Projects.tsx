/* Design: Projects page with portfolio showcase
 * Featured MLPD coursework and professional projects
 */

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import { Badge } from "@/components/ui/badge";
import {
  BarChart3,
  Building2,
  Calculator,
  FileText,
  Map,
  PieChart,
  TrendingUp,
} from "lucide-react";

export default function Projects() {
  const projects = [
    {
      icon: FileText,
      title: "Final Capstone Business Plan",
      category: "Strategic Planning",
      description:
        "Comprehensive business plan for a real estate development project, integrating market analysis, financial projections, risk assessment, and implementation strategy. Demonstrates end-to-end development planning capabilities.",
      skills: ["Business Planning", "Market Analysis", "Financial Modeling", "Risk Management"],
    },
    {
      icon: FileText,
      title: "Final Capstone PowerPoint Presentation",
      category: "Project Communication",
      description:
        "Executive-level presentation synthesizing development opportunity, financial feasibility, and strategic recommendations. Showcases ability to communicate complex concepts to stakeholders.",
      skills: ["Stakeholder Communication", "Data Visualization", "Strategic Presentation"],
    },
    {
      icon: Map,
      title: "Site Analysis & Land Plan",
      category: "Physical Planning",
      description:
        "Detailed site analysis including topography, utilities, access, environmental constraints, and optimal land use planning. Demonstrates understanding of physical development constraints and opportunities.",
      skills: ["Site Analysis", "Land Planning", "GIS Mapping", "Constraint Analysis"],
    },
    {
      icon: BarChart3,
      title: "Market Analysis",
      category: "Market Research",
      description:
        "Comprehensive market study analyzing supply, demand, competitive positioning, and absorption rates. Provides data-driven insights for development decision-making.",
      skills: ["Market Research", "Competitive Analysis", "Demand Forecasting", "Data Analysis"],
    },
    {
      icon: TrendingUp,
      title: "Competitive Price Graph Analysis",
      category: "Pricing Strategy",
      description:
        "Comparative pricing analysis across competitive developments, identifying optimal positioning and pricing strategies based on market dynamics and product differentiation.",
      skills: ["Pricing Strategy", "Competitive Intelligence", "Market Positioning"],
    },
    {
      icon: Calculator,
      title: "Discounted Cash Flow Model",
      category: "Financial Analysis",
      description:
        "Sophisticated DCF model projecting development cash flows, returns, and sensitivities. Demonstrates advanced financial modeling and investment analysis capabilities.",
      skills: ["DCF Modeling", "Financial Analysis", "Sensitivity Analysis", "Excel Modeling"],
    },
    {
      icon: PieChart,
      title: "Budget Analysis",
      category: "Cost Management",
      description:
        "Detailed development budget including hard costs, soft costs, financing, and contingencies. Demonstrates understanding of cost structures and budget management.",
      skills: ["Budget Planning", "Cost Estimation", "Financial Controls"],
    },
    {
      icon: Building2,
      title: "HOA Budget & Management",
      category: "Operations Planning",
      description:
        "Homeowners association budget development including operating expenses, reserves, and governance structures. Shows understanding of long-term community management.",
      skills: ["HOA Management", "Operating Budgets", "Community Planning"],
    },
    {
      icon: Map,
      title: "Land Book Project",
      category: "Due Diligence",
      description:
        "Comprehensive due diligence documentation including title research, ownership history, easements, restrictions, and development rights. Demonstrates thorough analytical approach.",
      skills: ["Due Diligence", "Title Research", "Legal Analysis", "Documentation"],
    },
    {
      icon: Building2,
      title: "Tarpon Pointe Marina Development",
      category: "Mixed-Use Development",
      description:
        "Mixed-use waterfront development concept including residential, commercial, and marina components. Demonstrates understanding of complex multi-phase projects.",
      skills: ["Mixed-Use Planning", "Phasing Strategy", "Multi-Component Development"],
    },
    {
      icon: FileText,
      title: "Your Home Connection Presentation",
      category: "Business Development",
      description:
        "Business development presentation for residential real estate services, showcasing marketing strategy and value proposition for homebuyers and sellers.",
      skills: ["Business Development", "Marketing Strategy", "Client Services"],
    },
    {
      icon: Building2,
      title: "ULI Urban Plan Competition",
      category: "Urban Planning",
      description:
        "Collaborative urban planning exercise through Urban Land Institute, developing comprehensive redevelopment plan with financial feasibility and community impact analysis.",
      skills: ["Urban Planning", "Team Collaboration", "Public-Private Partnerships", "Community Impact"],
    },
  ];

  const professionalHighlight = {
    title: "$16M Multi-Tract Land Assemblage",
    subtitle: "Tesla Gigafactory Area, Austin, TX",
    description:
      "Engineered complex land acquisition consolidating three ownership groups into tax-efficient 1031 exchanges. Coordinated multiple title companies, qualified intermediaries, investors, and municipal stakeholders. Navigated complex ownership structures, title issues, and timing constraints to close within nine months.",
    achievements: [
      "Consolidated 3 separate ownership groups",
      "Structured tax-efficient 1031 exchanges",
      "Coordinated multiple intermediaries",
      "Closed within 9-month timeline",
      "Resolved complex title issues",
      "Maintained stakeholder alignment",
    ],
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-display font-bold text-foreground">
              Featured Projects
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Portfolio of academic coursework and professional achievements
              demonstrating comprehensive development expertise
            </p>
          </div>
        </div>
      </section>

      {/* Professional Highlight */}
      <section className="py-20">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <Card className="border-primary/30 shadow-2xl bg-gradient-to-br from-primary/5 to-transparent">
              <CardHeader>
                <div className="space-y-2">
                  <Badge className="w-fit bg-primary text-primary-foreground">
                    Professional Achievement
                  </Badge>
                  <CardTitle className="text-3xl font-display font-bold text-foreground">
                    {professionalHighlight.title}
                  </CardTitle>
                  <p className="text-lg text-primary font-medium">
                    {professionalHighlight.subtitle}
                  </p>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {professionalHighlight.description}
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  {professionalHighlight.achievements.map((achievement, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-3 rounded-xl bg-card"
                    >
                      <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                      <p className="text-sm font-medium text-foreground">
                        {achievement}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* MLPD Projects Grid */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="max-w-6xl mx-auto space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-display font-bold text-foreground">
                MLPD Portfolio Projects
              </h2>
              <p className="text-lg text-muted-foreground">
                Comprehensive coursework demonstrating mastery of development
                disciplines
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, index) => (
                <Card
                  key={index}
                  className="border-border shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <CardContent className="p-6 space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                      <project.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="space-y-2">
                      <Badge variant="secondary" className="rounded-full text-xs">
                        {project.category}
                      </Badge>
                      <h3 className="text-xl font-display font-semibold text-foreground">
                        {project.title}
                      </h3>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.skills.map((skill, idx) => (
                        <Badge
                          key={idx}
                          variant="outline"
                          className="text-xs rounded-full"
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
      </section>

      {/* Additional Professional Work */}
      <section className="py-20">
        <div className="container">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-display font-bold text-foreground">
                Additional Professional Experience
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-border shadow-lg">
                <CardContent className="p-6 space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center">
                    <Map className="h-6 w-6 text-secondary" />
                  </div>
                  <h3 className="text-xl font-display font-semibold text-foreground">
                    60-Acre Timberland Sale
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Successfully marketed and sold 60 acres of old-growth
                    timberland through strategic positioning, targeted outreach
                    to timber investors, and comprehensive property marketing
                    highlighting conservation value and timber quality.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-border shadow-lg">
                <CardContent className="p-6 space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center">
                    <FileText className="h-6 w-6 text-secondary" />
                  </div>
                  <h3 className="text-xl font-display font-semibold text-foreground">
                    Agricultural Land Estate Resolution
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Facilitated complex agricultural land sales by resolving
                    estate matters, coordinating with legal counsel, navigating
                    probate processes, and managing multiple heir interests to
                    achieve successful closings.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
