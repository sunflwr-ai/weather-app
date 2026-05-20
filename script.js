function showWeather(){

    const city = document.getElementById("cityInput").value;

    document.getElementById("city").innerHTML = city;

    const temps = [22,25,28,30,18];
    const humidity = [60,70,80,50];
    const wind = [10,15,20,8];

    document.getElementById("temp").innerHTML =
        temps[Math.floor(Math.random()*temps.length)] + "°C";

    document.getElementById("humidity").innerHTML =
        humidity[Math.floor(Math.random()*humidity.length)] + "%";

    document.getElementById("wind").innerHTML =
        wind[Math.floor(Math.random()*wind.length)] + " km/h";

    const icons = ["☀️","☁️","🌧️","⛈️","❄️"];

    document.getElementById("icon").innerHTML =
        icons[Math.floor(Math.random()*icons.length)];
}