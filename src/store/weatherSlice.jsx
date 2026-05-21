import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Asynchronous action using Axios to fetch Open-Meteo weather
export const fetchOpenWeather = createAsyncThunk(
  "weather/fetchOpenWeather",
  async (cityName) => {
    // console.log("Fetching weather for:", cityName);
    const API_KEY = "e061984825cedf658276f4fc4e2a997b";

    try {
      // Axios request execution
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${API_KEY}&units=metric`,
      );

      // Check for API errors (e.g., city not found)
      if (response.status !== 200) {
        throw new Error(`API returned status ${response.status}`);
      }

      const responseData = response.data;
      // console.log("API response received:", responseData);

      // Safety check: verify OpenWeather sent the list array properly
      if (!responseData.list || responseData.list.length === 0) {
        throw new Error("Invalid API response format received");
      }
      // 1. Get Today's Current Weather (from the very first item in the list)
      const todayData = responseData.list[0];
      // console.log("Today's weather data:", todayData);

      // Format current time as "HH:MM - Day, DD Month YYYY"
      const currentDate = new Date(todayData.dt_txt);
      const formattedTime = currentDate.toLocaleString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        weekday: "short",
        day: "2-digit",
        month: "short",
        year: "numeric",
      });

      const currentConditions = {
        temp: Math.round(todayData.main.temp),
        feelsLike: Math.round(todayData.main.feels_like),
        humidity: todayData.main.humidity,
        // FIX: Added [0] index array accessor for the weather property
        description: todayData.weather[0]?.description || "N/A",
        cloudy: todayData.clouds.all,
        time: formattedTime,
        icon: `http://openweathermap.org/img/w/${todayData.weather[0]?.icon}.png`,
      };

      // 2. Get the subsequent 3-Hour forecast intervals (from 00:00 to 12:00)
      const nextThreeHourBlocks = responseData.list.slice(0, 5).map((item) => ({
        time: new Date(item.dt_txt).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        temp: Math.round(item.main.temp),
        // FIX: Added [0] index array accessor here as well
        description: item.weather[0]?.description || "N/A",
        icon: `http://openweathermap.org/img/w/${item.weather[0]?.icon}.png`,
      }));

      return {
        cityName: responseData.city.name,
        current: currentConditions,
        forecast: nextThreeHourBlocks,
      };
    } catch (error) {
      // console.error("API Error:", error.message);
      return Promise.reject(error.message || "Failed to fetch weather data");
    }
  },
);

const weatherSlice = createSlice({
  name: "weather",
  initialState: {
    data: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearWeather: (state) => {
      state.data = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOpenWeather.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOpenWeather.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
        // console.log("Weather data updated:", state.data);
      })
      .addCase(fetchOpenWeather.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload || action.error?.message || "Something went wrong";
        // console.error("Weather fetch rejected:", state.error);
      });
  },
});

export const { clearWeather } = weatherSlice.actions;
export default weatherSlice.reducer;
