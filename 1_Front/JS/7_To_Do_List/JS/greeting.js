// <1. Login Form>
const logInForm = document.querySelector("#login-form");
const logInButton = logInForm.querySelector("button");
const logInInput = logInForm.querySelector("input");

// <2. Greeting Section>
const greetingSection = document.querySelector("#greeting");
const welcomeMessage = greetingSection.querySelector("h1");
const logOutButton = greetingSection.querySelector("button");

let userName = localStorage.getItem("username");

// 로그인 버튼 클릭 핸들러
function handleLogIn(event) {
    event.preventDefault(); // 기본 form submit 방지
    const inputName = logInInput.value.trim();

    if (inputName === "") {
        alert("Please write your name");
        return;
    }

    if (inputName.length > 15) {
        alert("Your name is too long.");
        return;
    }

    userName = inputName;
    localStorage.setItem("username", userName);
    showGreeting();
}

// 로그아웃 버튼 클릭 핸들러
function handleLogOut() {
    localStorage.removeItem("username");
    userName = null;
    showLogInForm();
}

// 로그인 상태일 때 보여줄 화면
function showGreeting() {
    logInForm.classList.add("hidden");
    greetingSection.classList.remove("hidden");
    welcomeMessage.textContent = `Welcome, ${userName}!`;
}

// 로그아웃 상태일 때 보여줄 화면
function showLogInForm() {
    logInForm.classList.remove("hidden");
    greetingSection.classList.add("hidden");
    logInInput.value = "";
}

// 초기 상태 확인 및 이벤트 연결
function initialize() {
    if (userName) {
        showGreeting();
    } else {
        showLogInForm();
    }

    logInButton.addEventListener("click", handleLogIn);
    logOutButton.addEventListener("click", handleLogOut);
}

initialize();


// <3. 링크 클릭 방지 핸들러 예시>
/*
const myLink = document.querySelector("#mylink"); // "a" 태그에 id="mylink"라고 가정
function handleLinkClick(event) {
    event.preventDefault();
    console.log("Clicked!");
    alert("This link is not available yet.");
}
myLink.addEventListener("click", handleLinkClick);
*/