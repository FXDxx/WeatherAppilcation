const GEO_LOCATION_URL = "http://api.openweathermap.org/geo/1.0/direct?q=Lahore,PK&limit=1&appid={API-key}";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather?lat=31.5656822&lon=74.3141829&appid={API-key}f&units=metric";



btn = document.querySelector("button");



// to get lat and long
btn.addEventListener("click",async ()=>{
  text = document.querySelector("#input-text").value;
  let city = cities[text];
  if (city){
    let get_long_and_lat = `http://api.openweathermap.org/geo/1.0/direct?q=${city},PK&limit=1&appid={API-key}`;
    
    try{
      let response = await fetch(get_long_and_lat);
      let data = await response.json();
      //Use lat and long to get related data
      let get_all_data = `https://api.openweathermap.org/data/2.5/weather?lat=${data[0].lat}&lon=${data[0].lon}&appid={API-key}&units=metric`;
      try{
        let response2 = await fetch(get_all_data);
        let all_data = await response2.json();

        console.log(all_data);

        show_tempreture(all_data);
        show_description(all_data);
        show_feels_like(all_data);
        show_precipitation_value(all_data);
        show_visibility(all_data);
        show_pressure(all_data);
        show_wind_speed(all_data);
      }catch (error){
        console.error(err);
      }
    }catch (error){
      console.error(err);
    }
  }else{
    console.log("City not found");
  }
  

}

);
const show_tempreture = (all_data)=>{
    let tempreture = document.querySelector("#Tempreture");
    let temp = all_data.main.temp; 
    tempreture.innerText = `${temp}C`;
    console.log(tempreture.innerText);
  }

const show_description = (all_data)=>{
  let description_of_day = document.querySelector("#description-day");
  let description = all_data.weather[0].description;
  description_of_day.innerText = `${description}`;
  console.log(description_of_day.innerText);
}

const show_feels_like = (all_data)=>{
  let feels_like = document.querySelector("#feel-like");
  let feels_like_description = document.querySelector("#feels_like-description");
  let feel_like = all_data.main.feels_like;
  feels_like.innerText = `${feel_like}`;
  console.log(feels_like.innerText);
  if(feels_like.innerText < "30" || feels_like.innerText < 30){
    feels_like_description.innerText = "Cool isn't it?";
  }else{
    feels_like_description.innerText = "Humidity is making it feel warmer";
  }
}

const show_precipitation_value = (all_data)=>{
  let prep_value = document.querySelector("#precipitation-value");
  let p_val = all_data.main.humidity;
  prep_value.innerText = `${p_val}%`;
  console.log(prep_value.innerText);
}

const show_visibility = (all_data)=>{
  let visibility_val = document.querySelector("#visibility-value");
  let v_val = all_data.visibility/1000;
  visibility_val.innerText = `${v_val}km`;
  console.log(visibility_val.innerText);
}

const show_pressure = (all_data)=>{
  let pressure = document.querySelector("#atm-pressure");
  let pressure_val = all_data.main.pressure;
  pressure.innerText = `${pressure_val} hPa`;
  console.log(pressure.innerText);
}
const show_wind_speed = (all_data)=>{
  let wind = document.querySelector("#wind-value");
  let wind_val = all_data.wind.speed;
  wind.innerText = `${wind_val}`;
  console.log(wind.innerText);
}




































//Added rain background
document.addEventListener("DOMContentLoaded", function() {
  var canvas = document.getElementById("canvas");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  if (canvas.getContext) {
    var ctx = canvas.getContext('2d');
    var w = canvas.width;
    var h = canvas.height;
    ctx.strokeStyle = 'rgba(174,194,224,0.5)';
    ctx.lineWidth = 1;
    ctx.lineCap = 'round';
    
    var init = [];
    var maxParts = 1000;
    for (var a = 0; a < maxParts; a++) {
      init.push({
        x: Math.random() * w,
        y: Math.random() * h,
        l: Math.random() * 1,
        xs: -4 + Math.random() * 4 + 2,
        ys: Math.random() * 10 + 10
      });
    }
    
    var particles = [];
    for (var b = 0; b < maxParts; b++) {
      particles[b] = init[b];
    }
    
    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (var c = 0; c < particles.length; c++) {
        var p = particles[c];
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + p.l * p.xs, p.y + p.l * p.ys);
        ctx.stroke();
      }
      move();
    }
    
    function move() {
      for (var b = 0; b < particles.length; b++) {
        var p = particles[b];
        p.x += p.xs;
        p.y += p.ys;
        if (p.x > w || p.y > h) {
          p.x = Math.random() * w;
          p.y = -20;
        }
      }
    }
    
    setInterval(draw, 30);
  }
});



