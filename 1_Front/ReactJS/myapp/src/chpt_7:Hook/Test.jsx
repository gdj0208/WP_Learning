
import React, { useState, useEffect } from "react";

const Style = {
    Box : {
        padding : '3px',
        border : '3px',
        border : '1px solid gray'
    }
}

const chats = [
    {
        user : "Tralalero Tralala",
        comment : "lalalalalaalalalallalalala"
    },
    {
        user : "Bombardillo Crocodillo",
        comment : "bombaboobaboombaboombababa"
    },
    {
        user : "Brr Brr Phataphim",
        comment : "BrrBrrBrrBrrVrrVrVrrrrrrr"
    },
]

function Comments(props) {
    return(
        <div style = {Style.Box}>
            <h3>{props.user}</h3>
            <p>{props.comment}</p>
        </div>
    );
}

function Input(props) {
    return (
        <div>
            <input defaultValue={"userName"}></input>
            <input defaultValue={"comment"}></input>
            <button id = "Sender">Send</button>
        </div>
    );
}

function Accomodate(props) {
    return(
        <div>
            {chats.map((chat) => {
                return <Comments user = {chat.user} comment={chat.comment}/>
            })}
            <Input />
        </div>
    );
}

export default Accomodate
