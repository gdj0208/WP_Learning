import React from "react";

/*
< 1. State >
State : 리엑트 컴포넌트의 변경 가능한 요소들
- [ 특징 ]
    - 렌더링, 데이터 흐름에 사용되는 값만 State에 포함시킬 것
    - State는 JS 객체이다

ex : 
class LikeButton extends React.Component {
    constructor(props) {
        super(props);

        this.state = { liked : false };
    }
}
- 클래스 컴포넌트 생성자를 통해 생성한다
- 함수 컴포넌트는 '훅'을 통해 생성한다 -> 차후 학습 예정

- [ 주의 ]
    - State는 직접 수정해서는 아니된다
ex :
    this.state = { name : "Tralalero Tralala" };    // 잘못된 사용법 
    this.setState({name : "Tralalero Tralala"});    // 올바른 사용법


< 2. Life Cycle >
- 리엑트 컴포넌트도 출생-사망에 이르는 생명주기가 존재한다.
- 즉 리엑트 커뮤포넌트는 계속 존재하는 것이 아닌, 시간의 흐름에 따라 생성되고, 업데이트 되다가 사라진다.
1. Mount (출생)
    1. 생성자 실행
    2. 컴포넌트 렌더링됨
    3. React Updates Dom
    4. componentDidMount()
2. Update (인생)
    1. 컴포넌트 렌더링됨
    2. React Updates Dom
    3. componentDidUpdate()
3. Unmount (사망)
    1. componentWillUnmount()
*/

const style = {
    wrapper : {
        margin : 8,
        padding : 8,
        display : "flex",
        flexDirection : "row",
        border : "1px solid grey",
        borderRadius : 16,
    },
    messageText : {
        color : "black",
        fonsSize : 16,
    }
};

class Notification extends React.Component {
    constructor(props) {
        super(props);
        this.state = {};
    }

    render() {
        return (
            <div style = {style.wrapper}>
                <span style = {style.messageText}>{this.props.message}</span>
            </div>
        )
    }
}

export default Notification;
