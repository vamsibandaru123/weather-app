document.getElementById("btn").addEventListener("click", getWeather);

async function getWeather() {
    const city = document.getElementById("city").value;

    if (city === "") {
        document.getElementById("result").innerHTML = "Please enter a city";
        return;
    }

    const apiKey = "830f6ae26aff2d506ae0e26d70cf47d7";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod != 200) {
            document.getElementById("result").innerHTML = "City not found";
            return;
        }

        const temp = data.main.temp;
        const weather = data.weather[0].main;
        const humidity = data.main.humidity;
        const icon = data.weather[0].icon;

        document.getElementById("result").innerHTML = `
            <h2>${data.name}</h2>
            <img src="https://openweathermap.org/img/wn/${icon}@2x.png">
            <p><b>${temp}°C</b></p>
            <p>${weather}</p>
            <p>Humidity: ${humidity}%</p>
        `;

    } catch (error) {
        document.getElementById("result").innerHTML = "Error fetching data";
    }
}