
/* < 1. 변수 선언 > */
let a = 1;      // 변경 가능 (블록 스코프)
const b = 2;    // 상수 (블록 스코프)
var c = 3;      // 함수 스코프 (권장하지 않음) 

/* < 2. 자료형 > */
// 원시 타입
typeof "hello"     // string
typeof 42          // number
typeof true        // boolean
typeof undefined   // undefined
typeof null        // object (버그지만 전통적인 JS 방식)
typeof Symbol()    // symbol
typeof 10n         // bigint

// 참조 타입
// 참조타입은 값이 아닌 주소를 저장하기에 변경 시 서로 영향을 준다
typeof {}          // object
typeof []          // object
typeof function(){} // function


/* < 3. 조건문 & 반복문 > */
// == : 느슨한 비교 (타입 변환 후 비교)
// === : 엄격한 비교 (타입까지 비교)
if (x > 10) {  } else if (x < 10) {  } else {  }

switch(x) {
  case 1:  
        break;
  default: ;
}

for (let i = 0; i < 10; i++) {  }
while (true) {  }
do {  } while (true)

// 값 순회
arr = ["a", "b", "c"];
for (let val of arr) {
  console.log(val); // "a", "b", "c"
}

// 키 순회
obj = { x: 1, y: 2 };
for (let key in obj) {
  console.log(key);        // "x", "y"
  console.log(obj[key]);   // 1, 2
}


/* < 4. 함수 > */
function sum(a, b) { return a + b; }

const multiply = (x, y) => x * y;

function greet(name = "Guest") {  } // 기본값
function rest(...args) { console.log(args); } // 나머지 매개변수


/* < 5. 객체 > */
const user = { name: "Tom", age: 30 };
user.name;         // 접근
user["age"];       // 동적 접근

const arr = [1, 2, 3];
arr.push(4); arr.pop();


/* < 6. 구조 분해 & 전개 > */
const {name, age} = user;
const [e, f] = arr;
const newArr = [...arr, 4];
const newObj = {...user, job: "Dev"};


/* < 7. 배열 고차함수 > */
arr = [1, 2, 3, 4];

// map: 모든 요소에 함수 적용 후 새 배열 반환
arr.map(x => x * 2); // [2, 4, 6, 8]

// filter: 조건을 만족하는 요소만 추출
arr.filter(x => x % 2 === 0); // [2, 4]

// reduce: 누적값 계산
arr.reduce((acc, x) => acc + x, 0); // 10

// find: 조건 만족 첫 요소 반환
arr.find(x => x > 2); // 3

// forEach: 단순 반복 (새 배열 X)
arr.forEach(x => console.log(x));


/* < 8. 클래스 & OOP > */
class Person {
  constructor(name) {
    this.name = name;
  }
  greet() {
    console.log(`Hi, I'm ${this.name}`);
  }
}

class Student extends Person {
  constructor(name, grade) {
    super(name);
    this.grade = grade;
  }
}

/* < 9. this와 closure > */
const obj = {
  val: 10,
  method() {
    console.log(this.val); // 10
  }
}

function outer() {
  let count = 0;
  return function inner() {
    return ++count;
  }
}
const counter = outer();  // 클로저

/* < 10. 비동기 처리 > */
setTimeout(() => console.log("later"), 1000);

fetch("/api")
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));

async function getData() {
  try {
    const res = await fetch("/api");
    const data = await res.json();
  } catch (e) {
    console.error(e);
  }
}


/* < 11. DOM 조작 > */
const el = document.querySelector("#id");
el.textContent = "Hello";
el.addEventListener("click", () => alert("Clicked!"));

const newEl = document.createElement("div");
document.body.appendChild(newEl);


/* < 12. 모듈화 > */
// a.js
export const x = 1;
export default function() {}

// b.js
import f, { x } from './a.js';


/* < 13. 에러 처리 > */
try {
  throw new Error("예외 발생!");
} catch (e) {
  console.error(e.message);
} finally {
  console.log("항상 실행");
}