import { type User, type InsertUser, type Car, type InsertCar, type Contact, type InsertContact } from "@shared/schema";
import { randomUUID } from "crypto";

// Image paths for seed data
const bmwImage = "/attached_assets/generated_images/BMW_sedan_professional_photo_f94d5610.png";
const mercedesImage = "/attached_assets/generated_images/Mercedes_luxury_car_photo_2ac03973.png";
const toyotaImage = "/attached_assets/generated_images/Toyota_SUV_professional_shot_0c266f1b.png";
const nissanImage = "/attached_assets/generated_images/Nissan_sports_car_photo_6c4a9a0b.png";
const hyundaiImage = "/attached_assets/generated_images/Hyundai_sedan_professional_image_b29cfcc2.png";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getAllUsers(): Promise<User[]>;

  // Car operations
  getCar(id: string): Promise<Car | undefined>;
  getAllCars(): Promise<Car[]>;
  createCar(car: InsertCar): Promise<Car>;
  updateCar(id: string, car: Partial<InsertCar>): Promise<Car | undefined>;
  deleteCar(id: string): Promise<boolean>;

  // Contact operations
  getContact(id: string): Promise<Contact | undefined>;
  getAllContacts(): Promise<Contact[]>;
  createContact(contact: InsertContact): Promise<Contact>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private cars: Map<string, Car>;
  private contacts: Map<string, Contact>;

  constructor() {
    this.users = new Map();
    this.cars = new Map();
    this.contacts = new Map();
    this.seedData();
  }

  private seedData() {
    // Seed admin user
    const adminId = randomUUID();
    const adminUser: User = {
      id: adminId,
      name: "Admin User",
      email: "admin@alnasser.com",
      password: "$2a$10$8ZqJ5m3K3q2Q8xKZqJ5m3O.KqJ5m3K3q2Q8xKZqJ5m3K3q2Q8xKZqJ", // Admin@123
      role: "admin",
      createdAt: new Date(),
    };
    this.users.set(adminId, adminUser);

    // Seed sample cars
    const sampleCars: Omit<Car, "id">[] = [
      {
        brand: "BMW",
        model: "5 Series",
        year: 2023,
        condition: "Certified",
        price: 45000,
        mileage: 12000,
        transmission: "Automatic",
        fuelType: "Gasoline",
        color: "Black",
        image: bmwImage,
        images: [bmwImage],
        description: "Luxury sedan with premium features and excellent performance. This BMW 5 Series represents the pinnacle of German engineering with its refined interior, powerful engine, and advanced technology package.",
        features: ["Leather Seats", "Navigation System", "Sunroof", "Bluetooth", "Backup Camera", "Heated Seats", "Cruise Control", "Premium Sound System"],
        exportReady: true,
        inStock: true,
        createdAt: new Date(),
      },
      {
        brand: "Mercedes-Benz",
        model: "C-Class",
        year: 2022,
        condition: "Certified",
        price: 42000,
        mileage: 15000,
        transmission: "Automatic",
        fuelType: "Gasoline",
        color: "Silver",
        image: mercedesImage,
        images: [mercedesImage],
        description: "Elegant Mercedes-Benz C-Class combining luxury and efficiency. Features cutting-edge safety systems, premium materials throughout the cabin, and the iconic Mercedes driving experience.",
        features: ["Premium Leather", "Advanced Safety", "LED Headlights", "Climate Control", "Keyless Entry", "Power Seats", "Navigation", "Parking Sensors"],
        exportReady: true,
        inStock: true,
        createdAt: new Date(),
      },
      {
        brand: "Toyota",
        model: "Land Cruiser",
        year: 2023,
        condition: "New",
        price: 65000,
        mileage: 500,
        transmission: "Automatic",
        fuelType: "Diesel",
        color: "White",
        image: toyotaImage,
        images: [toyotaImage],
        description: "The legendary Toyota Land Cruiser - renowned for reliability and off-road capability. Perfect for both urban driving and adventure, this full-size SUV offers unmatched durability and comfort.",
        features: ["4WD", "Third Row Seating", "Premium Sound", "Off-Road Package", "Leather Interior", "Sunroof", "Advanced Safety", "Tow Package"],
        exportReady: true,
        inStock: true,
        createdAt: new Date(),
      },
      {
        brand: "Nissan",
        model: "GT-R",
        year: 2022,
        condition: "Used",
        price: 85000,
        mileage: 8000,
        transmission: "Automatic",
        fuelType: "Gasoline",
        color: "Red",
        image: nissanImage,
        images: [nissanImage],
        description: "High-performance sports car with exceptional handling and power. The Nissan GT-R delivers supercar performance with daily drivability, featuring twin-turbo V6 engine and advanced AWD system.",
        features: ["Twin Turbo V6", "Carbon Fiber Accents", "Sport Seats", "Performance Brakes", "Launch Control", "Track Mode", "Premium Audio", "Navigation"],
        exportReady: true,
        inStock: true,
        createdAt: new Date(),
      },
      {
        brand: "Hyundai",
        model: "Sonata",
        year: 2023,
        condition: "New",
        price: 28000,
        mileage: 0,
        transmission: "Automatic",
        fuelType: "Hybrid",
        color: "Blue",
        image: hyundaiImage,
        images: [hyundaiImage],
        description: "Modern and efficient Hyundai Sonata Hybrid. Combines fuel efficiency with sophisticated styling and advanced technology. Perfect choice for the discerning buyer seeking value and quality.",
        features: ["Hybrid Engine", "Smart Cruise Control", "Wireless Charging", "Digital Display", "Lane Keep Assist", "Blind Spot Monitor", "Apple CarPlay", "Android Auto"],
        exportReady: true,
        inStock: true,
        createdAt: new Date(),
      },
      {
        brand: "BMW",
        model: "X5",
        year: 2021,
        condition: "Used",
        price: 52000,
        mileage: 25000,
        transmission: "Automatic",
        fuelType: "Gasoline",
        color: "Gray",
        image: bmwImage,
        images: [bmwImage],
        description: "Luxury SUV perfect for families. The BMW X5 offers spacious interior, powerful engine options, and the latest technology in a sophisticated package.",
        features: ["Panoramic Sunroof", "Third Row", "Premium Package", "Harman Kardon Sound", "Gesture Control", "Head-Up Display", "Adaptive Suspension", "360 Camera"],
        exportReady: true,
        inStock: true,
        createdAt: new Date(),
      },
    ];

    sampleCars.forEach((car) => {
      const id = randomUUID();
      this.cars.set(id, { ...car, id });
    });
  }

  // User operations
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.email === email
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = {
      ...insertUser,
      id,
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async getAllUsers(): Promise<User[]> {
    return Array.from(this.users.values());
  }

  // Car operations
  async getCar(id: string): Promise<Car | undefined> {
    return this.cars.get(id);
  }

  async getAllCars(): Promise<Car[]> {
    return Array.from(this.cars.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async createCar(insertCar: InsertCar): Promise<Car> {
    const id = randomUUID();
    const car: Car = {
      ...insertCar,
      id,
      createdAt: new Date(),
    };
    this.cars.set(id, car);
    return car;
  }

  async updateCar(id: string, updates: Partial<InsertCar>): Promise<Car | undefined> {
    const car = this.cars.get(id);
    if (!car) return undefined;

    const updatedCar: Car = {
      ...car,
      ...updates,
    };
    this.cars.set(id, updatedCar);
    return updatedCar;
  }

  async deleteCar(id: string): Promise<boolean> {
    return this.cars.delete(id);
  }

  // Contact operations
  async getContact(id: string): Promise<Contact | undefined> {
    return this.contacts.get(id);
  }

  async getAllContacts(): Promise<Contact[]> {
    return Array.from(this.contacts.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const id = randomUUID();
    const contact: Contact = {
      ...insertContact,
      id,
      createdAt: new Date(),
    };
    this.contacts.set(id, contact);
    return contact;
  }
}

export const storage = new MemStorage();
