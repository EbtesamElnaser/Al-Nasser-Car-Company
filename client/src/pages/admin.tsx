import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { useLocation } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { Plus, Pencil, Trash2, Car as CarIcon, MessageSquare, TrendingUp } from "lucide-react";
import type { Car, Contact, InsertCar } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";

export default function Admin() {
  const { user, isAdmin } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingCar, setEditingCar] = useState<Car | null>(null);

  if (!user || !isAdmin) {
    setLocation("/");
    return null;
  }

  const { data: cars, isLoading: carsLoading } = useQuery<Car[]>({
    queryKey: ["/api/cars"],
  });

  const { data: contacts, isLoading: contactsLoading } = useQuery<Contact[]>({
    queryKey: ["/api/contacts"],
  });

  const [carForm, setCarForm] = useState<Partial<InsertCar>>({
    brand: "",
    model: "",
    year: new Date().getFullYear(),
    condition: "Used",
    price: 0,
    mileage: 0,
    transmission: "Automatic",
    fuelType: "Gasoline",
    color: "",
    image: "",
    description: "",
    exportReady: true,
    inStock: true,
  });

  const addCarMutation = useMutation({
    mutationFn: async (data: InsertCar) => {
      return await apiRequest("POST", "/api/cars", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cars"] });
      setIsAddDialogOpen(false);
      resetForm();
      toast({
        title: "Car added successfully!",
        description: "The car has been added to the inventory.",
      });
    },
    onError: () => {
      toast({
        variant: "destructive",
        title: "Failed to add car",
        description: "Please try again later.",
      });
    },
  });

  const updateCarMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertCar> }) => {
      return await apiRequest("PUT", `/api/cars/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cars"] });
      setEditingCar(null);
      resetForm();
      toast({
        title: "Car updated successfully!",
        description: "The car details have been updated.",
      });
    },
    onError: () => {
      toast({
        variant: "destructive",
        title: "Failed to update car",
        description: "Please try again later.",
      });
    },
  });

  const deleteCarMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("DELETE", `/api/cars/${id}`, undefined);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cars"] });
      toast({
        title: "Car deleted successfully!",
        description: "The car has been removed from the inventory.",
      });
    },
    onError: () => {
      toast({
        variant: "destructive",
        title: "Failed to delete car",
        description: "Please try again later.",
      });
    },
  });

  const resetForm = () => {
    setCarForm({
      brand: "",
      model: "",
      year: new Date().getFullYear(),
      condition: "Used",
      price: 0,
      mileage: 0,
      transmission: "Automatic",
      fuelType: "Gasoline",
      color: "",
      image: "",
      description: "",
      exportReady: true,
      inStock: true,
    });
  };

  const handleEditCar = (car: Car) => {
    setEditingCar(car);
    setCarForm(car);
  };

  const handleSubmitCar = () => {
    if (editingCar) {
      updateCarMutation.mutate({ id: editingCar.id, data: carForm as InsertCar });
    } else {
      addCarMutation.mutate(carForm as InsertCar);
    }
  };

  const stats = [
    { icon: CarIcon, label: "Total Cars", value: cars?.length || 0, color: "text-blue-600" },
    { icon: MessageSquare, label: "Inquiries", value: contacts?.length || 0, color: "text-green-600" },
    { icon: TrendingUp, label: "Export Ready", value: cars?.filter(c => c.exportReady).length || 0, color: "text-purple-600" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-muted/30 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4" data-testid="text-admin-title">
            Admin Dashboard
          </h1>
          <p className="text-lg text-muted-foreground font-body">
            Manage your inventory and customer inquiries
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 py-8">
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-lg bg-muted flex items-center justify-center ${stat.color}`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold" data-testid={`stat-${stat.label.toLowerCase().replace(' ', '-')}`}>
                      {stat.value}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mb-8">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Manage Cars</CardTitle>
            <Dialog open={isAddDialogOpen || editingCar !== null} onOpenChange={(open) => {
              if (!open) {
                setIsAddDialogOpen(false);
                setEditingCar(null);
                resetForm();
              }
            }}>
              <DialogTrigger asChild>
                <Button onClick={() => setIsAddDialogOpen(true)} data-testid="button-add-car">
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Car
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>{editingCar ? "Edit Car" : "Add New Car"}</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="brand">Brand *</Label>
                      <Input
                        id="brand"
                        value={carForm.brand}
                        onChange={(e) => setCarForm({ ...carForm, brand: e.target.value })}
                        data-testid="input-brand"
                      />
                    </div>
                    <div>
                      <Label htmlFor="model">Model *</Label>
                      <Input
                        id="model"
                        value={carForm.model}
                        onChange={(e) => setCarForm({ ...carForm, model: e.target.value })}
                        data-testid="input-model"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="year">Year *</Label>
                      <Input
                        id="year"
                        type="number"
                        value={carForm.year}
                        onChange={(e) => setCarForm({ ...carForm, year: parseInt(e.target.value) })}
                        data-testid="input-year"
                      />
                    </div>
                    <div>
                      <Label htmlFor="price">Price (USD) *</Label>
                      <Input
                        id="price"
                        type="number"
                        value={carForm.price}
                        onChange={(e) => setCarForm({ ...carForm, price: parseInt(e.target.value) })}
                        data-testid="input-price"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="condition">Condition *</Label>
                      <Input
                        id="condition"
                        value={carForm.condition}
                        onChange={(e) => setCarForm({ ...carForm, condition: e.target.value })}
                        data-testid="input-condition"
                      />
                    </div>
                    <div>
                      <Label htmlFor="mileage">Mileage (km)</Label>
                      <Input
                        id="mileage"
                        type="number"
                        value={carForm.mileage || ""}
                        onChange={(e) => setCarForm({ ...carForm, mileage: parseInt(e.target.value) || 0 })}
                        data-testid="input-mileage"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="transmission">Transmission</Label>
                      <Input
                        id="transmission"
                        value={carForm.transmission || ""}
                        onChange={(e) => setCarForm({ ...carForm, transmission: e.target.value })}
                        data-testid="input-transmission"
                      />
                    </div>
                    <div>
                      <Label htmlFor="color">Color</Label>
                      <Input
                        id="color"
                        value={carForm.color || ""}
                        onChange={(e) => setCarForm({ ...carForm, color: e.target.value })}
                        data-testid="input-color"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="image">Image URL *</Label>
                    <Input
                      id="image"
                      value={carForm.image}
                      onChange={(e) => setCarForm({ ...carForm, image: e.target.value })}
                      placeholder="https://example.com/car-image.jpg"
                      data-testid="input-image"
                    />
                  </div>
                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={carForm.description || ""}
                      onChange={(e) => setCarForm({ ...carForm, description: e.target.value })}
                      className="min-h-[100px]"
                      data-testid="textarea-description"
                    />
                  </div>
                  <Button
                    onClick={handleSubmitCar}
                    disabled={addCarMutation.isPending || updateCarMutation.isPending}
                    data-testid="button-submit-car"
                  >
                    {editingCar ? "Update Car" : "Add Car"}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </CardHeader>
          <CardContent>
            {carsLoading ? (
              <div className="text-center py-8 text-muted-foreground">Loading cars...</div>
            ) : cars && cars.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Vehicle</TableHead>
                    <TableHead>Year</TableHead>
                    <TableHead>Condition</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {cars.map((car) => (
                    <TableRow key={car.id} data-testid={`car-row-${car.id}`}>
                      <TableCell className="font-medium">
                        {car.brand} {car.model}
                      </TableCell>
                      <TableCell>{car.year}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">{car.condition}</Badge>
                      </TableCell>
                      <TableCell>${car.price.toLocaleString()}</TableCell>
                      <TableCell>
                        {car.exportReady && (
                          <Badge className="mr-1">Export Ready</Badge>
                        )}
                        {car.inStock && <Badge variant="outline">In Stock</Badge>}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleEditCar(car)}
                            data-testid={`button-edit-${car.id}`}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => deleteCarMutation.mutate(car.id)}
                            data-testid={`button-delete-${car.id}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                No cars in inventory. Add your first car!
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Contact Inquiries</CardTitle>
          </CardHeader>
          <CardContent>
            {contactsLoading ? (
              <div className="text-center py-8 text-muted-foreground">Loading inquiries...</div>
            ) : contacts && contacts.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead>Message</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {contacts.map((contact) => (
                    <TableRow key={contact.id} data-testid={`contact-row-${contact.id}`}>
                      <TableCell className="font-medium">{contact.name}</TableCell>
                      <TableCell>{contact.email}</TableCell>
                      <TableCell>{contact.subject}</TableCell>
                      <TableCell className="max-w-xs truncate">{contact.message}</TableCell>
                      <TableCell>
                        {new Date(contact.createdAt).toLocaleDateString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                No contact inquiries yet.
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
