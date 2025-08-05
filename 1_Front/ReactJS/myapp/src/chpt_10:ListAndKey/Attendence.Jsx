
import React, {useState, useEffect} from "react";

/* 
List 
- map() 으로 분해해서 적용
예시)


Key
- map() 안에 element에는 키값을 꼭 넣어야 한다!

const students = [
    { name : "Tralalero Tralala" },
    { name : "Bombardillo Crocodillo" },
    { name : "Tung 9 Sahur" },
    { name : "Lilli Lalila" },
    { name : "Brr Brr Phataphim" },
];

function TMP(props) {
    return (
        <ul>
            {students.map((student) => {return <li>{student.name}</li>})}
        </ul>
    );
}

export default TMP;
*/


function Attendence(props) {
    const [students, setStudents] = useState([
        { name : "Tralalero Tralala" },
        { name : "Bombardillo Crocodillo" },
        { name : "Tung 9 Sahur" },
        { name : "Lilli Lalila" },
        { name : "Brr Brr Phataphim" },
    ]);
    const [userName, setUserName] = useState("");  
    
    function handleAddStudent() {
        if (userName.trim() === "") return;

        setStudents([...students, {name:userName}]);
        setUserName("")
    }

    return (
        <div>
            <ul>
                {students.map((student, index) => (
                    <li key={index}>{student.name}</li>
                ))}
            </ul>
            <input
                type="text"
                placeholder="Student Name"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
            />
            <button onClick={handleAddStudent}>입력</button>
        </div>
    );
}

export default Attendence;