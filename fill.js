'use strict';

let mainTemp = document.querySelector("#mainTemp");
let fcTemp = document.querySelectorAll(".forecast-temperature");
let windSpeed = document.querySelector("#windSpeed");
let description = document.querySelector(".description");

function rand(min, max) {
  return Math.floor(Math.random() * (max + 1 - min)) + min;
}

function randTemp() {
  mainTemp.innerText = rand(-30, 35);
  fcTemp[0].innerText = mainTemp.innerText - rand(15, 5);
  fcTemp[1].innerText = mainTemp.innerText - rand(5, 2);
  fcTemp[2].innerText = Number(mainTemp.innerText) + rand(0, 3);
  fcTemp[3].innerText = mainTemp.innerText - rand(4, 7);
}

function randForecast(a) {
  if (a == 1) {
    description.innerText = "Ясно";
  } else if (a == 2) {
    description.innerText = "Осадки";
  } else {
    description.innerText = "Облачно";
  }
}

randTemp();
windSpeed.innerText = rand(0, 7);
randForecast(rand(1, 3));
