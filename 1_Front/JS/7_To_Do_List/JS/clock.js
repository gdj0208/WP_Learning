
/* < 1. clock 생성 > */
const clock = document.querySelector("h2#clock");

function sayHello() { 
    console.log("hello");
}

function changeTime() {
    const date = new Date();

    // padStart(n, "C") : 문자 길이가 n개 이하이면 앞에 "C"를 추가
    // padEnd와 같은 유사한 함수도 존재
    const hour = String(date.getHours()).padStart(2, "0");
    const min = String(date.getMinutes()).padStart(2, "0");
    const sec = String(date.getSeconds()).padStart(2, "0");

    clock.innerText = hour + " : " + min + " : " + sec;
}

/* <2. 특정 시간마다 반복 실행 방법 > */

setInterval(sayHello, 2000);    // 2000ms마다 sayHello() 실행
setTimeout(sayHello, 3000);     // setInterval과 유사

setInterval(changeTime, 1000);