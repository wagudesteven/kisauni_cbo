import { HeroSlideshow } from "@/components/home/hero-slideshow";
import { StatsSection } from "@/components/home/stats-section";
import { UpcomingEvents } from "@/components/home/upcoming-events";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/ui/navbar";
import { ArrowRight, Heart, Shield, Users } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-8">
        <HeroSlideshow />
      </section>

      {/* Stats Section */}
      <StatsSection />

      {/* Quick Actions */}
      <section className="py-16 bg-community-light/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Get Started Today
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Take the first step towards joining our thriving community.
              Complete your registration and start benefiting from our services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Join Our Community</h3>
              <p className="text-muted-foreground mb-4">
                Become part of our growing family of over 2,500 members.
              </p>
              <Link to="/join">
                <Button
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  Learn More
                </Button>
              </Link>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-secondary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Welfare Support</h3>
              <p className="text-muted-foreground mb-4">
                Access financial assistance and community support when needed.
              </p>
              <Link to="/support">
                <Button
                  variant="outline"
                  className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground"
                >
                  Get Help
                </Button>
              </Link>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-accent to-accent-hover rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">
                Secure Registration
              </h3>
              <p className="text-muted-foreground mb-4">
                Complete your biodata form with our secure online portal.
              </p>
              <Link to="/biodata-portal">
                <Button className="bg-gradient-to-r from-accent to-accent-hover hover:opacity-90">
                  Register Now <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <UpcomingEvents />

      {/* CTA Section */}
      <section className="py-16 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Join Our Community?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Register today for just Ksh 200 and become part of our supportive
            community network.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/biodata-portal">
              <Button
                size="lg"
                className="bg-white text-primary hover:bg-white/90"
              >
                Complete Registration
              </Button>
            </Link>
            <Link to="/constitution">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-primary"
              >
                Read Our Constitution
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
