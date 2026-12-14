// import {useEffect ,useState } from "react"

// function useWeatherInfo(city){
//     const [data,setData] = useState(null)
//     useEffect(() => {
//         fetch(`http://api.weatherapi.com/v1/current.json?key=7853aae81f5a47d7b37133944261112&q=${city}&aqi=yes`)
//         .then((res) => res.json())
//         .then((res) => setData(res[city]))
//         console.log(data);

//     } ,[city])
//     console.log(data);
//     return data
// }
// export default useWeatherInfo;


import { useEffect, useState } from "react";

function useWeatherInfo(city) {
  const [data, setData] = useState(null);

  useEffect(() => {
    if (!city) return;

    fetch(`http://api.weatherapi.com/v1/current.json?key=7853aae81f5a47d7b37133944261112&q=${city}&aqi=yes`)
      .then((res) => res.json())
      .then((res) => {
        setData(res);
      })
      .catch((error) => console.log(error));

  }, [city]);

  return data;
}

export default useWeatherInfo;
