
/*
[ 조건부 렌더링 ]

예제 : 
function UserGreeting(props) { return(<h1>다시 오셨군요!</h1>); }
function GuestGreeting(props) { return(<h1>회원가입을 해주세요!</h1>); }
function Getting(props) {
    const isLoggedIn = props.isLoggedIn;

    if (isLoggedIn) { return <UserGreeting />; }
    else { return <GuestGreeting />; }
}



import React, {useState, useEffect} from "react";

function UserGreeting(props) { return(<h1>다시 오셨군요!</h1>); }
function GuestGreeting(props) { return(<h1>회원가입을 해주세요!</h1>); }
function Getting(props) {
    const isLoggedIn = props.isLoggedIn;

    if (isLoggedIn) { return <UserGreeting />; }
    else { return <GuestGreeting />; }
}


function LoginButton(props) {
    return (<button onClick = {props.onClick}>로그인</button>);
}
function LogoutButton(props) {
    return (<button onClick = {props.onClick}>로그아웃</button>);
}
function LoginControll(props) {
    const [isLoggedin, setLoggedIn] = useState(false);

    function handleLoginClick() { setLoggedIn(true); }
    function handleLogoutClick() { setLoggedIn(false); }

    let button;
    if (isLoggedin) { button = <button onClick={handleLogoutClick}>로그아웃 버튼</button>  }
    else { button = <button onClick={handleLoginClick}>로그인 버튼</button> }

    return(<div><Getting isLoggedIn={isLoggedin}/>{button}</div>); 
}

function TMP(props) {
    return <div><LoginControll /></div>
}

export default LoginControll
*/


import React, {useState, useEffect} from "react";

function UserGreeting(props) { return(<h1>다시 오셨군요!</h1>); }
function GuestGreeting(props) { return(<h1>회원가입을 해주세요!</h1>); }
function Getting(props) {
    const isLoggedIn = props.isLoggedIn;

    if (isLoggedIn) { return <UserGreeting />; }
    else { return <GuestGreeting />; }
}


function LoginButton(props) {
    return (<button onClick = {props.onClick}>로그인</button>);
}
function LogoutButton(props) {
    return (<button onClick = {props.onClick}>로그아웃</button>);
}
function LoginControll(props) {
    const [isLoggedin, setLoggedIn] = useState(false);

    function handleLoginClick() { setLoggedIn(true); }
    function handleLogoutClick() { setLoggedIn(false); }

    let button;
    if (isLoggedin) { button = <button onClick={handleLogoutClick}>로그아웃 버튼</button>  }
    else { button = <button onClick={handleLoginClick}>로그인 버튼</button> }

    return(<div><Getting isLoggedIn={isLoggedin}/>{button}</div>); 
}

function TMP(props) {
    return <div><LoginControll /></div>
}

export default LoginControll