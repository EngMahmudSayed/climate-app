# Climate App

A modern weather dashboard built with React, Redux Toolkit, Vite, and Tailwind CSS.  
The app fetches real-time forecast data by city, shows animated UI states, and displays current + upcoming weather details.

## Project Preview

### Demo Video

https://github.com/user/repo/assets/demo.mkv

<video width="320" height="240" controls>
  <source src="./docs/images/demo.mkv" type="video/mkv">
  Your browser does not support the video tag.
</video>

### Home View

![Climate App Home](./docs/images/output-home.png)

### Loading State

![Climate App Loading](./docs/images/output-full.png)

### Forecast View

![Climate App Forecast](./docs/images/output-mobile.png)

## Features

- Search weather by city name
- Current weather details (temperature, humidity, feels like, clouds)
- 5-step forecast cards with weather icons
- Video background that changes by weather condition
- Animated sidebar reveal for loading and loaded states
- Redux-based state management with async API fetch

## Tech Stack

- React 19
- Redux Toolkit + React Redux
- Vite
- Tailwind CSS
- Axios

## Getting Started

### 1) Install dependencies

```bash
npm install
```

### 2) Run development server

```bash
npm run dev
```

### 3) Build for production

```bash
npm run build
```

### 4) Preview production build

```bash
npm run preview
```

## Project Structure

```text
src/
  compontens/        # UI components (SidBar, Input, etc.)
  store/             # Redux store + weather slice
  App.jsx            # Main app layout and background logic
  main.jsx           # App bootstrap + Redux provider
docs/images/         # README preview images
```

## Weather API

The app currently uses OpenWeather forecast endpoint through Axios in `src/store/weatherSlice.jsx`.

> Note: The API key is currently hardcoded. For security, move it to environment variables before deployment.

Example:

```bash
# .env
VITE_OPENWEATHER_API_KEY=your_api_key_here
```

Then read it in code using:

```js
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
```

## Performance Notes

- Forecast icons are lazy loaded using `loading="lazy"` and `decoding="async"`.
- Sidebar uses animated height transitions to reduce visual jank.
- Use optimized video assets (`.mp4`) for smoother playback.

## Video Assets

The app includes weather-specific background videos located in `public/videos/`:

- `clear.mp4` - Clear sky conditions
- `sunny.mp4` - Sunny weather
- `cloudy.mp4` - Cloudy conditions
- `haze.mp4` - Hazy weather
- `shower.mp4` - Shower/light rain
- `thunderstorm.mp4` - Thunderstorm conditions
- `tornado.mp4` - Tornado/severe conditions
- `squall.mp4` - Squall conditions
- `windy.mp4` - Windy weather
- `snow.mp4` - Snowy conditions
- `default.mp4` - Default fallback video

Videos are automatically selected based on the weather condition and displayed as an animated background in the app.

## Future Improvements

- Debounced search input
- API response caching by city
- Unit tests for Redux slice and components
- Replace inline SVG blocks with reusable icon components
