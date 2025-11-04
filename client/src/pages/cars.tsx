import { useState } from "react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, SlidersHorizontal, X, ArrowRight } from "lucide-react";
import type { Car } from "@shared/schema";

export default function Cars() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minYear, setMinYear] = useState("");
  const [maxYear, setMaxYear] = useState("");
  const [selectedCondition, setSelectedCondition] = useState<string>("all");
  const [sortBy, setSortBy] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);

  const { data: cars, isLoading } = useQuery<Car[]>({
    queryKey: ["/api/cars"],
  });

  const brands = ["BMW", "Mercedes-Benz", "Toyota", "Nissan", "Hyundai", "Audi"];
  const conditions = ["New", "Used", "Certified"];

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const filteredCars = cars?.filter((car) => {
    const matchesSearch =
      searchTerm === "" ||
      car.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.model.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesBrand =
      selectedBrands.length === 0 || selectedBrands.includes(car.brand);

    const matchesPrice =
      (minPrice === "" || car.price >= parseInt(minPrice)) &&
      (maxPrice === "" || car.price <= parseInt(maxPrice));

    const matchesYear =
      (minYear === "" || car.year >= parseInt(minYear)) &&
      (maxYear === "" || car.year <= parseInt(maxYear));

    const matchesCondition =
      selectedCondition === "all" || car.condition === selectedCondition;

    return matchesSearch && matchesBrand && matchesPrice && matchesYear && matchesCondition;
  });

  const sortedCars = filteredCars?.sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "year-new":
        return b.year - a.year;
      case "year-old":
        return a.year - b.year;
      default:
        return 0;
    }
  });

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedBrands([]);
    setMinPrice("");
    setMaxPrice("");
    setMinYear("");
    setMaxYear("");
    setSelectedCondition("all");
    setSortBy("newest");
  };

  const FilterSection = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-lg">Filters</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={clearFilters}
          data-testid="button-clear-filters"
        >
          Clear All
        </Button>
      </div>

      <div>
        <Label className="mb-3 block">Brand</Label>
        <div className="space-y-2">
          {brands.map((brand) => (
            <div key={brand} className="flex items-center space-x-2">
              <Checkbox
                id={`brand-${brand}`}
                checked={selectedBrands.includes(brand)}
                onCheckedChange={() => toggleBrand(brand)}
                data-testid={`checkbox-brand-${brand.toLowerCase()}`}
              />
              <label
                htmlFor={`brand-${brand}`}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
              >
                {brand}
              </label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <Label className="mb-3 block">Condition</Label>
        <Select value={selectedCondition} onValueChange={setSelectedCondition}>
          <SelectTrigger data-testid="select-condition">
            <SelectValue placeholder="All Conditions" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Conditions</SelectItem>
            {conditions.map((condition) => (
              <SelectItem key={condition} value={condition}>
                {condition}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label className="mb-3 block">Price Range</Label>
        <div className="grid grid-cols-2 gap-2">
          <Input
            type="number"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            data-testid="input-min-price"
          />
          <Input
            type="number"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            data-testid="input-max-price"
          />
        </div>
      </div>

      <div>
        <Label className="mb-3 block">Year Range</Label>
        <div className="grid grid-cols-2 gap-2">
          <Input
            type="number"
            placeholder="Min"
            value={minYear}
            onChange={(e) => setMinYear(e.target.value)}
            data-testid="input-min-year"
          />
          <Input
            type="number"
            placeholder="Max"
            value={maxYear}
            onChange={(e) => setMaxYear(e.target.value)}
            data-testid="input-max-year"
          />
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-muted/30 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4" data-testid="text-page-title">
            Browse Our Fleet
          </h1>
          <p className="text-lg text-muted-foreground font-body">
            Explore our extensive collection of premium vehicles
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 py-8">
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by brand or model..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
              data-testid="input-search"
            />
          </div>
          <div className="flex gap-2">
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px]" data-testid="select-sort">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Year: Newest</SelectItem>
                <SelectItem value="oldest">Year: Oldest</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden"
              data-testid="button-toggle-filters"
            >
              <SlidersHorizontal className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        </div>

        {showFilters && (
          <div className="md:hidden mb-8 p-6 border rounded-lg bg-card">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-lg">Filters</h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowFilters(false)}
                data-testid="button-close-filters"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <FilterSection />
          </div>
        )}

        <div className="flex gap-8">
          <aside className="hidden md:block w-64 flex-shrink-0">
            <Card>
              <CardContent className="p-6">
                <FilterSection />
              </CardContent>
            </Card>
          </aside>

          <div className="flex-1">
            <div className="mb-6">
              <p className="text-sm text-muted-foreground" data-testid="text-results-count">
                {sortedCars?.length || 0} vehicles found
              </p>
            </div>

            {isLoading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <Card key={i} className="overflow-hidden">
                    <div className="aspect-[4/3] bg-muted animate-pulse" />
                    <CardContent className="p-6">
                      <div className="h-4 bg-muted rounded animate-pulse mb-2" />
                      <div className="h-4 bg-muted rounded w-2/3 animate-pulse" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : sortedCars && sortedCars.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedCars.map((car) => (
                  <Link key={car.id} href={`/cars/${car.id}`} data-testid={`car-card-${car.id}`}>
                    <Card className="overflow-hidden hover-elevate active-elevate-2 transition-all cursor-pointer h-full">
                      <div className="relative aspect-[4/3] bg-muted overflow-hidden">
                        <img
                          src={car.image}
                          alt={`${car.brand} ${car.model}`}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2 left-2">
                          <Badge variant="secondary" className="bg-background/90 backdrop-blur-sm">
                            {car.brand}
                          </Badge>
                        </div>
                        {car.exportReady && (
                          <Badge className="absolute top-2 right-2 bg-primary">
                            Export Ready
                          </Badge>
                        )}
                      </div>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="text-xl font-semibold line-clamp-1">
                              {car.brand} {car.model}
                            </h3>
                            <p className="text-sm text-muted-foreground">{car.year}</p>
                          </div>
                          <Badge variant="secondary">{car.condition}</Badge>
                        </div>
                        {car.mileage && (
                          <p className="text-sm text-muted-foreground mb-2">
                            {car.mileage.toLocaleString()} km
                          </p>
                        )}
                        <div className="flex items-center justify-between mt-4">
                          <span className="text-2xl font-bold text-primary">
                            ${car.price.toLocaleString()}
                          </span>
                          <Button variant="ghost" size="sm">
                            Details
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <p className="text-lg text-muted-foreground mb-4">
                    No vehicles found matching your criteria
                  </p>
                  <Button variant="outline" onClick={clearFilters} data-testid="button-clear-filters-empty">
                    Clear Filters
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
