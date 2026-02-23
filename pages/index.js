import { useCallback, useEffect, useState } from "react";
import { ContentBox } from "../components/ContentBox";
import { DateAndTime } from "../components/DateAndTime";
import { ErrorScreen } from "../components/ErrorScreen";
import { Header } from "../components/Header";
import { LoadingScreen } from "../components/LoadingScreen";
import { MainCard } from "../components/MainCard";
import { MetricsBox } from "../components/MetricsBox";
import { UnitSwitch } from "../components/UnitSwitch";

import styles from "../styles/Home.module.css";

export const App = () => {
	const [weatherData, setWeatherData] = useState();
	const [unitSystem, setUnitSystem] = useState("metric");

	const fetchWeather = useCallback(async () => {
		const res = await fetch("api/data", {
			method: "POST",
			headers: { "Content-type": "application/json" },
		});
		const data = await res.json();
		setWeatherData({ ...data });
	}, []);

	useEffect(() => {
		// on appelle le chargement
		fetchWeather();

		//on rafraichit les donnees toutes les 1 heures.
		const intervalId = setInterval(fetchWeather, 3_600_000);

		// on arrete l intervalle
		return () => clearInterval(intervalId);
	}, [fetchWeather]);

	const changeSystem = () =>
		unitSystem === "metric"
			? setUnitSystem("imperial")
			: setUnitSystem("metric");

	return weatherData && !weatherData.message ? (
		<div className={styles.wrapper}>
			<MainCard
				city={weatherData.name}
				country={weatherData.sys.country}
				description={weatherData.weather[0].description}
				iconName={weatherData.weather[0].icon}
				unitSystem={unitSystem}
				weatherData={weatherData}
			/>
			<ContentBox>
				<Header>
					<DateAndTime weatherData={weatherData} unitSystem={unitSystem} />
				</Header>
				<MetricsBox weatherData={weatherData} unitSystem={unitSystem} />
				<UnitSwitch onClick={changeSystem} unitSystem={unitSystem} />
			</ContentBox>
		</div>
	) : weatherData?.message ? (
		<ErrorScreen errorMessage="Impossible de récupérer les données météo." />
	) : (
		<LoadingScreen loadingMessage="Loading data..." />
	);
};

export default App;
