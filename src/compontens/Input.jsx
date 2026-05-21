import { useState, useMemo } from "react";
import { useDispatch } from "react-redux";
import { Country } from "country-state-city";
import { fetchOpenWeather } from "../store/weatherSlice";

export default function Input({ query, setQuery }) {
  const [suggestions, setSuggestions] = useState([]);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const dispatch = useDispatch();

  const allCountries = useMemo(() => Country.getAllCountries(), []);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.trim().length === 0) {
      setSuggestions([]);
      setHighlightedIndex(-1);
      return;
    }

    const matches = allCountries.filter((c) =>
      c.name.toLowerCase().includes(value.toLowerCase().trim()),
    );
    setSuggestions(matches.slice(0, 8));
    setHighlightedIndex(-1);
  };

  const handleSelectCountry = (country) => {
    // console.log("Selected country:", country);
    setQuery(country.name);
    dispatch(fetchOpenWeather(country.name));
    setSuggestions([]);
    setHighlightedIndex(-1);
  };

  return (
    <div className="w-full">
      {/* Input Container */}
      <div className="relative flex items-center justify-between">
        {/* Input Field */}
        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" && suggestions.length > 0) {
              e.preventDefault();
              setHighlightedIndex((prev) => (prev + 1) % suggestions.length);
              return;
            }

            if (e.key === "ArrowUp" && suggestions.length > 0) {
              e.preventDefault();
              setHighlightedIndex((prev) =>
                prev <= 0 ? suggestions.length - 1 : prev - 1,
              );
              return;
            }

            if (
              e.key === "Enter" &&
              suggestions.length > 0 &&
              highlightedIndex >= 0
            ) {
              e.preventDefault();
              handleSelectCountry(suggestions[highlightedIndex]);
              return;
            }

            if (e.key === "Escape") {
              setSuggestions([]);
              setHighlightedIndex(-1);
            }
          }}
          placeholder="Type country name..."
          className="w-full py-2.5 text-xl font-semibold text-white placeholder-slate-400 shadow-xs focus:outline-none focus:ring-0 focus:border-none transition-all"
        />
        {/* Search Icon */}
        <div className="pointer-events-none">
          <svg
            className="w-8 h-8 text-white-400"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.602 10.602Z"
            />
          </svg>
        </div>

        {/* Suggestion Dropdown */}
        {suggestions.length > 0 && (
          <ul className="absolute top-full w-full mt-1.5 bg-white/95 backdrop-blur-md border border-slate-200/80 rounded-lg shadow-xl max-h-60 overflow-y-auto z-50 divide-y divide-slate-100">
            {suggestions.map((country, index) => (
              <li
                key={country.isoCode}
                onClick={() => handleSelectCountry(country)}
                onMouseEnter={() => setHighlightedIndex(index)}
                className={`px-4 py-2.5 text-sm text-slate-700 cursor-pointer flex justify-between items-center transition-colors ${
                  highlightedIndex === index
                    ? "bg-teal-100"
                    : "hover:bg-teal-50"
                }`}
              >
                <span>{country.name}</span>
                <span className="text-xs text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded font-mono uppercase">
                  {country.isoCode}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
