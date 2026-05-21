import "./App.css";
import SidBar from "./compontens/SidBar";
import { useState, useEffect, useRef } from "react";
import { useSelector } from "react-redux";

function App() {
  const weatherData = useSelector((state) => state.weather.data);
  console.log(
    "Current weather data in App component:",
    weatherData?.current?.description,
  );
  const [videoSrc, setVideoSrc] = useState("/videos/default.mp4");
  const [showSidebar, setShowSidebar] = useState(false);

  // Map weather descriptions to video sources
  const getVideoByWeather = (description) => {
    if (!description) return "/videos/default.mp4";

    const desc = description.toLowerCase();
    console.log("Determining video for weather description:", desc);

    if (
      desc.includes("clear") ||
      desc.includes("sunny") ||
      desc.includes("clear sky")
    ) {
      return "/videos/clear.mp4";
    } else if (
      desc.includes("cloud") ||
      desc.includes("overcast") ||
      desc.includes("cloudy") ||
      desc.includes("partly cloudy") ||
      desc.includes("clouds")
    ) {
      return "/videos/cloudy.mp4";
    } else if (
      desc.includes("rain") ||
      desc.includes("drizzle") ||
      desc.includes("shower")
    ) {
      return "/videos/shower.mp4";
    } else if (
      desc.includes("snow") ||
      desc.includes("sleet") ||
      desc.includes("blizzard")
    ) {
      return "/videos/snow.mp4";
    } else if (
      desc.includes("thunder") ||
      desc.includes("storm") ||
      desc.includes("lightning")
    ) {
      return "/videos/thunderstorm.mp4";
    } else if (
      desc.includes("mist") ||
      desc.includes("fog") ||
      desc.includes("haze") ||
      desc.includes("smoke") ||
      desc.includes("dust") ||
      desc.includes("sand")
    ) {
      return "/videos/haze.mp4";
    } else if (
      desc.includes("wind") ||
      desc.includes("breeze") ||
      desc.includes("gust") ||
      desc.includes("gale") ||
      desc.includes("windy")
    ) {
      return "/videos/windy.mp4";
    } else if (desc.includes("tornado") || desc.includes("hurricane")) {
      return "/videos/tornado.mp4";
    } else if (desc.includes("squall") || desc.includes("dust storm")) {
      return "/videos/dust-storm.mp4";
    } else {
      return "/videos/default.mp4";
    }
  };

  // Update video when weather description changes
  useEffect(() => {
    if (weatherData?.current?.description) {
      const newVideo = getVideoByWeather(weatherData.current.description);
      setVideoSrc(newVideo);
    }
  }, [weatherData]);

  // Persist video element and update src via ref to avoid remount gaps
  const videoRef = useRef(null);
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    // If same src, do nothing
    if (v.getAttribute("data-src") === videoSrc) return;

    // Update src without remounting the element
    v.pause();
    v.setAttribute("data-src", videoSrc);
    v.src = videoSrc;
    v.preload = "auto";
    v.loop = true;

    const play = async () => {
      try {
        await v.play();
      } catch (err) {
        // Ensure muted autoplay if browser blocks autoplay
        v.muted = true;
        try {
          await v.play();
        } catch (_) {}
      }
    };

    // Ensure immediate loop with ended handler (gapless attempt)
    const onEnded = () => {
      try {
        v.currentTime = 0;
        v.play();
      } catch (_) {}
    };

    const onError = () => {
      console.error("Video failed to load:", videoSrc);
      setVideoError(true);
    };

    v.addEventListener("ended", onEnded);
    v.addEventListener("error", onError);
    play();

    return () => {
      v.removeEventListener("ended", onEnded);
      v.removeEventListener("error", onError);
    };
  }, [videoSrc]);

  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    // Keep sidebar hidden until weather data is available
    if (!weatherData?.current) {
      setShowSidebar(false);
      return;
    }

    const timer = setTimeout(() => {
      setShowSidebar(true);
    }, 120);

    return () => clearTimeout(timer);
  }, [weatherData]);

  return (
    <>
      {/* Video Background */}
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        preload="auto"
        className="fixed top-0 left-0 w-full h-full object-cover z-0"
      >
        <source src={videoSrc} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Dark Overlay for better readability */}
      <div className="fixed top-0 left-0 w-full h-full bg-black/20 z-0"></div>

      {/* Fallback image if video fails to load */}
      {videoError && (
        <div
          className="fixed top-0 left-0 w-full h-full bg-center bg-cover z-0"
          style={{
            backgroundImage: `url(${videoSrc.replace("/videos/", "/images/").replace(".mp4", ".jpg")})`,
          }}
        />
      )}

      <div className="main w-full h-screen relative z-10 overflow-hidden bg-gradient-to-b from-slate-700/30 to-blue-900/40">
        <div
          className={`h-full overflow-hidden origin-top transform transition-all duration-1000 ease-out ${
            showSidebar
              ? "max-h-screen translate-y-0 opacity-100"
              : "max-h-0 -translate-y-6 opacity-0"
          }`}
        >
          <SidBar />
        </div>
      </div>
    </>
  );
}

export default App;
