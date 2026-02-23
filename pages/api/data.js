//recupere les donnees de la ville
import config from "../../config.json";

//conversion en icone et descr

const mapWeather = (code, isDay = true) => {
	// d for day et n for night
	const suffix = isDay ? "d" : "n";

	//reprise code meteo via openmeteo
	if (code === 0) return { icon: `01${suffix}`, description: "Clear sky" };
	if (code <= 2) return { icon: `02${suffix}`, description: "Partly cloudy" };
	if (code === 3) return { icon: `04${suffix}`, description: "Overcast" };
	if (code <= 48) return { icon: `50${suffix}`, description: "Fog" };
	if (code <= 55) return { icon: `09${suffix}`, description: "Drizzle" };
	if (code <= 65) return { icon: `10${suffix}`, description: "Rain" };
	if (code <= 77) return { icon: `13${suffix}`, description: "Snow" };
	if (code <= 82) return { icon: `09${suffix}`, description: "Rain showers" };
	if (code <= 86) return { icon: `13${suffix}`, description: "Snow showers" };
	return { icon: `11${suffix}`, description: "Thunderstorm" };
};

//conversion chaine ISO en UNIX (convention meteo qui utilise les UNIX).
const isToUnix = (isoString) =>
	Math.floor(new Date(isoString).getTime() / 1000);

// appel de l'API
export default async function handler(_req, res) {
	const { latitude, longitude, city, country } = config;

	const url =
		`https://api.open-meteo.com/v1/forecast` +
		`?latitude=${latitude}` +
		`&longitude=${longitude}` +
		`&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,wind_direction_10m,weather_code,visibility,is_day` +
		`&daily=sunrise,sunset` +
		`&wind_speed_unit=ms` +
		`&forecast_days=1` +
		`&timezone=Europe%2FParis`;

	try {
		const response = await fetch(url);
		if (!response.ok) {
			return res
				.status(response.status)
				.json({ message: "Erreur de l'API météo" });
		}
		const data = await response.json();

		const weatherCode = data.current.weather_code;
		const isDay = data.current.is_day === 1; //boleen
		const { icon, description } = mapWeather(weatherCode, isDay);

		// reprise de la forme existante attendue par les composants.
		// normalisation des donnees.
		const formattedData = {
			name: city,
			sys: {
				country: country,
				sunrise: isToUnix(data.daily.sunrise[0]),
				sunset: isToUnix(data.daily.sunset[0]),
			},
			weather: [
				{
					description: description,
					icon: icon,
				},
			],
			main: {
				temp: data.current.temperature_2m,
				feels_like: data.current.apparent_temperature,
				humidity: data.current.relative_humidity_2m,
			},
			wind: {
				speed: data.current.wind_speed_10m,
				deg: data.current.wind_direction_10m,
			},
			visibility: data.current.visibility,
			dt: isToUnix(data.current.time),
			timezone: data.utc_offset_seconds,
		};

		res.status(200).json(formattedData);
	} catch (_err) {
		res
			.status(500)
			.json({ message: "Impossible de récupérer les données météo" });
	}
}
