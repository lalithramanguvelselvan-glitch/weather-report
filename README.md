# Weather Report – React Project

A responsive React weather application. Users can search for a city and view current weather information from the OpenWeatherMap API.

## Folder structure

```text
weather-report-react/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   └── Weather.js
│   ├── App.js
│   ├── index.js
│   └── styles.css
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 1. Install dependencies

Open this project folder in VS Code terminal and run:

```bash
npm install
```

## 2. Get an API key

1. Create a free account at https://openweathermap.org/api
2. Generate an API key for the Current Weather Data API.
3. Copy `.env.example` and rename the copy to `.env`.
4. Put your key in `.env`:

```env
REACT_APP_WEATHER_API_KEY=your_actual_api_key
```

Do not add quotation marks. Keep `.env` private; it is excluded by `.gitignore`.

## 3. Start the project

```bash
npm start
```

Open the local address shown in the terminal (normally http://localhost:3000).

If you add or change the `.env` file while the app is running, stop the server with `Ctrl + C` and run `npm start` again.

## Features

- Search weather by city name
- Axios GET request to OpenWeatherMap
- Temperature in Celsius
- Weather description and icon
- Feels-like temperature, humidity and wind speed
- Loading state and basic error handling
- Responsive layout using CSS Grid, Flexbox and media queries
