
import React, {useState, setValue} from "react";



// [ 1. Form ] ---------------------------------------------
/*
Form : 사용자로부터 입력을 받기 위해 사용
Controlled Components : 값이 리엑트의 통제를 받는 input form element
    - HTML과 다르게 모든 데이터를 [state, setState] (useState)로 관리
*/

// html의 Form
<form>
    <label>
        이름 : 
        <input type ="text" name="name"></input>
    </label>
    <button type="submit">제출</button>
</form>

// React의 Form
function NameForm(props) {

    const [userList, setUserList] = useState([]);
    const [value, setValue] = useState('');

    function handleChange(event) { 
        setValue(event.target.value); 
    }
    function handleSubmit(event) { 
        setUserList([...userList, value]);
        event.preventDefault();
    }
    function reFresh() {setValue("");}

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <label>
                    이름 : 
                    <input type="text" value={value} onChange={handleChange}></input>
                </label>
                <button type="submit">제출</button>
            </form>
            <ul>
                {userList.map((user, index) => {return <li key={index}>{user}</li>})}
            </ul>
        </div>
    );
}


// [ 2. TextArea ] ---------------------------------------------

// html의 textarea
<textarea>
    트랄라레로 트랄랄라
</textarea>

// 리엑트의 textarea
function RequestForm(props) {
    const [value, setValue] = useState('요청사항을 입력해주세요!');
    function handleChange(event) { setValue(event.target.value); }
    function handleSubmit(event) {
        alert("입력한 요청사항 : " + value);
        event.preventDefault();
    }

    return(
        <form onSubmit={handleSubmit}>
            <label>
                <p>요청사항 : </p>
                <textarea value={value} onChange={handleChange} />
                <br/>
            </label>
            <button type="submit">제출</button>
        </form>
    )
}

// [ 3. Select ] ---------------------------------------------
/*
- drop-down 목록을 보여주기 위한 태그
*/
// html select 태그
<select>
    <option value="Trallalero">트랄라레로 트랄랄라</option>
    <option value="Bombardillo">봄바르딜로 크로코딜로</option>
    <option value="Tung" selected>퉁9 사후르</option>
    <option value="Brr">브르르브르르 파타핌</option>
    <option value="Lilli">리릴리 라릴라</option>
</select>

// 리엑트의 select
function Select(props) {
    const [value, setValue] = useState('Tung');

    function handleChange(event) { setValue(event.target.value); }
    function handleSubmit(event) {
        alert("선택 대상 : " + value);
        event.preventDefault();
    }

    return (
        <form onSubmit={handleSubmit}>
            <label>
                선택하시오 : 
                {/*
                    - 만약 여러개를 선택하고 싶다면 다음과 같이 설정한다.
                    <select multiple={true} value={['B', 'C;]}>
                */}
                <select value={value} onChange={handleChange}>
                    <option value="Trallalero">트랄라레로 트랄랄라</option>
                    <option value="Bombardillo">봄바르딜로 크로코딜로</option>
                    <option value="Tung">퉁9 사후르</option>
                    <option value="Brr">브르르브르르 파타핌</option>
                    <option value="Lilli">리릴리 라릴라</option>
                </select>
            </label>
        </form>
    )
}

// [ 3. File Input ] ---------------------------------------------
/*
- 디바이스의 저장 장치로부터 하나 또는 여러개의 파일 선택
*/
// html의 file input
<input type="file"/>

// 리엑트의 file input
function Reservation(props) {
    const [haveBreakfast, setHaveBreakfast] = useState(true);
    const [numberOfGuest, setNumberOfGuest] = useState(0);

    function handleSubmit(event) {
        alert(`아침식사 여부 : ${haveBreakfast}, 방문객수 : ${numberOfGuest}`);
        event.preventDefault();
    }

    return (
        <form onSubmit={handleSubmit}>
            <label>
                아침식사 여부 :
                <input
                    type = "checkbox"
                    checked = {haveBreakfast}
                    onChange={(event) => {setHaveBreakfast(event.target.checked);}}
                ></input>
            </label>

            <br></br>

            <label>
                방문객 수 :
                <input
                    type = "number"
                    value={numberOfGuest}
                    onChange={(event) => {setNumberOfGuest(event.target.value);}}
                ></input>
            </label>
            <button type="submit">제출</button>
        </form>
    );
}

function SignUp(props) {
    const [name, setName] = useState("");

    function handleChange(event) { setName(event.target.value); }
    function handleSubmit(event) {
        alert(`이름 : ${name}`);
        event.preventDefault();
    }

    return (
        <form onSubmit={handleSubmit}>
            <label>
                이름 : 
                <input type="text" value={name} onChange={handleChange}></input>
            </label>
            <button type="submit">제출</button>
        </form>
    );
}

export default SignUp;