import {useEffect} from 'react'
const API_KEY = "27ef53c6f3064a12a867d3be213e206d"; 


const weatherHook = async(city) => {
    // try{
    //    const response = fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`)
    //    const data = (await response).json()
    //        return data

    // }catch(error){
    //   console.error("Error fetching weather data:", error);
    // }

}

export default weatherHook
