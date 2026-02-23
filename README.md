# Weather App - Transport Display

Application météo destinée aux écrans d'information dans les transports en commun.

## Stack

- Next.js
- JavaScript
- CSS Modules

## Modifications apportées

Ce projet est un fork de [madzadev/weather-app](https://github.com/madzadev/weather-app).

Les modifications suivantes ont été réalisées :

- Migration de l'API OpenWeatherMap vers [Open-Meteo](https://open-meteo.com/) (gratuite, sans clé API)
- Suppression du moteur de recherche au profit d'un fichier de configuration `config.json`
- Ajout du rafraîchissement automatique des données toutes les heures

## Configuration

La ville affichée se configure dans `config.json` à la racine du projet :
```json
{
  "city": "Tours",
  "country": "FR",
  "latitude": 47.3941,
  "longitude": 0.6848
}
```

## Installation
```bash
git clone <url-du-repo>
cd weather-app
npm install
npm run dev
```

L'application est accessible sur http://localhost:3000