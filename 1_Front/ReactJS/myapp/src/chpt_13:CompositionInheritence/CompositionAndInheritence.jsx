
import React, {useState} from "react";

/*
Composition : 
- 여러개의 컴포넌트를 합쳐서 새로운 컴포넌트를 이루는 것
*/

// - 조합 방법 : Containment
/*
[ Containment ] : ===========================================
    - 하위 컴포넌트를 포함하는 방법
    - 사이드바, 다이어로그와 같은 Box 형태 컴포넌트는 하위 컴포넌트를 미리 알 수 없다
    - props.children을 사용

//children.prop를 활용한 composition 예제
function FancyBorder(props) {
    return (
        <div className={'FancyBorder - ' + props.color}>{props.children}</div>
    );
}
function WelcomeDialog(props) {
    return (
        <FancyBorder color="blue">
            <h1 className="Dialog-title">어서오세요.</h1>
            <p className="Dialog-message">우리 사이트에 방문하신 것을 환영합니다!</p>
        </FancyBorder>
    );
}

// 복수의 childern 집합이 필요한 경우 -> 별도의 props를 적어 제공
function SplitPane(props) {
    return (
        <div className="SplitPane">
            <div className="SplitPane-left">{props.left}</div>
            <div className="SplitPane-right">{props.right}</div>
        </div>
    );
}
function Contacts(props) { return (<p>010-5579-2204</p>); }
function Chat(props) {return <p>Bombardillo Crocodillo!</p>}
function SplitDialog(props) {
    return (
        <SplitPane
            left={<Contacts/>}
            right = {<Chat/>}
        />
    );
}


[ Specialization ] : ===========================================
    - 범용적인 개념을 구별이 되게 구체화하는 것
    - Composition을 사용하여 Specialization을 구현
- 
*/
/*
function FancyBorder(props) {
    return (
        <div className={'FancyBorder - ' + props.color}>{props.children}</div>
    );
}
function Dialog(props) {
    return (
        <FancyBorder color="blue">
            <h1 className="Dialog-title">{props.title}</h1>
            <p className="Dialog-message">{props.message}</p>
        </FancyBorder>
    );
}
function WelocomeDialog(props) {
    return (
        <Dialog title="어서오세요" message="우리 사이트에 방문하신 것을 환영합니다."/>
    );
}
*/

// [ Containment와 Specialization 같이 사용하기 ] : =============
function FancyBorder(props) {
    return (
        <div className={'FancyBorder - ' + props.color}>{props.children}</div>
    );
}
function Dialog(props) {
    return (
        <FancyBorder color="blue">
            <h1 className="Dialog-title">{props.title}</h1>
            <p className="Dialog-message">{props.message}</p>
            {props.children}
        </FancyBorder>
    );
}
function SignUpDialog(props) {
    const [nickName, setNickName] = useState('');
    function handleChange(event) {setNickName(event.target.value)};
    function handleSignUp(event) { alert(`어서오세요! ${nickName}님!`); }
    
    return(
        <Dialog 
            title="화성 탐사 프로그램"
            message="닉네임을 입력하세요.">

            <input
                value={nickName}
                onChange={handleChange}
            ></input>
            <button onClick={handleSignUp}>가입하기</button>

        </Dialog>
    ); 
}

// [ 상속 ] : ==========================================
// 다른 컴포넌트로부터 상속을 받아서 새로운 컴포넌트 생성
// -> 비추 


export default SignUpDialog;