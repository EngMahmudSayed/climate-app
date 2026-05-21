import Input from "./Input";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchOpenWeather } from "../store/weatherSlice";

export default function SidBar() {
  const [countryQuery, setCountryQuery] = useState("Canada");
  const dispatch = useDispatch();
  const weatherData = useSelector((state) => state.weather.data);
  const loading = useSelector((state) => state.weather.loading);
  const error = useSelector((state) => state.weather.error);
  const hasCompleteData =
    !loading &&
    !!weatherData?.current &&
    Array.isArray(weatherData?.forecast) &&
    weatherData.forecast.length > 0;
  useEffect(() => {
    if (countryQuery.trim()) {
      dispatch(fetchOpenWeather(countryQuery));
    }
  }, []);

  // console.log("Weather Data in SidBar:", weatherData);

  return (
    <div className="flex flex-col-reverse items-center justify-center md:items-start md:justify-start">
      <div
        className={`flex flex-col gap-4 w-100 p-4 md:absolute md:top-[5%] md:right-[5%] drop-shadow-2xl bg-slate-900/50 rounded-lg text-white overflow-y-auto scrollbar-none transition-all duration-700 ease-in-out ${
          hasCompleteData ? "h-[90%]" : "h-56"
        }`}
      >
        <form
          className="flex items-center justify-between border-b-2 border-slate-200 text-xl"
          onSubmit={(e) => {
            e.preventDefault();
            // console.log("Form submitted with query:", countryQuery);
            if (countryQuery.trim()) {
              dispatch(fetchOpenWeather(countryQuery));
            }
          }}
        >
          <Input query={countryQuery} setQuery={setCountryQuery} />
        </form>

        {error && (
          <div className="text-red-400 text-center py-2">Error: {error}</div>
        )}

        {loading && (
          <div className="flex items-center justify-center py-8">
            <div className="relative w-16 h-16">
              <div className="absolute inset-0 rounded-full border-4 border-gray-500"></div>
              <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-white border-r-white animate-spin"></div>
            </div>
          </div>
        )}

        {/* {weatherData && (
        <>
          <div className="text-center">
            <h2 className="text-2xl font-bold">{weatherData.cityName}</h2>
            <p className="text-xl capitalize text-slate-300">
              {weatherData.current.description}
            </p>
          </div>
        </>
      )} */}

        {!loading && weatherData && (
          <div>
            <h1 className="text-2xl font-bold text-start">Weather Details</h1>
            <div className="flex flex-col gap-2 mt-4 pb-10 border-b-2 border-slate-200">
              <h2 className="text-start uppercase text-2xl">
                {weatherData?.current?.description || "No data available"}
              </h2>
              <ul className="flex flex-col gap-2 list-none">
                <li className="flex justify-between mt-2">
                  <p className="text-lg">Current Temp</p>
                  <p className="flex items-center gap-2">
                    <span className="font-bold text-lg">
                      {weatherData?.current?.temp || "-"}°C
                    </span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="32"
                      height="32"
                      viewBox="0 0 32 32"
                      fill="none"
                    >
                      <path
                        d="M17.1483 19.8763V14.2272C17.1483 13.9138 17.0257 13.6132 16.8074 13.3916C16.5892 13.1699 16.2931 13.0454 15.9845 13.0454C15.6758 13.0454 15.3798 13.1699 15.1615 13.3916C14.9433 13.6132 14.8206 13.9138 14.8206 14.2272V19.8763C14.4688 20.0826 14.1763 20.3787 13.9721 20.7353C13.768 21.0919 13.6593 21.4965 13.6568 21.909C13.6568 22.5359 13.902 23.1371 14.3386 23.5804C14.7751 24.0236 15.3671 24.2727 15.9845 24.2727C16.6018 24.2727 17.1939 24.0236 17.6304 23.5804C18.0669 23.1371 18.3121 22.5359 18.3121 21.909C18.3097 21.4965 18.201 21.0919 17.9968 20.7353C17.7926 20.3787 17.5001 20.0826 17.1483 19.8763ZM21.2217 17.1818V8.31817C21.2217 6.9077 20.67 5.555 19.6878 4.55765C18.7056 3.56031 17.3735 3 15.9845 3C14.5955 3 13.2633 3.56031 12.2812 4.55765C11.299 5.555 10.7472 6.9077 10.7472 8.31817V17.1818C9.94281 18.1074 9.39032 19.2302 9.14439 20.4391C8.89845 21.6481 8.96759 22.9013 9.34496 24.0748C9.72234 25.2483 10.3949 26.3014 11.296 27.13C12.1972 27.9585 13.2958 28.5339 14.4831 28.799C14.9763 28.9132 15.479 28.9804 15.9845 28.9999C17.3353 29.0063 18.6589 28.6147 19.7949 27.8726C20.9309 27.1305 21.8306 26.0698 22.3849 24.819C22.9393 23.5681 23.1244 22.1809 22.9179 20.8253C22.7115 19.4698 22.1223 18.2041 21.2217 17.1818ZM18.8941 25.5372C17.9681 26.3709 16.7538 26.797 15.5185 26.7216C14.2831 26.6463 13.1278 26.0757 12.3068 25.1354C11.4857 24.1951 11.0661 22.9621 11.1403 21.7076C11.2145 20.4532 11.7764 19.2801 12.7025 18.4463C12.8124 18.3369 12.8999 18.2063 12.9598 18.0623C13.0198 17.9183 13.051 17.7636 13.0516 17.6072V8.31817C13.0516 7.53457 13.3582 6.78308 13.9038 6.22899C14.4495 5.67491 15.1895 5.36363 15.9612 5.36363C16.7329 5.36363 17.4729 5.67491 18.0186 6.22899C18.5642 6.78308 18.8708 7.53457 18.8708 8.31817V17.7018C18.8714 17.8581 18.9026 18.0128 18.9626 18.1569C19.0225 18.3009 19.11 18.4314 19.2199 18.5409C19.6957 19.0075 20.068 19.5718 20.3121 20.196C20.5562 20.8203 20.6666 21.4902 20.6357 22.1611C20.6049 22.8321 20.4336 23.4886 20.1333 24.0871C19.833 24.6855 19.4105 25.2121 18.8941 25.6318V25.5372Z"
                        fill="#DFA1A1"
                      />
                    </svg>
                  </p>
                </li>
                <li className="flex justify-between mt-2">
                  <p className="text-lg">Feels Like</p>
                  <p className="flex items-center gap-2">
                    <span className="font-bold text-lg">
                      {weatherData?.current?.feelsLike || "-"}°C
                    </span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="32"
                      height="32"
                      viewBox="0 0 32 32"
                      fill="none"
                    >
                      <path
                        d="M17.1483 19.8763V14.2272C17.1483 13.9138 17.0257 13.6132 16.8074 13.3916C16.5892 13.1699 16.2931 13.0454 15.9845 13.0454C15.6758 13.0454 15.3798 13.1699 15.1615 13.3916C14.9433 13.6132 14.8206 13.9138 14.8206 14.2272V19.8763C14.4688 20.0826 14.1763 20.3787 13.9721 20.7353C13.768 21.0919 13.6593 21.4965 13.6568 21.909C13.6568 22.5359 13.902 23.1371 14.3386 23.5804C14.7751 24.0236 15.3671 24.2727 15.9845 24.2727C16.6018 24.2727 17.1939 24.0236 17.6304 23.5804C18.0669 23.1371 18.3121 22.5359 18.3121 21.909C18.3097 21.4965 18.201 21.0919 17.9968 20.7353C17.7926 20.3787 17.5001 20.0826 17.1483 19.8763ZM21.2217 17.1818V8.31817C21.2217 6.9077 20.67 5.555 19.6878 4.55765C18.7056 3.56031 17.3735 3 15.9845 3C14.5955 3 13.2633 3.56031 12.2812 4.55765C11.299 5.555 10.7472 6.9077 10.7472 8.31817V17.1818C9.94281 18.1074 9.39032 19.2302 9.14439 20.4391C8.89845 21.6481 8.96759 22.9013 9.34496 24.0748C9.72234 25.2483 10.3949 26.3014 11.296 27.13C12.1972 27.9585 13.2958 28.5339 14.4831 28.799C14.9763 28.9132 15.479 28.9804 15.9845 28.9999C17.3353 29.0063 18.6589 28.6147 19.7949 27.8726C20.9309 27.1305 21.8306 26.0698 22.3849 24.819C22.9393 23.5681 23.1244 22.1809 22.9179 20.8253C22.7115 19.4698 22.1223 18.2041 21.2217 17.1818ZM18.8941 25.5372C17.9681 26.3709 16.7538 26.797 15.5185 26.7216C14.2831 26.6463 13.1278 26.0757 12.3068 25.1354C11.4857 24.1951 11.0661 22.9621 11.1403 21.7076C11.2145 20.4532 11.7764 19.2801 12.7025 18.4463C12.8124 18.3369 12.8999 18.2063 12.9598 18.0623C13.0198 17.9183 13.051 17.7636 13.0516 17.6072V8.31817C13.0516 7.53457 13.3582 6.78308 13.9038 6.22899C14.4495 5.67491 15.1895 5.36363 15.9612 5.36363C16.7329 5.36363 17.4729 5.67491 18.0186 6.22899C18.5642 6.78308 18.8708 7.53457 18.8708 8.31817V17.7018C18.8714 17.8581 18.9026 18.0128 18.9626 18.1569C19.0225 18.3009 19.11 18.4314 19.2199 18.5409C19.6957 19.0075 20.068 19.5718 20.3121 20.196C20.5562 20.8203 20.6666 21.4902 20.6357 22.1611C20.6049 22.8321 20.4336 23.4886 20.1333 24.0871C19.833 24.6855 19.4105 25.2121 18.8941 25.6318V25.5372Z"
                        fill="#6D97CA"
                      />
                    </svg>
                  </p>
                </li>
                <li className="flex justify-between mt-2">
                  <p className="text-lg">Humidity</p>
                  <p className="flex items-center gap-2">
                    <span className="font-bold text-lg">
                      {weatherData?.current?.humidity || "-"}%
                    </span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="32"
                      height="32"
                      viewBox="0 0 32 32"
                      fill="none"
                    >
                      <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M23 20.3638C23 23.1811 20.1867 26 16 26C11.8133 26 9 23.1811 9 20.3638C9 17.4416 10.9006 13.8024 13.1345 10.6343C14.1442 9.20239 15.1575 7.95509 15.95 7.03368C16.7575 8.02709 17.8053 9.37938 18.8493 10.9055C19.9378 12.4967 20.9966 14.2398 21.7767 15.9363C22.5711 17.6638 23 19.1806 23 20.3638ZM7 20.3638C7 14.927 12.1312 8.37097 14.6448 5.48563C15.4601 4.5497 16 4 16 4C16 4 16.5172 4.57177 17.3037 5.52955C19.7979 8.56699 25 15.4867 25 20.3638C25 24.5812 20.9706 28 16 28C11.0294 28 7 24.5812 7 20.3638ZM11.4983 17H13.6499C13.2451 17.9239 13 18.8001 13 19.5455C13 20.6901 14.1196 22 16 22V24C13.2386 24 11 22.0057 11 19.5455C11 18.7246 11.191 17.86 11.4983 17Z"
                        fill="white"
                      />
                    </svg>
                  </p>
                </li>
                <li className="flex justify-between mt-2">
                  <p className="text-lg">Cloudy</p>
                  <p className="flex items-center gap-2">
                    <span className="font-bold text-lg capitalize">
                      {weatherData?.current?.cloudy || "-"}%
                    </span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="32"
                      height="32"
                      viewBox="0 0 32 32"
                      fill="none"
                    >
                      <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M12.4892 9.75824C12.7674 9.72918 13.0496 9.71429 13.3351 9.71429C17.1542 9.71429 20.3734 12.3777 21.3594 16.0109C21.4383 16.0058 21.5177 16.0024 21.5975 16.0009C21.5651 16.0004 21.5326 16.0001 21.5 16.0001L21.4736 16.0001L21.4736 16H22.6785H22.7259V15.9996C24.2228 15.9743 25.4285 14.753 25.4285 13.25C25.4285 11.7312 24.1973 10.5 22.6785 10.5C22.1686 10.5 21.6911 10.6388 21.2817 10.8807C21.2805 10.4417 21.2138 10.0181 21.0909 9.6191C20.4787 7.84544 18.7945 6.57143 16.8128 6.57143C14.7797 6.57143 13.0597 7.91245 12.4892 9.75824ZM24.7816 17.026C26.1248 18.0239 27 19.656 27 21.5C27 24.5375 24.6253 27 21.6959 27C21.6303 27 21.565 26.9987 21.5 26.9963V27H13.4599V26.9991C13.4184 26.9997 13.3768 27 13.3351 27C8.73174 27 5 23.1305 5 18.3571C5 14.5027 7.4333 11.2375 10.7939 10.1233C11.2597 7.21891 13.7771 5 16.8128 5C19.4174 5 21.6404 6.63337 22.5135 8.93167C22.5682 8.92961 22.6233 8.92857 22.6785 8.92857C25.0652 8.92857 27 10.8633 27 13.25C27 14.8732 26.105 16.2874 24.7816 17.026ZM21.5 25.4286H13.4599H13.3694V25.4285L13.3351 25.4286C9.65284 25.4286 6.57143 22.3168 6.57143 18.3571C6.57143 14.3975 9.65284 11.2857 13.3351 11.2857C16.4587 11.2857 19.15 13.525 19.8947 16.6216L19.897 16.6206C20.0022 17.0503 20.0693 17.4957 20.0942 17.9529C20.5838 17.7075 21.1285 17.5714 21.6959 17.5714C23.7042 17.5714 25.4286 19.2761 25.4286 21.5C25.4286 23.7083 23.7282 25.4046 21.738 25.4283V25.4286H21.5Z"
                        fill="white"
                      />
                    </svg>
                  </p>
                </li>
                <li className="flex justify-between mt-2">
                  <p className="text-lg">Wind</p>
                  <p className="flex items-center gap-2">
                    <span className="font-bold text-lg">30°C</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="32"
                      height="32"
                      viewBox="0 0 32 32"
                      fill="none"
                    >
                      <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M14.0001 10.9944L14.0001 10.9885L8.33939 10.9884L13.7693 9.02633L13.7688 9.02471C13.8727 8.9985 13.9804 8.98917 14.0875 8.99715C14.1016 8.99821 14.1157 8.99956 14.1298 9.00122L14.13 9.00125C14.2771 9.01857 14.4184 9.06835 14.5439 9.14699L14.5439 9.147C14.6694 9.22565 14.7759 9.33119 14.8556 9.456L14.8557 9.4562C14.9354 9.58102 14.9864 9.72199 15.0049 9.86892L15.005 9.8692C15.0235 10.0162 15.0092 10.1655 14.963 10.3062L14.963 10.3063C14.9168 10.4471 14.8398 10.5759 14.7378 10.6833L14.7377 10.6834C14.6356 10.7908 14.511 10.8742 14.3728 10.9275L14.3726 10.9276C14.3596 10.9326 14.3465 10.9373 14.3333 10.9418C14.226 10.9781 14.1133 10.9958 14.0001 10.9944ZM4 10.4296V12.9885L13.9796 12.9886C14.3586 12.9929 14.7355 12.9251 15.0903 12.7883L15.0905 12.7882C15.3605 12.684 15.6132 12.5415 15.8412 12.3657C15.9625 12.272 16.0768 12.169 16.183 12.0573L16.1831 12.0572C16.4886 11.7355 16.7189 11.3501 16.8573 10.9285L16.8573 10.9284C16.9956 10.5069 17.0386 10.0599 16.9831 9.61975L16.9831 9.61947C16.9275 9.1793 16.7749 8.75698 16.5362 8.38303L16.5361 8.38283C16.2974 8.00884 15.9785 7.6926 15.6026 7.45699L15.6026 7.45698C15.472 7.3751 15.3356 7.30367 15.1947 7.24314C14.9302 7.12949 14.65 7.05427 14.3625 7.02047L14.3623 7.02045C13.934 6.97012 13.5001 7.01297 13.0901 7.14589L13.0898 7.14504L13.0591 7.15612L13.0555 7.15734L13.0551 7.15748L13.0551 7.15757L4 10.4296ZM4 18.998V21.0525L17.2058 25.7506L17.2057 25.751C17.6836 25.9417 18.1977 26.0246 18.7113 25.9938C18.9088 25.982 19.1043 25.9534 19.2959 25.9088C19.6026 25.8373 19.8991 25.7245 20.1771 25.5728C20.6288 25.3264 21.0206 24.9833 21.3246 24.568C21.6286 24.1527 21.8372 23.6755 21.9357 23.1703C22.0342 22.6652 22.0201 22.1445 21.8943 21.6454C21.7686 21.1463 21.5344 20.6811 21.2083 20.283C21.0076 20.0379 20.7752 19.8219 20.5178 19.6404C20.357 19.527 20.1866 19.4271 20.008 19.3419C19.5443 19.1207 19.0376 19.0043 18.5239 19.0011V18.9981L4 18.998ZM18.5103 20.9983L9.8151 20.9982L17.9842 23.9045L17.9835 23.9065C18.1776 23.9782 18.3847 24.0089 18.5916 23.9964C18.8115 23.9833 19.0258 23.9217 19.2193 23.8162C19.4127 23.7106 19.5805 23.5637 19.7106 23.3859C19.8408 23.2081 19.9302 23.0037 19.9723 22.7874C20.0145 22.571 20.0085 22.3481 19.9546 22.1344C19.9008 21.9206 19.8005 21.7214 19.6608 21.5509C19.5212 21.3804 19.3457 21.2428 19.1468 21.1479C18.9483 21.0532 18.7312 21.0034 18.5112 21.002L18.5103 21.002L18.5103 21.0016L18.5103 20.9983ZM23.018 11.2481L23.0172 11.2486L22.0336 9.50716L22.0325 9.50515L22.0345 9.50404C22.567 9.2035 23.1613 9.02907 23.7718 8.99417C23.8603 8.98911 23.9489 8.987 24.0373 8.98783C24.559 8.99269 25.0757 9.09965 25.5579 9.3036C26.1218 9.54211 26.6234 9.90691 27.0241 10.3699C27.4248 10.8329 27.7139 11.3817 27.8692 11.974C28.0245 12.5664 28.0417 13.1865 27.9197 13.7866C27.7976 14.3867 27.5395 14.9508 27.1651 15.4353C26.8451 15.8497 26.4474 16.1964 25.9952 16.4568C25.9185 16.5009 25.8403 16.5425 25.7606 16.5816C25.2108 16.8512 24.6066 16.9909 23.9944 16.99V16.9897H4V14.9897H23.9972L23.9972 14.9876C24.303 14.988 24.6049 14.9182 24.8795 14.7836C25.1541 14.6489 25.3941 14.453 25.5811 14.2109C25.7681 13.9689 25.897 13.6871 25.958 13.3874C26.019 13.0876 26.0104 12.7778 25.9328 12.4819C25.8552 12.186 25.7108 11.9119 25.5106 11.6806C25.3105 11.4493 25.0599 11.2671 24.7782 11.1479C24.4966 11.0288 24.1913 10.9759 23.886 10.9934C23.581 11.0108 23.2841 11.098 23.018 11.2481Z"
                        fill="white"
                      />
                    </svg>
                  </p>
                </li>
              </ul>
            </div>
            <div className="flex flex-col gap-2 mt-4 ">
              <h2 className="text-start uppercase text-xl mt-4">forecast</h2>
              <ul className="flex flex-col gap-2 list-none mt-4">
                <li className="flex justify-between mt-2">
                  <p className="flex items-start gap-4">
                    <img
                      src={weatherData?.forecast[0]?.icon}
                      alt="forecast icon"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="flex items-start flex-col gap-2">
                      <span className="text-xl text-white">
                        {weatherData?.forecast[0]?.time}
                      </span>
                      <span className="text-lg text-gray-400">
                        {weatherData?.forecast[0]?.description}
                      </span>
                    </span>
                  </p>
                  <span className="font-bold text-lg text-white">
                    {weatherData?.forecast[0]?.temp || "-"}°C
                  </span>
                </li>
                <li className="flex justify-between mt-2">
                  <p className="flex items-center gap-4">
                    <img
                      src={weatherData?.forecast[1]?.icon}
                      alt="forecast icon"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="flex items-start flex-col gap-2">
                      <span className="text-xl text-white">
                        {weatherData?.forecast[1]?.time}
                      </span>
                      <span className="text-lg text-gray-400">
                        {weatherData?.forecast[1]?.description}
                      </span>
                    </span>
                  </p>
                  <span className="font-bold text-lg text-white">
                    {weatherData?.forecast[1]?.temp || "-"}°C
                  </span>
                </li>
                <li className="flex justify-between mt-2">
                  <p className="flex items-center gap-4">
                    <img
                      src={weatherData?.forecast[2]?.icon}
                      alt="forecast icon"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="flex items-start flex-col gap-2">
                      <span className="text-xl text-white">
                        {weatherData?.forecast[2]?.time}
                      </span>
                      <span className="text-lg text-gray-400">
                        {weatherData?.forecast[2]?.description}
                      </span>
                    </span>
                  </p>
                  <span className="font-bold text-lg text-white">
                    {weatherData?.forecast[2]?.temp || "-"}°C
                  </span>
                </li>
                <li className="flex justify-between mt-2">
                  <p className="flex items-center gap-4">
                    <img
                      src={weatherData?.forecast[3]?.icon}
                      alt="forecast icon"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="flex items-start flex-col gap-2">
                      <span className="text-xl text-white">
                        {weatherData?.forecast[3]?.time}
                      </span>
                      <span className="text-lg text-gray-400">
                        {weatherData?.forecast[3]?.description}
                      </span>
                    </span>
                  </p>
                  <span className="font-bold text-lg text-white">
                    {weatherData?.forecast[3]?.temp || "-"}°C
                  </span>
                </li>
                <li className="flex justify-between mt-2">
                  <p className="flex items-start gap-4">
                    <img
                      src={weatherData?.forecast[4]?.icon}
                      alt="forecast icon"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="flex items-start flex-col gap-2">
                      <span className="text-xl text-white">
                        {weatherData?.forecast[4]?.time}
                      </span>
                      <span className="text-lg text-gray-400">
                        {weatherData?.forecast[4]?.description}
                      </span>
                    </span>
                  </p>
                  <span className="font-bold text-lg text-white">
                    {weatherData?.forecast[4]?.temp || "-"}°C
                  </span>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
      <div className="flex justify-center items-center flex-col gap-1 mt-10 md:fixed md:bottom-2 md:ml-8 h-64">
        <h1 className="text-xl md:text-[4rem] text-[4rem] text-white font-bold">
          {weatherData?.current.temp}°
        </h1>
        <div className="flex items-center gap-4">
          <div className=" flex flex-col gap-2">
            <h2 className="text-3xl md:text-[4rem] text-white font-bold">
              {weatherData?.cityName}
            </h2>
            <p className="text-white text-lg font-semibold">
              {weatherData?.current?.time || "-"}
            </p>
          </div>
          <img
            src={weatherData?.current?.icon}
            style={{ width: "80px", height: "80px", display: "block" }}
            alt=""
          />
        </div>
      </div>
    </div>
  );
}
