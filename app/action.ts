"use server";

export async function getWeatherData(city: string) {
  console.log("API Key being used:", process.env.OPENWEATHERMAP_API_KEY);

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${process.env.OPENWEATHERMAP_API_KEY}`,
      { cache: "no-store" }
    );

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error fetching weather data:", error);
    throw new Error("Failed to fetch weather data");
  }
}
