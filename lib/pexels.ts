const PEXELS_API_KEY = process.env.PEXELS_API_KEY || '';

export async function fetchFurniturePhotos(query: string, perPage = 6) {
  if (!PEXELS_API_KEY) {
    console.warn("PEXELS_API_KEY is not set. Falling back to empty array.");
    return [];
  }

  try {
    const res = await fetch(
      `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=${perPage}&orientation=landscape`,
      { 
        headers: { Authorization: PEXELS_API_KEY },
        next: { revalidate: 86400 } // Cache for 24 hours
      }
    );
    
    if (!res.ok) {
      console.error("Failed to fetch from Pexels API:", await res.text());
      return [];
    }
    
    const data = await res.json();
    return data.photos as { 
      id: number;
      src: { large2x: string; large: string; medium: string }; 
      photographer: string;
      alt: string;
    }[];
  } catch (error) {
    console.error("Error fetching from Pexels API:", error);
    return [];
  }
}
