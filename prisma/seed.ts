import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.property.deleteMany();

  await prisma.property.createMany({
    data: [
      {
        title: "Beachfront Villa in Maracas Bay",
        description:
          "Wake up to the sound of the waves in this stunning beachfront villa. Just steps from Maracas Bay Beach, this fully-furnished property features a private terrace, open-plan kitchen, and breathtaking ocean views. Perfect for families or groups looking to experience the beauty of Trinidad's north coast.",
        location: "Maracas Bay, Trinidad",
        pricePerNight: 1200,
        bedrooms: 3,
        bathrooms: 2,
        maxGuests: 6,
        images: [
          "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800",
          "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800",
          "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800",
        ],
        amenities: ["WiFi", "Air Conditioning", "Beach Access", "Full Kitchen", "Parking", "Outdoor Shower"],
        airbnbUrl: "https://www.airbnb.com",
        featured: true,
      },
      {
        title: "Modern Apartment in Port of Spain",
        description:
          "Stylish and centrally located apartment in the heart of Port of Spain. This modern unit is perfect for business travelers or couples wanting easy access to the city's restaurants, shops, and nightlife. High-speed WiFi and a fully equipped kitchen make it ideal for longer stays.",
        location: "Port of Spain, Trinidad",
        pricePerNight: 750,
        bedrooms: 1,
        bathrooms: 1,
        maxGuests: 2,
        images: [
          "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800",
          "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
          "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800",
        ],
        amenities: ["WiFi", "Air Conditioning", "Smart TV", "Full Kitchen", "Washer", "City View"],
        airbnbUrl: "https://www.airbnb.com",
        featured: true,
      },
      {
        title: "Hillside Retreat in Maraval",
        description:
          "Escape to this peaceful hillside retreat nestled in the lush green hills of Maraval. Enjoy panoramic views of the Northern Range and cool mountain breezes. The property features a private pool, tropical gardens, and an outdoor dining area perfect for entertaining.",
        location: "Maraval, Trinidad",
        pricePerNight: 950,
        bedrooms: 2,
        bathrooms: 2,
        maxGuests: 4,
        images: [
          "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800",
          "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800",
          "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
        ],
        amenities: ["WiFi", "Private Pool", "Air Conditioning", "Mountain View", "Parking", "BBQ Grill", "Garden"],
        airbnbUrl: "https://www.airbnb.com",
        featured: false,
      },
    ],
  });

  console.log("Seed data created successfully.");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
