/* Design: Warm organic footer with earth tones and soft shadows
 * Contact information, social links, and professional credentials
 */

import { Button } from "@/components/ui/button";
import { Linkedin, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-24">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* About Column */}
          <div className="space-y-4">
            <h3 className="text-2xl font-display font-bold text-foreground">
              Dan Nowicki
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Land & Property Development Professional with a Master of Land and
              Property Development from Texas A&M University. Licensed Texas
              Real Estate Broker specializing in land acquisition, development
              analysis, and deal execution.
            </p>
          </div>

          {/* Contact Column */}
          <div className="space-y-4">
            <h4 className="text-lg font-display font-semibold text-foreground">
              Contact Information
            </h4>
            <div className="space-y-3">
              <a
                href="tel:+15126331780"
                className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Phone className="h-4 w-4" />
                (512) 633-1780
              </a>
              <a
                href="mailto:dannowicki5@gmail.com"
                className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="h-4 w-4" />
                dannowicki5@gmail.com
              </a>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                Austin, TX (Open to Relocation)
              </div>
            </div>
          </div>

          {/* Professional Links Column */}
          <div className="space-y-4">
            <h4 className="text-lg font-display font-semibold text-foreground">
              Professional Links
            </h4>
            <div className="space-y-3">
              <Button
                variant="outline"
                size="sm"
                className="gap-2 rounded-full"
                asChild
              >
                <a
                  href="https://www.linkedin.com/in/dannowicki"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="h-4 w-4" />
                  Connect on LinkedIn
                </a>
              </Button>
              <div className="text-sm text-muted-foreground space-y-1">
                <p className="font-medium text-foreground">Licenses & Certifications</p>
                <p>Texas Real Estate Broker License (Active)</p>
                <p>REALTOR® | ABR | CNE | GRI</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Dan Nowicki. All rights reserved.
            </p>
            <p className="text-sm text-muted-foreground">
              Master of Land & Property Development | Texas A&M University
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
