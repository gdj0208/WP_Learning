
import React, {useState} from "react";

/*
Shared State : 하나의 데이터를 여러개의 컴포넌트에서 참조하는 방법
    - 하위 컴포넌트에서 공통적으로 사용하는 데이터를 부모 컴포넌트를 활용해 사용

Lifting State Up : 하위 컴포넌트의 State를 상위 컴포넌트의 State에게 주는 것
*/

// 섭씨, 화씨 여부
const scaleNames = {
    c : "섭씨",
    f : "화씨"
};


// 기본적인 온도 설정
function Calculator_Basic(props) {
    const [temperature, setTemperature] = useState('');

    function handleChange(event) { setTemperature(event.target.value); }

    return (
        <fieldset>
            <legend>섭씨 온도를 입력하세요 : </legend>
            <input
                value={temperature}
                onChange={handleChange} />
            <BoilingVerdic celsius={parseFloat(temperature)} />
        </fieldset>
    );
}


// 메인 코드
function Calculator_Advanced(props) {
    const [temperature, setTemperature] = useState('');
    const [scale, setScale] = useState('c');

    function handleCelsiusChange(temperature) {
        setTemperature(temperature);
        setScale('c');
    }
    function handleFahrenheitChange(temperature) {
        setTemperature(temperature);
        setScale('f');
    }

    const celsius = scale === 'f' ? tryConvert(temperature, toCelsius) : temperature;
    const fahrenheight = scale === 'c' ? tryConvert(temperature, toFahrenheit) : temperature;

    return (
        <div>
            <TemperatureInput 
                scale="c" 
                temperature={celsius} 
                onTemperatureChange={handleCelsiusChange}/>
            <TemperatureInput 
                scale="f"
                temperature={fahrenheight}
                onTemperatureChange={handleFahrenheitChange}
                />
            <BoilingVerdic celsius={parseFloat(celsius)} />
        </div>
    );
}

function TemperatureInput(props) {
    const [temperature, setTemperature] = useState('');

    // 변경 전 : 
    // function handleChange(event) { setTemperature(event.target.value); }

    // 변경 후 :
    function handleChange(event) { props.onTemperatureChange(event.target.value); }

    return (
        <fieldset>
            <legend>
                섭씨 온도를 입력하세요(단위 : {scaleNames[props.scale]}) : 
            </legend>
            <input
                value={props.temperature /* 변경 전 : temperature*/}
                onChange={handleChange} />
            <BoilingVerdic celsius={parseFloat(temperature)} />
        </fieldset>
    );
}


function toCelsius(fahrenheight) { return (fahrenheight-32) *5 / 9; }
function toFahrenheit(celsius) { return (celsius *9/5) + 32; }

function tryConvert(temperature, convert) {
    const input = parseFloat(temperature)
    if(Number.isNaN(input)) { return ''; }

    const output = convert(input)
    const rounded = Math.round(output * 1000) / 1000;

    return rounded.toString();
}



// 끓는지 여부 식별
function BoilingVerdic(props) {
    if (props.celsius >= 100 ) { return <p>물이 끓습니다.</p> }
    else { return <p>물이 끓지 않습니다.</p> }
}

export default Calculator_Advanced;