// 1. SELECT ELEMENTS
// These IDs must match your HTML exactly
const input = document.getElementById("cityInput");
const button = document.getElementById("getWeatherBtn");
const output = document.getElementById("result");

// 2. THE MAIN FUNCTION
async function checkWeather(cityName) {
    // We define the URL here so it uses the 'cityName' passed to the function
    const apiKey = "22b64f6e30584326978105922260901";
    const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${cityName}&aqi=no`;

    try {
        // A. Fetch the data from the internet
        const response = await fetch(url);
        const data = await response.json();

        // B. Check if the API returned an error (like "City not found")
        if (data.error) {
            output.innerHTML = `<p style="color: red;">Error: ${data.error.message}</p>`;
        } else {
            // C. Display ALL the data using innerHTML
            // We use backticks (`) to write multiple lines of HTML
            output.innerHTML = `
                <h2>${data.location.name}, ${data.location.country}</h2>
                <p style="color: gray;">Local Time: ${data.location.localtime}</p>
                
                <img src="${data.current.condition.icon}" alt="weather icon" width="64" height="64">
                
                <h3>${data.current.condition.text}</h3>
                
                <hr> <div style="text-align: left; display: inline-block;">
                    <p><b>🌡️ Temperature:</b> ${data.current.temp_c}°C</p>
                    <p><b>🤔 Feels Like:</b> ${data.current.feelslike_c}°C</p>
                    <p><b>💧 Humidity:</b> ${data.current.humidity}%</p>
                    <p><b>💨 Wind Speed:</b> ${data.current.wind_kph} kph</p>
                    <p><b>🧭 Wind Dir:</b> ${data.current.wind_dir}</p>
                    <p><b>☀️ UV Index:</b> ${data.current.uv}</p>
                    <p><b>👀 Visibility:</b> ${data.current.vis_km} km</p>
                </div>
            `;
        }

    } catch (error) {
        // This catches network errors (like no internet)
        console.log(error);
        output.innerText = "Something went wrong. Check your internet connection.";
    }
}

// 3. THE TRIGGER
// We listen for a click, grab the text, and call the function
button.addEventListener("click", () => {
    const city = input.value;
    
    // Safety check: Don't search if the box is empty
    if (city === "") {
        alert("Please enter a city name first!");
        return; 
    }
else{
    checkWeather(city);
}
});