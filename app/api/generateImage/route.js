export async function POST(req) {
  try {
    const { title } = await req.json();

    // ✅ Unsplash provides random high-quality images by search keywords
    const query = encodeURIComponent(`${title} podcast cover`);
    const unsplashUrl = `https://source.unsplash.com/1024x1024/?${query}`;

    console.log("Fetching Unsplash image:", unsplashUrl);

    // When we fetch Unsplash, it redirects to a real image
    const response = await fetch(unsplashUrl, { redirect: "follow" });

    // Get the final image URL (after redirect)
    const imageUrl = response.url;
    console.log("Fetched image URL:", imageUrl);

    // Return JSON with image URL for frontend
    return Response.json({ imageUrl });
  } catch (error) {
    console.error("Unsplash Image Error:", error);

    // ✅ Fallback placeholder if Unsplash fails
    const fallbackImage = `https://picsum.photos/1024?random=${Math.floor(
      Math.random() * 1000
    )}`;
    return Response.json({ imageUrl: fallbackImage });
  }
}
