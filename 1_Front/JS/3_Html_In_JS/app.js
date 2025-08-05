
/* <1. 요소들 불러오기 > */ 
//let title = document.getElementById("title");
//console.dir(title);

// title 내용을 My First JavaScript -> Hello World!로 변경
//title.innerHTML = "Hello World!";


//const hellos = document.getElementsByClassName("hello");
//console.log(hellos);

const title = document.querySelector("h1");
console.log(title);

//const hello = document.querySelectorAll(".hello p");
//console.log(hello);



/* <2. 이벤트 리스너 추가 > */
function handleTitleClick() {
    title.innerText = "Mouse clicked!";
    console.log("title clicked");
    title.style.color = "blue";
}

function handleMouseEnter() {
    title.innerText = "Mouse is here!";
    console.log("mouse entered");
    title.style.color = "red";
}

function handleMouseLeave() {
    title.innerText = "Mouse has gone!";
    console.log("mouse left");
    title.style.color = "black";
}

title.onclick = handleTitleClick;   // 이런 방법으로도 추가할 수 있으나, title.removeEventListener를 사용할 수 없어서 선호하지는 않음
title.addEventListener("mouseenter", handleMouseEnter);
title.addEventListener("mouseleave", handleMouseLeave)



function handleWindowResize() {
    document.body.style.backgroundColor = "tomato";
    console.log("window resized");
}
function handleWindowCopy() {
    alert("copied!");
    console.log("window copied");
}

window.addEventListener("resize", handleWindowResize);
window.addEventListener("copy", handleWindowCopy);