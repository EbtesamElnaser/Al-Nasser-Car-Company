import { Card, CardContent } from "@/components/ui/card";
import { Shield, Globe, TrendingUp, Users, Award, Heart } from "lucide-react";
import heroImage from "@assets/generated_images/luxury_car_showroom_hero_117c5eaa.png";

export default function About() {
  const values = [
    {
      icon: Shield,
      title: "Trust",
      description: "Building lasting relationships through transparency and reliability",
    },
    {
      icon: Award,
      title: "Quality",
      description: "Premium vehicles that meet the highest international standards",
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Serving customers in over 50 countries worldwide",
    },
    {
      icon: Heart,
      title: "Customer First",
      description: "Your satisfaction is our top priority in every transaction",
    },
  ];

  const milestones = [
    {
      year: "2003",
      title: "Company Founded",
      description: "Al-Nasser Car Sales & Export begins operations with a vision to connect global automotive markets",
    },
    {
      year: "2008",
      title: "Expansion Milestone",
      description: "Reached 1,000 vehicles exported and expanded operations to the Middle East and Africa",
    },
    {
      year: "2015",
      title: "Digital Transformation",
      description: "Launched online platform for global clients to browse inventory in real-time",
    },
    {
      year: "2020",
      title: "Excellence Recognition",
      description: "Awarded for outstanding service in automotive export by international trade organizations",
    },
    {
      year: "2024",
      title: "Serving 50+ Countries",
      description: "Celebrating over 10,000 vehicles exported with an expanding global customer base",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <section
        className="relative py-24 md:py-32 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(${heroImage})`,
        }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6" data-testid="text-about-hero-title">
              Driving Global Trade Since 2003
            </h1>
            <p className="text-lg md:text-xl text-white/90 font-body">
              For over two decades, Al-Nasser Car Sales & Export has been at the forefront of international automotive trade,
              connecting premium vehicles with discerning customers worldwide.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6" data-testid="text-our-story-title">
                Our Story
              </h2>
              <div className="space-y-4 text-muted-foreground font-body">
                <p>
                  Founded in 2003, Al-Nasser Car Sales & Export emerged from a simple vision: to bridge the gap between
                  premium automotive manufacturers and global markets. What started as a small operation has grown into
                  one of the region's most trusted names in vehicle export.
                </p>
                <p>
                  Our success is built on three pillars: uncompromising quality, transparent business practices, and
                  exceptional customer service. We understand that purchasing a vehicle for export requires trust, and
                  we've earned that trust through thousands of successful transactions across six continents.
                </p>
                <p>
                  Today, we work with leading automotive brands and maintain partnerships with logistics providers worldwide,
                  ensuring that your vehicle reaches you safely, efficiently, and with all necessary documentation in order.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-4xl font-bold text-primary mb-2">20+</div>
                  <div className="text-sm text-muted-foreground">Years Experience</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-4xl font-bold text-primary mb-2">50+</div>
                  <div className="text-sm text-muted-foreground">Countries Served</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-4xl font-bold text-primary mb-2">10K+</div>
                  <div className="text-sm text-muted-foreground">Vehicles Exported</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-4xl font-bold text-primary mb-2">15+</div>
                  <div className="text-sm text-muted-foreground">Premium Brands</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 lg:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-values-title">
              Our Values
            </h2>
            <p className="text-lg text-muted-foreground font-body max-w-2xl mx-auto">
              These core principles guide everything we do at Al-Nasser
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="border" data-testid={`value-card-${index}`}>
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                  <p className="text-muted-foreground font-body">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 lg:py-24">
        <div className="max-w-5xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-milestones-title">
              Our Journey
            </h2>
            <p className="text-lg text-muted-foreground font-body">
              Key milestones in our story of growth and excellence
            </p>
          </div>
          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                className={`flex gap-6 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                data-testid={`milestone-${index}`}
              >
                <div className="flex-shrink-0 w-24 md:w-32">
                  <div className="text-3xl md:text-4xl font-bold text-primary">
                    {milestone.year}
                  </div>
                </div>
                <Card className="flex-1 hover-elevate transition-all">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-2">{milestone.title}</h3>
                    <p className="text-muted-foreground font-body">{milestone.description}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 lg:py-24 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-6 md:px-8 lg:px-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6" data-testid="text-mission-title">
            Our Mission
          </h2>
          <p className="text-lg md:text-xl font-body opacity-90">
            To be the world's most trusted automotive export partner by delivering exceptional vehicles,
            transparent service, and comprehensive support that exceeds our clients' expectations at every step
            of their journey.
          </p>
        </div>
      </section>
    </div>
  );
}
