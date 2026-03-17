import Image from "next/image";

export default function Home() {
  interface WeatherData {
    name: string;
    main: {
      temp: number;
    };
    weather: {
      description: string;
    }[];
  }

  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);

  const handleSearch = async (formData: FormData) => {
    const city = formData.get("city") as string;
    const data = await getWeatherData(city);
    console.log(data); // This will now log in browser console
    setWeatherData(data);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 bg-gradient-to-b from-sky-400 to-blue-500">
      <div className="w-full max-w-md space-y-4">
        <form action={handleSearch} className="flex gap-2">
          <Input
            name="city"
            type="text"
            placeholder="Enter city name..."
            className="bg-white/90 text-black"
            required
          />
          <SubmitButton />
        </form>

        {weatherData && (
          <div className="bg-white/90 p-4 rounded-lg">
            <h2 className="text-xl font-bold">{weatherData.name}</h2>
            <p>Temperature: {weatherData.main?.temp}°C</p>
            <p>Weather: {weatherData.weather?.[0]?.description}</p>
          </div>
        )}
      </div>
    </div>
  );
}
