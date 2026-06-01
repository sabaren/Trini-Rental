"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

interface PropertyFormData {
  title: string;
  description: string;
  location: string;
  pricePerNight: number;
  bedrooms: number;
  bathrooms: number;
  maxGuests: number;
  images: string[];
  amenities: string[];
  airbnbUrl: string;
  featured: boolean;
}

interface Props {
  initialData?: Partial<PropertyFormData>;
  propertyId?: string;
}

const AMENITY_OPTIONS = [
  "WiFi", "Air Conditioning", "Pool", "Beach Access", "Parking",
  "Full Kitchen", "Washer", "Smart TV", "BBQ Grill", "Garden",
  "Mountain View", "Ocean View", "City View", "Outdoor Shower", "Pet Friendly",
];

export default function PropertyForm({ initialData, propertyId }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [title, setTitle] = useState(initialData?.title ?? "");
  const [description, setDescription] = useState(initialData?.description ?? "");
  const [location, setLocation] = useState(initialData?.location ?? "");
  const [pricePerNight, setPricePerNight] = useState(initialData?.pricePerNight?.toString() ?? "");
  const [bedrooms, setBedrooms] = useState(initialData?.bedrooms?.toString() ?? "");
  const [bathrooms, setBathrooms] = useState(initialData?.bathrooms?.toString() ?? "");
  const [maxGuests, setMaxGuests] = useState(initialData?.maxGuests?.toString() ?? "");
  const [imagesRaw, setImagesRaw] = useState(initialData?.images?.join("\n") ?? "");
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>(initialData?.amenities ?? []);
  const [airbnbUrl, setAirbnbUrl] = useState(initialData?.airbnbUrl ?? "");
  const [featured, setFeatured] = useState(initialData?.featured ?? false);

  function toggleAmenity(amenity: string) {
    setSelectedAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity]
    );
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const images = imagesRaw.split("\n").map((s) => s.trim()).filter(Boolean);
    const body = {
      title, description, location,
      pricePerNight: parseInt(pricePerNight),
      bedrooms: parseInt(bedrooms),
      bathrooms: parseInt(bathrooms),
      maxGuests: parseInt(maxGuests),
      images, amenities: selectedAmenities, airbnbUrl, featured,
    };

    const url = propertyId ? `/api/properties/${propertyId}` : "/api/properties";
    const method = propertyId ? "PUT" : "POST";
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    setLoading(false);
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "Something went wrong.");
      return;
    }
    router.push("/admin");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
        <input required value={title} onChange={(e) => setTitle(e.target.value)}
          className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
          placeholder="Beachfront Villa in Maracas Bay" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
        <textarea required rows={5} value={description} onChange={(e) => setDescription(e.target.value)}
          className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400 resize-none"
          placeholder="Describe the property..." />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Location *</label>
        <input required value={location} onChange={(e) => setLocation(e.target.value)}
          className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
          placeholder="Maracas Bay, Trinidad" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Price/night (TTD) *", value: pricePerNight, set: setPricePerNight, placeholder: "1200" },
          { label: "Bedrooms *", value: bedrooms, set: setBedrooms, placeholder: "3" },
          { label: "Bathrooms *", value: bathrooms, set: setBathrooms, placeholder: "2" },
          { label: "Max guests *", value: maxGuests, set: setMaxGuests, placeholder: "6" },
        ].map(({ label, value, set, placeholder }) => (
          <div key={label}>
            <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
            <input required type="number" min={0} value={value} onChange={(e) => set(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
              placeholder={placeholder} />
          </div>
        ))}
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Image URLs <span className="text-gray-400 font-normal">(one per line)</span>
        </label>
        <textarea rows={4} value={imagesRaw} onChange={(e) => setImagesRaw(e.target.value)}
          className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400 resize-none font-mono text-sm"
          placeholder="https://images.unsplash.com/..." />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Airbnb Listing URL *</label>
        <input required type="url" value={airbnbUrl} onChange={(e) => setAirbnbUrl(e.target.value)}
          className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
          placeholder="https://www.airbnb.com/rooms/..." />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">Amenities</label>
        <div className="flex flex-wrap gap-2">
          {AMENITY_OPTIONS.map((amenity) => (
            <button key={amenity} type="button" onClick={() => toggleAmenity(amenity)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                selectedAmenities.includes(amenity)
                  ? "bg-orange-500 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}>
              {amenity}
            </button>
          ))}
        </div>
      </div>
      <label className="flex items-center gap-3 cursor-pointer">
        <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)}
          className="w-4 h-4 accent-orange-500" />
        <span className="text-sm font-medium text-gray-700">Feature on home page</span>
      </label>
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <div className="flex gap-3">
        <button type="submit" disabled={loading}
          className="bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-semibold px-6 py-3 rounded-xl transition-colors">
          {loading ? "Saving…" : propertyId ? "Save Changes" : "Create Property"}
        </button>
        <button type="button" onClick={() => router.back()}
          className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium px-6 py-3 rounded-xl transition-colors">
          Cancel
        </button>
      </div>
    </form>
  );
}
