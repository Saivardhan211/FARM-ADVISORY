import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const city = searchParams.get('city') || 'Hyderabad'

  const apiKey = process.env.WEATHER_API_KEY

  if (!apiKey || apiKey === 'your_openweathermap_key_here') {
    // Demo weather data
    return NextResponse.json({
      city,
      temp: 28,
      feels_like: 31,
      humidity: 65,
      description: 'Partly cloudy',
      icon: '02d',
      wind: 12,
      advice: 'Good conditions for farming. Moderate humidity — check soil moisture before irrigating.',
    })
  }

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city},IN&appid=${apiKey}&units=metric`
    )
    const data = await res.json()

    if (!res.ok) throw new Error(data.message)

    const temp = Math.round(data.main.temp)
    const humidity = data.main.humidity
    let advice = ''

    if (temp > 38) advice = '🌡️ Very hot! Irrigate early morning or evening only.'
    else if (temp < 15) advice = '❄️ Cool weather — good for rabi crops like wheat and mustard.'
    else if (humidity > 80) advice = '💧 High humidity — watch for fungal diseases. Ensure good drainage.'
    else if (humidity < 30) advice = '🌵 Low humidity — increase irrigation frequency.'
    else advice = '✅ Comfortable conditions for most crops today.'

    return NextResponse.json({
      city,
      temp,
      feels_like: Math.round(data.main.feels_like),
      humidity,
      description: data.weather[0].description,
      icon: data.weather[0].icon,
      wind: Math.round(data.wind.speed * 3.6),
      advice,
    })
  } catch (error) {
    return NextResponse.json({
      city, temp: 27, feels_like: 29, humidity: 60,
      description: 'Clear sky', icon: '01d', wind: 10,
      advice: 'Good farming conditions today.',
    })
  }
}
