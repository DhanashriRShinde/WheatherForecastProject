import { useState } from "react";
import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";

export default function WeatherApp(){
    const [weatherInfo, setweatherInfo] = useState({
        city: "Nashik",
        feelsLike: 21.24,
        humidity: 38,
        temp: 21.99,
        tempMax: 21.99,
        tempMin: 21.99,
        weather: "clear sky",
    });
     let updateInfo=(newInfo)=>{
        setweatherInfo(newInfo);
     }
    return(
        <div style={{textAlign:'center'}}>
            <h2>WEATHER APP</h2>
            
            {}
            <SearchBox updateInfo={updateInfo} />

            <InfoBox info={weatherInfo}/>
        </div>
    )
}
