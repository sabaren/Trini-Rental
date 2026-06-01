import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function GET() {
  const properties = await prisma.property.findMany({
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
  });
  return NextResponse.json(properties);
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const required = ["title", "description", "location", "pricePerNight", "bedrooms", "bathrooms", "maxGuests", "airbnbUrl"];
  for (const field of required) {
    if (body[field] === undefined || body[field] === "") {
      return NextResponse.json({ error: `${field} is required` }, { status: 400 });
    }
  }

  const property = await prisma.property.create({
    data: {
      title: body.title,
      description: body.description,
      location: body.location,
      pricePerNight: body.pricePerNight,
      bedrooms: body.bedrooms,
      bathrooms: body.bathrooms,
      maxGuests: body.maxGuests,
      images: body.images ?? [],
      amenities: body.amenities ?? [],
      airbnbUrl: body.airbnbUrl,
      featured: body.featured ?? false,
    },
  });

  return NextResponse.json(property, { status: 201 });
}
