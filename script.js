async function getWeather() {

    const city = document.getElementById("cityInput").value;

    if(city === ""){
        alert("Please Enter City Name");
        return;
    }

    const url = `https://wttr.in/${city}?format=j1`;

    try {

        const response = await fetch(url);

        if(!response.ok){
            throw new Error("City not found");
        }

        const data = await response.json();

        document.getElementById("city").innerText = city;

        document.getElementById("temp").innerText =
        data.current_condition[0].temp_C;

        document.getElementById("humidity").innerText =
        data.current_condition[0].humidity;

        document.getElementById("wind").innerText =
        data.current_condition[0].windspeedKmph;

        document.getElementById("error").innerText = "";

    } catch(error){

        document.getElementById("error").innerText =
        "Unable to fetch weather data";

    }
}