const apiKey = "0871882cdcff220744d52143ed77ced5";

// Elements
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");

// Search by button
searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city name.");
        return;
    }

    getWeather(city);
});

// Search by Enter key
cityInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        searchBtn.click();
    }
});

// Load last searched city
window.onload = () => {
    const lastCity = localStorage.getItem("lastCity");

    if (lastCity) {
        getWeather(lastCity);
    }
};

// Current Location
locationBtn.addEventListener("click", () => {

    if (!navigator.geolocation) {
        alert("Geolocation is not supported by your browser.");
        return;
    }

    navigator.geolocation.getCurrentPosition(

        (position) => {

            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            getWeatherByLocation(lat, lon);

        },

        () => {
            alert("Unable to get your location.");
        }

    );

});

// Search by City
async function getWeather(city) {

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        document.getElementById("weather").style.display = "block";
        document.getElementById("cityName").textContent = "Loading...";
        document.getElementById("temp").textContent = "";
        document.getElementById("condition").textContent = "";
        document.getElementById("humidity").textContent = "";
        document.getElementById("wind").textContent = "";
        document.getElementById("weatherIcon").src = "";

        const response = await fetch(url);
        const data = await response.json();

        if (data.cod != 200) {
            alert("City not found.");
            document.getElementById("weather").style.display = "none";
            return;
        }

        displayWeather(data);

        localStorage.setItem("lastCity", data.name);

        cityInput.value = "";

    } catch (error) {

        console.error(error);
        alert("Something went wrong.");

    }

}

// Search by Location
async function getWeatherByLocation(lat, lon) {

    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

    try {

        document.getElementById("weather").style.display = "block";
        document.getElementById("cityName").textContent = "Loading...";

        const response = await fetch(url);
        const data = await response.json();

        if (data.cod != 200) {
            alert("Unable to fetch weather.");
            return;
        }

        displayWeather(data);

        localStorage.setItem("lastCity", data.name);

    } catch (error) {

        console.error(error);
        alert("Something went wrong.");

    }

}

// Display Weather
function displayWeather(data) {

    document.getElementById("weather").style.display = "block";

    document.getElementById("cityName").textContent = data.name;

    document.getElementById("temp").textContent =
        `${Math.round(data.main.temp)}°C`;

    document.getElementById("condition").textContent =
        `Condition: ${data.weather[0].description}`;

    document.getElementById("humidity").textContent =
        `Humidity: ${data.main.humidity}%`;

    document.getElementById("wind").textContent =
        `Wind Speed: ${data.wind.speed} m/s`;

    document.getElementById("weatherIcon").src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

    document.getElementById("weatherIcon").alt =
        data.weather[0].description;

}