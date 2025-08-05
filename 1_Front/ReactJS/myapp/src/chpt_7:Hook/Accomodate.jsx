
import React, {useState, useEffect} from "react";
import useCounter from "./useCounter"

const MAX_COPACITY = 20;

function Accomdate(props) {
    const [isFull, setIsFull] = useState(false);
    const [count, increaseCount, decreaseCount] = useCounter(0);

    useEffect(() => {
        console.log("======================");
        console.log("useEffect() is called.");
        console.log(`isFull : ${isFull}`);
    });

    useEffect(() => {
        setIsFull(count >= MAX_COPACITY);
        console.log('Current count value : ${count}');
    }, [count]);

    return (
        <div sytle = {{padding : 16}}>
            <p> {`총 ${count}명 수용했습니다.`} </p>
            <button onClick={increaseCount} disabled={isFull}>입장</button>
            <button onClick={decreaseCount}>퇴장</button>

            {isFull && <p style={{color:"red"}}>정원이 가득 찾습니다.</p>}
        </div>
    );
};

/*
import React, { useState, useEffect } from "react";

const MAX_COPACITY = 10;

function useCount(init_val) {
    const [count, setCount] = useState(init_val)
    const increaseCount = () => {setCount((count) => (count+1));}
    const decreaseCount = () => {setCount((count) => (Math.max(count-1, 0)));}

    return [count, increaseCount, decreaseCount];
}

function Accomodate(props) {
    const [num, increaseCount, decreaseCount] = useCount(0);
    const [isFull, setIsFull] = useState(false);

    useEffect(() => setIsFull(num >= MAX_COPACITY))

    return(
        <div style={{padding : 16}}>
            <p>총 {num}명 수용했습니다.</p>
            <button onClick={increaseCount} disabled={isFull}>입장</button>
            <button onClick={decreaseCount}>퇴장</button>

            {isFull && <p style={{color:"red"}}>수용 한계입니다.</p>}
        </div>
    )
}
*/


export default Accomdate;

