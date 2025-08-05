
/*

< 1. Components >
Components : 리엑트를 구성하는 요소
- JS의 함수, OOP의 클래스들과 유사하다
- 리엑트 컴포턴트들은 Props를 입력받아 그에 맞는 React element를 반환한다
- [ 주요 특징 ]
    - 모든 React 컴포넌트는 그들의 Props에 관해 Pure 함수처럼 동작한다
    (즉, Props를 직접 바꿀 수 없고, 동일한 Props를 입력받으면 항상 동일한 결과를 반환한다)
    - 컴포넌트의 이름은 항상 대문자로 시작해야 한다!!!
        (소문자로 시작하면 HTML 태그로 인식된다)

- [ 컴포넌트의 종류 ]
    - 1. 함수형 컴포넌트 (Function Component)
        fucntion Welcome(props) {
            return <h1>안녕하세요, {props.name}님!</h1>;
        }
    - 2. 클래스형 컴포넌트 (Class Component)
        class Welcome extends React.Component {
            render() {
                return <h1>안녕하세요, {this.props.name}님!</h1>;
            }
        }

- [ 컴포넌트 렌더링 ]
    예제 : 
    function Welcome(props) {
        return <h1>안녕하세요, {props.name}님!</h1>;
    }
    const element = <Welcome name="소플" />;
    ReactDOM.render(
        element,
        document.getElementById('root')
    );

< 2. Props >
Props : 컴포넌트에 전달되는 입력값
- React Component의 속성들을 의미
- 주요 특징
    - Read only : 컴포넌트 내부에서 변경할 수 없다 (값을 바꿀 수 없다.)


// 비유 //
Component -> 붕어빵 틀
Props -> 붕어빵 재료
Element -> 붕어빵

팥(Prop) -> 붕어빵 틀(Component) -> 팥붕어빵(Element) 

< 3. 컴포넌트 합성 >
- 컴포넌트는 다른 컴포넌트를 포함할 수 있다
ex : 
function Welcom(props) {
    return ( <h1>안녕하세요, {props.name}님!</h1> );
}
function WelcomDiv(props) {
    return (
        <div>
            <Welcom name="Mike" />
            <Welcom name="Steeve" />
            <Welcom name="Jane" />
        </div>
    );
}
ReactDOM.render(
    <WelcomDiv />,
    document.getElementById('root')
);
- 위 예제의 경우 WelcomDiv 컴포넌트는 Welcom 컴포넌트를 3번 호출하여 각각 다른 이름을 전달한다.

<4. 컴포넌트 추출 >
- 컴포넌트를 쪼개 나누는 것
- 컴포넌트 재사용성 향상

*/


import React from 'react';
import ReactDOM from 'react-dom/client';

const style = {
    wrapper : {
        margin: 8,
        padding: 8,
        display : 'flex',
        flexDirection: 'row',
        border : '1px solid gray',
        borderRadius: 16,
    },
    imageContainer : {},
    image : {
        width : 50,
        height : 50,
        borderRadius: 25,
    },
    contentContainer : {
        marginLeft: 8,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
    },
    nameText : {
        color : "black",
        fontSize: 16,
        fontWeight: 'bold',
    },
    commentText: {
        color : "black",
        fontSize:14,
    }
}

function Comment(props) {
    return (
        <div style = {style.wrapper}>
            <div style = {style.imageContainer}>
                <img 
                    src = 'Isidor.jpeg'
                    style = {style.image}/>
            </div>
            <div style = {style.contentContainer}>
                <span style = {style.nameText}>{props.name}</span>
                <span style = {style.commentText}>
                    {props.comment}
                </span>
            </div>
        </div>
    )
}

export default Comment;
