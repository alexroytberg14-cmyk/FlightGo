'use strict';

// -----------------------------------------------------------------------------
// Функции для доработки или реализации
// -----------------------------------------------------------------------------

/**
 * 1.2.2 Задача «Осадки» — Функция для доработки "rainOrSnow"
 * Параметры функции:
 * -- temperature — число, хранит температуру
 */
function rainOrSnow(temperature) {
  if (temperature > 0) {
    return "Дождь";
  } else {
    return "Снег";
  }
}

/**
 * 1.2.3. Задача «Картинка» — Функция для доработки "pic"
 * Параметры функции:
 * -- description — строка, хранит описание погоды: 'Облачно', 'Дождь', 'Снег' или другое
 */
function pic(description) {
  let p = "☀️";
  if (description == "Облачно") {
    p = "☁️";
  } else if (description == "Дождь") {
    p = "🌧️"
  } else if (description == "Снег") {
    p = "❄️"
  }
  return p;
}

/**
 * 1.2.4. Задача «Рекомендация по одежде» / 2.1.4. Задача «Рекомендация по одежде 3» — Функция для создания "clothesRec"
 * Параметры функции:
 * -- temperature — число, температура в градусах Цельсия
 * -- element — HTML-элемент, в который нужно вывести текстовую подсказку
 */
// ---- Создай и реализуй функцию clothesRec на этой строчке
function clothesRec(temperature, element) {
  if (temperature <= -20) {
    element.innerText = "Одевайтесь в свой самый тёплый пуховик";
  }
  if (temperature > -20 && temperature <= -5) {
    element.innerText = "Наденьте под куртку свой любимый свитер";
  }
  if (temperature > -5 && temperature <= 10) {
    element.innerText = "В такую погоду будет очень комфортно в пальто";
  }
  if (temperature > 10 && temperature <= 18) {
    return "Время выгулять свою демисезонную куртку";
  }
  if (temperature > 18 && temperature <= 24) {
    element.innerText = "Наденьте футболку, а с собой возьмите кофту";
  }
  if (temperature > 24) {
    element.innerText = "В такую погоду комфортнее всего будет на пляже в плавках или купальнике";
  }
}
/**
 * 2.1.1. Задача «Ощущается как» — Функция для доработки "expectation"
 * Параметры функции:
 * -- temperature — число, температура в градусах Цельсия
 * -- wind — число, сила ветра в метрах в секунду
 * -- cond — строка, описание погоды: 'Облачно', 'Дождь', 'Снег' или другое
 */
function expectation(temperature, wind, cond) {
  // Напиши тело функции
}

/**
 * 2.1.2. Задача «Конвертер» — Функция для доработки "convertF"
 * Параметры функции:
 * -- a — число, температура в градусах Цельсия
 */
function convertF(a) {
  // Напиши тело функции
}

/**
 * 2.1.2. Задача «Конвертер» — Функция для доработки "convertC"
 * Параметры функции:
 * -- a — число, температура в градусах Фаренгейта
 */
// ---- Создай и реализуй функцию convertC на этой строчке

/**
 * 2.1.2. Задача «Конвертер» — Функция для доработки "converter"
 */
function converter() {
  // Напиши тело функции

  // 2.1.3. Задача «Конвертер 2»
  // Доработай реализацию функции "converter"
}

// -----------------------------------------------------------------------------
// Если все функции написаны правильно,
// код ниже будет работать корректно :)
// -----------------------------------------------------------------------------

if (description.innerText === 'Осадки') {
  description.innerText = rainOrSnow(Number(mainTemp.innerText)) || 'Осадки';
}

let picture = document.querySelector('.picture');
picture.innerText = pic(description.innerText) || '☀️';

let advice = document.querySelector('.advice');
clothesRec(Number(mainTemp.innerText), advice);

// -----------------------------------------------------------------------------
// Если все функции из дополнительных
// заданий написаны правильно, код ниже
// будет работать корректно :)
// -----------------------------------------------------------------------------

let expTemp = document.querySelector('#subTemp');
expTemp.innerText = expectation(
  Number(mainTemp.innerText),
  Number(windSpeed.innerText),
  description.innerText
);

let convertButton = document.querySelector('#convert');
convertButton.addEventListener('click', converter);


let isCelsius = true;
let mainTempC = 24;   
let subTempC = 22;    

let mainSpan = document.querySelector('#mainTemp');
let subSpan = document.querySelector('#subTemp');
let convertBtn = document.querySelector('#convert');
let adviceDiv = document.querySelector('.advice');

function updateTemperatures() {
    if (isCelsius) {
        mainSpan.textContent = mainTempC;
        subSpan.textContent = subTempC;
        convertBtn.textContent = 'F';
    } else {
        let mainF = Math.round(mainTempC * 9/5 + 32);
        let subF = Math.round(subTempC * 9/5 + 32);
        mainSpan.textContent = mainF;
        subSpan.textContent = subF;
        convertBtn.textContent = 'C';
    }
}

convertBtn.addEventListener('click', () => {
    isCelsius = !isCelsius;
    updateTemperatures();
    
    let adviceMsg = document.querySelector('.advice');
    if (!isCelsius) {
        adviceMsg.textContent = '☀️ За окном ' + Math.round(mainTempC * 9/5 + 32) + '°F — бери телефон с бравл старсом!';
    } else {
        adviceMsg.textContent = '☀️ За окном ' + mainTempC + '°C — играй в стэндофчик';
    }
});