import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css";
import { useState } from 'react';

export default function SearchBox({ updateInfo }) {
    let [city, setcity] = useState("");
    let[error,seterror]=useState(false);

    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "b6aac62c8799ed1d04bb76a154e3b00a";

    const getWeatherInfo = async () => {
      try{  let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        let jsonResponse = await response.json();

        let result = {
            city: jsonResponse.name,
            temp: jsonResponse.main.temp,
            tempMin: jsonResponse.main.temp_min,
            tempMax: jsonResponse.main.temp_max,
            humidity: jsonResponse.main.humidity,
            feelsLike: jsonResponse.main.feels_like,
            weather: jsonResponse.weather[0].description,
        };
        console.log(result);
        return result;
    }
        catch(err){
            seterror("no such place in our API");
        }
    };

    const handleChange = (evt) => {
        setcity(evt.target.value);
    };

    const handleSubmit = async (evt) => {
        evt.preventDefault();
        let info = await getWeatherInfo();
        updateInfo(info);
        setcity("");
    };

    return (
        <div className="SearchBox">
            <form onSubmit={handleSubmit}>
                <TextField
                    id="city"
                    label="City Name"
                    variant="outlined"
                    required
                    value={city}
                    onChange={handleChange}
                />
                <br /><br />
               
                <Button variant="contained" type="submit">Search</Button>
                <br></br>
                {error && <p>No such place exists</p>}
            </form>
        </div>
    );
}
