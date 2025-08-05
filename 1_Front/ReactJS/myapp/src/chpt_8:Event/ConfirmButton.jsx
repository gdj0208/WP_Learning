import React, { useState, useEffect } from "react";

function ConfirmButton(props) {

    const [isConfirmed, setIsConfirm] = useState(false)

    function handleConfirm() {
        setIsConfirm((isConfirmed) => !isConfirmed)
    }

    return (
        <button
            onClick = {handleConfirm}
            disabled = {isConfirmed}
        >
            {isConfirmed ? "확인됨" : "확인하기"}
        </button>
    );
}

export default ConfirmButton;