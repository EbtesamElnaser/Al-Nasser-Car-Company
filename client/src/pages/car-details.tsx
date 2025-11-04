import { useParams, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  Calendar,
  Gauge,
  Fuel,
  Cog,
  Palette,
  CheckCircle2,
  Share2,
  MessageCircle,
} from "lucide-react";
import type { Car } from "@shared/schema";

export default function CarDetails() {
  const { id } = useParams<{ id: string }>();
  
  const { data: car, isLoading } = useQuery<Car>({
    queryKey: [`/api/cars/${id}`],
  });

  const { data: allCars } = useQuery<Car[]>({
    queryKey: ["/api/cars"],
  });

  const relatedCars = allCars
    ?.filter((c) => c.brand === car?.brand && c.id !== car?.id)
    .slice(0, 4);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 py-8">
          <div className="animate-pulse">
            <div className="h-8 w-32 bg-muted rounded mb-8" />
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="aspect-[4/3] bg-muted rounded-lg mb-4" />
                <div className="h-32 bg-muted rounded-lg" />
              </div>
              <div className="h-96 bg-muted rounded-lg" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card>
          <CardContent className="p-12 text-center">
            <h2 className="text-2xl font-bold mb-4">Vehicle Not Found</h2>
            <p className="text-muted-foreground mb-6">
              The vehicle you're looking for doesn't exist or has been removed.
            </p>
            <Link href="/cars">
              <Button>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Cars
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const specs = [
    { icon: Calendar, label: "Year", value: car.year },
    { icon: Gauge, label: "Mileage", value: car.mileage ? `${car.mileage.toLocaleString()} km` : "N/A" },
    { icon: Cog, label: "Transmission", value: car.transmission || "N/A" },
    { icon: Fuel, label: "Fuel Type", value: car.fuelType || "N/A" },
    { icon: Palette, label: "Color", value: car.color || "N/A" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 py-8">
        <Link href="/cars" data-testid="link-back-to-cars">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Cars
          </Button>
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="relative aspect-[4/3] bg-muted rounded-lg overflow-hidden mb-6">
              <img
                src={car.image}
                alt={`${car.brand} ${car.model}`}
                className="w-full h-full object-cover"
                data-testid="img-car-main"
              />
              <div className="absolute top-4 left-4 flex gap-2">
                <Badge className="bg-background/90 backdrop-blur-sm text-foreground">
                  {car.brand}
                </Badge>
                {car.exportReady && (
                  <Badge className="bg-primary" data-testid="badge-export-ready">
                    Export Ready
                  </Badge>
                )}
                {car.inStock && (
                  <Badge className="bg-green-600" data-testid="badge-in-stock">
                    In Stock
                  </Badge>
                )}
              </div>
            </div>

            <Card className="mb-6">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-4">Description</h2>
                <p className="text-muted-foreground font-body leading-relaxed">
                  {car.description ||
                    `This ${car.year} ${car.brand} ${car.model} is in ${car.condition.toLowerCase()} condition and ready for export. 
                    With its premium features and reliable performance, this vehicle represents excellent value in the global automotive market. 
                    Our team ensures comprehensive inspection and certification for all vehicles in our inventory.`}
                </p>
              </CardContent>
            </Card>

            {car.features && car.features.length > 0 && (
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4">Features</h2>
                  <div className="grid md:grid-cols-2 gap-3">
                    {car.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                        <span className="text-sm font-body">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          <div>
            <Card className="sticky top-20">
              <CardContent className="p-6">
                <div className="mb-6">
                  <h1 className="text-3xl font-bold mb-2" data-testid="text-car-title">
                    {car.brand} {car.model}
                  </h1>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">{car.condition}</Badge>
                    <span className="text-sm text-muted-foreground">{car.year}</span>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="text-4xl font-bold text-primary" data-testid="text-car-price">
                    ${car.price.toLocaleString()}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">Export price</p>
                </div>

                <Separator className="my-6" />

                <div className="space-y-4 mb-6">
                  <h3 className="font-semibold text-lg">Specifications</h3>
                  {specs.map((spec, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                        <spec.icon className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-muted-foreground">{spec.label}</p>
                        <p className="font-medium">{spec.value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <Separator className="my-6" />

                <div className="space-y-3">
                  <Link href="/contact" data-testid="link-inquire">
                    <Button className="w-full" size="lg">
                      <MessageCircle className="mr-2 h-5 w-5" />
                      Inquire Now
                    </Button>
                  </Link>
                  <Button variant="outline" className="w-full" size="lg" data-testid="button-share">
                    <Share2 className="mr-2 h-5 w-5" />
                    Share Vehicle
                  </Button>
                </div>

                <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm text-muted-foreground font-body">
                    All vehicles are thoroughly inspected and come with export documentation.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {relatedCars && relatedCars.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl md:text-3xl font-bold mb-6" data-testid="text-related-title">
              Similar Vehicles
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedCars.map((relatedCar) => (
                <Link key={relatedCar.id} href={`/cars/${relatedCar.id}`} data-testid={`related-car-${relatedCar.id}`}>
                  <Card className="overflow-hidden hover-elevate active-elevate-2 transition-all cursor-pointer">
                    <div className="relative aspect-[4/3] bg-muted overflow-hidden">
                      <img
                        src={relatedCar.image}
                        alt={`${relatedCar.brand} ${relatedCar.model}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold line-clamp-1">
                        {relatedCar.brand} {relatedCar.model}
                      </h3>
                      <p className="text-sm text-muted-foreground">{relatedCar.year}</p>
                      <p className="text-lg font-bold text-primary mt-2">
                        ${relatedCar.price.toLocaleString()}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
