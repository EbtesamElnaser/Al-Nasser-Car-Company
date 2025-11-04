import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Globe, Shield, TrendingDown, HeadphonesIcon, CheckCircle2, ChevronRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Car } from "@shared/schema";
import heroImage from "@assets/generated_images/luxury_car_showroom_hero_117c5eaa.png";

export default function Home() {
  const { data: recentCars, isLoading } = useQuery<Car[]>({
    queryKey: ["/api/cars"],
  });

  const featuredBrands = [
    "BMW",
    "Mercedes-Benz",
    "Toyota",
    "Nissan",
    "Hyundai",
    "Audi"
  ];

  const stats = [
    { value: "20+", label: "Years in Business" },
    { value: "50+", label: "Countries Served" },
    { value: "10,000+", label: "Vehicles Exported" },
    { value: "15+", label: "Premium Brands" },
  ];

  const features = [
    {
      icon: Globe,
      title: "Global Shipping",
      description: "Worldwide export services with reliable logistics partners",
    },
    {
      icon: Shield,
      title: "Quality Assurance",
      description: "Thorough inspection and certification for every vehicle",
    },
    {
      icon: TrendingDown,
      title: "Competitive Pricing",
      description: "Best market rates with transparent pricing structure",
    },
    {
      icon: HeadphonesIcon,
      title: "Expert Support",
      description: "Dedicated team ready to assist throughout your journey",
    },
  ];

  return (
    <div className="min-h-screen">
      <section
        className="relative h-screen flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.6)), url(${heroImage})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
        <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6" data-testid="text-hero-title">
            Al-Nasser Car Sales & Export
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl text-white/90 mb-8 font-body" data-testid="text-hero-subtitle">
            Your Trusted Partner in Global Automotive Excellence
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/cars" data-testid="link-browse-fleet">
              <Button size="lg" className="text-base backdrop-blur-md bg-white/10 hover:bg-white/20 border border-white/20 text-white min-w-[180px]">
                Browse Our Fleet
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/contact" data-testid="link-contact-export">
              <Button size="lg" variant="outline" className="text-base backdrop-blur-md bg-transparent hover:bg-white/10 border-white/40 text-white min-w-[180px]">
                Contact Export Team
              </Button>
            </Link>
          </div>
          <div className="mt-12 flex justify-center">
            <div className="animate-bounce text-white/60">
              <ChevronRight className="h-6 w-6 rotate-90" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat, index) => (
              <div key={index} className="text-center" data-testid={`stat-${index}`}>
                <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base text-muted-foreground font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 lg:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-brands-title">
              Featured Brands
            </h2>
            <p className="text-lg text-muted-foreground font-body">
              Premium vehicles from world-renowned manufacturers
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {featuredBrands.map((brand) => (
              <Card key={brand} className="hover-elevate active-elevate-2 transition-all cursor-pointer" data-testid={`brand-card-${brand.toLowerCase()}`}>
                <CardContent className="flex items-center justify-center h-24 p-6">
                  <span className="text-lg font-semibold text-foreground">{brand}</span>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/cars" data-testid="link-explore-brands">
              <Button variant="outline" size="lg">
                Explore All Brands
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-why-choose-title">
              Why Choose Al-Nasser
            </h2>
            <p className="text-lg text-muted-foreground font-body max-w-2xl mx-auto">
              We provide comprehensive automotive export services backed by decades of experience
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="border" data-testid={`feature-card-${index}`}>
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground font-body">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 lg:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-recent-arrivals-title">
                Recent Arrivals
              </h2>
              <p className="text-lg text-muted-foreground font-body">
                Latest additions to our premium inventory
              </p>
            </div>
            <Link href="/cars" className="hidden md:block" data-testid="link-view-all-cars">
              <Button variant="outline">
                View All Cars
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="overflow-hidden">
                  <div className="aspect-[4/3] bg-muted animate-pulse" />
                  <CardContent className="p-6">
                    <div className="h-4 bg-muted rounded animate-pulse mb-2" />
                    <div className="h-4 bg-muted rounded w-2/3 animate-pulse" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentCars?.slice(0, 3).map((car) => (
                <Link key={car.id} href={`/cars/${car.id}`} data-testid={`car-card-${car.id}`}>
                  <Card className="overflow-hidden hover-elevate active-elevate-2 transition-all cursor-pointer">
                    <div className="relative aspect-[4/3] bg-muted overflow-hidden">
                      <img
                        src={car.image}
                        alt={`${car.brand} ${car.model}`}
                        className="w-full h-full object-cover"
                      />
                      {car.exportReady && (
                        <Badge className="absolute top-2 right-2 bg-primary">
                          Export Ready
                        </Badge>
                      )}
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-xl font-semibold">
                            {car.brand} {car.model}
                          </h3>
                          <p className="text-sm text-muted-foreground">{car.year}</p>
                        </div>
                        <Badge variant="secondary">{car.condition}</Badge>
                      </div>
                      <div className="flex items-center justify-between mt-4">
                        <span className="text-2xl font-bold text-primary">
                          ${car.price.toLocaleString()}
                        </span>
                        <Button variant="ghost" size="sm">
                          View Details
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}

          <div className="text-center mt-8 md:hidden">
            <Link href="/cars" data-testid="link-mobile-view-all">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                View All Cars
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section
        className="relative py-20 md:py-32 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(${heroImage})`,
        }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6" data-testid="text-cta-title">
              Ready to Export Your Next Vehicle?
            </h2>
            <p className="text-lg md:text-xl text-white/90 mb-8 font-body">
              Our expert team is ready to help you find the perfect vehicle and handle all export logistics with care and professionalism.
            </p>
            <div className="flex items-center gap-4 mb-8">
              {[
                "Professional Documentation",
                "Customs Clearance",
                "Secure Shipping",
                "Quality Guarantee"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-white/90">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  <span className="hidden md:inline text-sm">{item}</span>
                </div>
              ))}
            </div>
            <Link href="/contact" data-testid="link-cta-contact">
              <Button size="lg" className="backdrop-blur-md bg-primary text-primary-foreground hover:bg-primary/90 border border-primary-border">
                Get Started Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
