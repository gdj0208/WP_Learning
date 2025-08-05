
import React, {useState} from "react";

function ProfileCard(props) {
    return (<Card title="트랄라레로 트랄랄라" backgroundColor="magenta">
        <p>내 이름은 트랄라레로 트랄랄라</p>
        <p>네 머리를 퉁퉁퉁퉁퉁퉁퉁퉁퉁 깨부스</p>
    </Card>);
}

function Card(props) {
    const {title, backgroundColor, children} = props;

    return (
        <div
            sytle ={{
                margin : 8,
                padding : 8,
                borderRadius : 8,
                boxShadow : "0px 0px 4px grey",
                backgroundColor : backgroundColor || "white",
            }}
        >
            {title && <h1>{title}</h1>}
            {children}

        </div>
    );
}

export default ProfileCard;