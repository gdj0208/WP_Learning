
const myApiKey = "";

function onGeoOk(position) {
    // console.log(position);
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;
    // console.log(lat, lon);

    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${myApiKey}&units=metric`
    // console.log(url);

    fetch(url)
        .then(response => { response.json() })
        .then(data => {
            const weather = document.querySelector("#weather sapn:first-child");
            const city = document.querySelector("#weather sapn:last-child");
            
            city.innerText = data.name;
            weather.innerText = data.weather[0].main;
        });
}

function onGeoError() {
    alert("Can't find your geolcation!");
}

navigator.geolocation.getCurrentPosition(onGeoOk, onGeoError);