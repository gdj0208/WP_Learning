import React, {useState, useEffect} from "react";

/*
Dom의 Event
<button onClick="activate()"> Activate </button> 

리엑트의 Event
<button onClick={activate}> Activate </button> 
*/

// 클래스 컴포넌트의 이벤트 처리 방법
/*
class Toggle extends React.Component {
    constructor(props) {
        super(props);
        this.state = { isToggleOn : true };

        // callback에서 `this`를 사용하기 위해서는 바인딩을 필수로 해야 한다.
        // JS에서는 함수들에 자동으로 클래스에 바운딩 되지 않는다
        this.handleClick = this.handleClick.bind(this);
    }

    handleClick() {
        this.setState(prevState => ({
            isToggleOn : !prevState.isToggleOn
        }));
    }

    render() {
        return(
            <button onClick={this.handleClick}>
                {this.state.isToggleOn ? "켜짐" : "꺼짐"}
            </button>
        );
    }
}
*/

// 함수 컴포넌트의 이벤트 처리
function Toggle(props) {
    const [isToggleOn, setIsToggle] = useState(true);

    function handleClick() {
        setIsToggle((isToggleOn) => !isToggleOn)
    }

    return (
        <button onClick={handleClick}> {isToggleOn ? "켜짐" : "꺼짐"} </button>
    );
}

/*
Argument : 함수에 전달되는 인자 (매개변수)

<button onClick={(event) => this.deleteItem(id, event)}>삭제</button>
<button onClick={this.deleteItem.bind(this, id)}삭제</button>
// 두 함수는 같다.
- 첫 Arguement : id
- 둘 Argument : event
*/

export default Toggle