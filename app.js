'use strict';

let cnt = 0;

let elem2 = document.querySelectorAll(".like");
for (let i = 0; i < elem2.length; i++) {
    elem2[i].addEventListener('click', function(event) {
        elem2[i].classList.toggle("liked");
        if (elem2[i].classList.contains("liked")) {
            cnt += 1;
        } else {
            cnt -= 1;
        }
        console.log("пользователь лайкнул рецептов: " + cnt);
    });
}

let elem3 = document.querySelector("#fullname");
let elem4 = document.querySelector("#email");
let elem5 = document.querySelector("#password");
let elem6 = document.querySelector(".register-btn");

if (elem6) {
    elem6.addEventListener('click', function(event) {
        let data = {
            login: elem3.value,  
            email: elem4.value,
            password: elem5.value
        };

        fetch('http://web4.informatics.ru:82/api/netcity-play', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })
        .then(function(response) {
            if (response.status === 201) {
                console.log("Данные успешно отправлены!");
                return response.json();
            } else {
                console.log("Ошибка! Код: " + response.status);
            }
        })
        .then(function(data) {
            console.log(data);
        })
        .catch(function(error) {
            console.log("Ошибка соединения!");
        });
    });
}
let elem = document.querySelectorAll(".btn")
for (let i = 0; i < elem.length; i++) {
 elem[i].addEventListener('click', function(event) { 
    elem[i].innerText = "Подписки";
    elem[i].classList.toggle("g")

});
}

