
import React from 'react';
import ReactDOM from 'react-dom/client';

/*
- Elements : 리엑트 app을 구성하는 가장 작은 블록들
const element = <h1>Hello, world!</h1>;
    - Elements는 리엑트가 렌더링할 수 있는 객체
    

1. Dom Element vs React Element
    - Dom Element : HTML Element를 의미
        - 브라우저 DOM에 존재하는 Element

    - React Element : 리엑트가 사용하는 Element로, 리엑트가 렌더링할 수 있는 객체
        - 가상 DOM에 존재하는 Element
        - JS 객체 형태로 존재
        - Elements는 변경 불가능한 객체로, 한번 생성되면 변경할 수 없다. (immutable)
            생성 후에는 children, attributtes를 바꿀 수 없다. (생성 전에는 바꿀 수 있다.)

2. 렌더링
    - ReactDOM.render()를 사용하여, React Element를 실제 DOM에 렌더링한다.
    ex) 
    const element = <h1>Hello, world!</h1>;
    ReactDOM.render(element, document.getElementById('root'));

    
*/

function Button(props) {
    // props : 컴포넌트에 전달되는 속성
    // props는 읽기 전용이며, 변경할 수 없다.
    return (
        <button className={`bg-${props.color}`}>
            <b>
                {props.children}
            </b>
        </button>
    );
}

function ConfirmDialog(props) {
    return (
        <div>
            <p>내용을 확인하셨으면 확인 버튼을 눌러주세요.</p>
            <Button color='green'>확인</Button>
        </div>
    )
}

function Clock() {
    const time = new Date();
    const date = 
        String(time.getHours()).padStart(2, "0") + '시 ' +
        String(time.getMinutes()).padStart(2, "0") + '분 ' +
        String(time.getSeconds()).padStart(2, "0") + '초';

    const element = (
        <div>
            <h1>hello, react!</h1>
            <h2>현재 시간 : {new Date().toLocaleDateString()}</h2>
            <p>{date}</p>
        </div>
    )

    return element;
}
export default Clock;
