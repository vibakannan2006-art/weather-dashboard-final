async function getWeather() {
    const city = document.getElementById("city").value.trim();
    const result = document.getElementById("result");

    if (city === "") {
        result.innerHTML = "<p>Please enter a city name.</p>";
        return;
    }

    result.innerHTML = "<p>Loading weather...</p>";

    try {
        const response = await fetch(`https://wttr.in/${city}?format=j1`);

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        const data = await response.json();
        const weather = data.current_condition[0];

        result.innerHTML = `
            <h2>${city}</h2>
            <p><strong>Temperature:</strong> ${weather.temp_C} °C</p>
            <p><strong>Humidity:</strong> ${weather.humidity}%</p>
            <p><strong>Wind Speed:</strong> ${weather.windspeedKmph} km/h</p>
            <p><strong>Condition:</strong> ${weather.weatherDesc[0].value}</p>
        `;
    } catch (error) {
        result.innerHTML = "<p>Unable to fetch weather data. Please try again.</p>";
    }
}