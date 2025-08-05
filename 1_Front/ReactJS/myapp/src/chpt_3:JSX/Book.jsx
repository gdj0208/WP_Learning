import React from "react";

/* === < 3강 - JSX > ================================================== */
//JSX : const element = <h1>Hello, world!</h1>;

const element1 = (<h1 className = "greeting">Hello world</h1>);
const element2 = React.createElement('h1', {className: 'greeting'}, 'Hello world');
/*
 위 둘은 같은 코드이나, 위의 것은 JSX를 사용한 것이고, 아래는 사용하지 않은 것이다.

 장점
  1. 가독성 향상 : HTML과 유사한 문법으로 작성되어 가독성이 좋다.
  2. 코드 작성 용이 : HTML과 유사한 문법으로 작성되어 코드 작성이 용이하다.
  3. Injection 공격 방어₩
  4. JavaScript와의 통합 : JSX는 JavaScript와 통합되어 있어, JavaScript의 변수나 함수를 사용할 수 있다.
 */



function Book(props) {
    return (
        <div>
            <h1>{`이 책의 이름은 ${props.name}입니다.`}</h1>
            <h2>{`이 책은 ${props.pageNum}입니다.`}</h2>
        </div>
    );
}

export default Book;