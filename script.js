const input = document.querySelector("input");
const btn = document.querySelector("button");


async function getWeather(city) {
    let citydisplay = document.querySelector(".city");  // h3 for city
    let condition = document.querySelector(".condition");  // p for condituon
    let temp = document.querySelector(".temp");
    let humidity = document.querySelector(".humidity");
    let wind = document.querySelector(".wind");
    let weatherInfo = document.querySelector(".weather-info");
    let errorShow = document.querySelector(".error");


    try {
        let API = `68c55f08d058ad9073b5e8b3d778fe88`

        let rawdata = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API}`);

        if (!rawdata.ok) {
            throw new Error("City not found")
        }

        let data = await rawdata.json();

        console.log(data)

        errorShow.style.display = "none";
        weatherInfo.style.display = "block";
        citydisplay.innerHTML = data.name;
        condition.innerHTML = data.weather[0].main;
        temp.innerHTML = data.main.temp + "°C";
        humidity.innerHTML = data.main.humidity + "%";
        wind.innerHTML = (data.wind.speed * 3.6).toFixed(2) + " km/h";

    }

    catch (err) {
        errorShow.style.display = "block";
        weatherInfo.style.display = "none";
        console.log(err.message)
    }

}

btn.addEventListener("click", () => {

    let cityName = input.value.trim();
    let weatherInfo = document.querySelector(".weather-info");

    if (cityName === "") {
        alert("Please enter any city");
        weatherInfo.style.display = "none";
    }

    else {
        getWeather(cityName);

        input.value = "";
    }

});



