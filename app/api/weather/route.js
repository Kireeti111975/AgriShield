import { NextResponse } from 'next/server';

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const lat = searchParams.get('lat');
  const lon = searchParams.get('lon');

  if (!lat || !lon) {
    return NextResponse.json({ error: 'Latitude and Longitude required' }, { status: 400 });
  }

  const apiKey = process.env.OPENWEATHER_API_KEY;

  if (!apiKey || apiKey === 'your_openweather_api_key_here') {
    return NextResponse.json({
      location: 'Field Site',
      temp: 28,
      windSpeed: 8,
      humidity: 62,
      condition: 'Clear',
      isSafeToSpray: true,
      reason: 'Wind speed under 15 km/h and no immediate rain forecasted.',
    });
  }

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
    );
    const data = await res.json();

    const windSpeedKmH = Math.round(data.wind.speed * 3.6);
    const isSafe = windSpeedKmH < 15 && !data.weather[0].main.toLowerCase().includes('rain');

    return NextResponse.json({
      location: data.name,
      temp: Math.round(data.main.temp),
      windSpeed: windSpeedKmH,
      humidity: data.main.humidity,
      condition: data.weather[0].main,
      isSafeToSpray: isSafe,
      reason: isSafe 
        ? 'Optimal spray window: low wind speed and clear conditions.' 
        : 'Avoid spraying: high wind or rain detected.',
    });
  } catch (error) {
    console.error('Weather API Error:', error);
    return NextResponse.json({ error: 'Failed to fetch weather data' }, { status: 500 });
  }
}