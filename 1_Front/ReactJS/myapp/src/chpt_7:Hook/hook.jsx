
/*
< 1. Hook이 사용되는 이유 >
- Function Compnent와 Class Component의 차이
1. Class Component
    - 생성자에서 State를 정의
    - setState()를 통해 state 업데이트
    - Lifecycle method 제공
2. Function Component
    - State 사용 불가
    - Lifecycle에 따른 기능 구현 불가
-> Function Component의 한계를 극복하기 위해 Hook을 사용

< 2. Hook >
Function Component에 State 관련 함수, Lifecycle 관련 함수, 최적화 관련 함수를 호출하는데 이 함수들을 Hook이라고 부른다.

[ useState Hook] ====================================
- state를 사용하기 위한 Hook
ex : 
function Counter(props) {
    var count = 0;
    return (
        <div>
            <p>총 {count}번 클릭했습니다.</p>
            <button onClick={() => count++}> 클릭 </button>
        </div>
    )
}
// 위 함수는 첫 한번만 렌더링 되기에 아무리 많이 클릭해도 0번 클릭했다고만 출력된다.

cuseState() 사용법
const [변수명, set함수명] = useState(초기값)
ex : 
function Counter(props) {
    var [count, setCount] = useState(0);
    return (
        <div>
            <p>총 {count}번 클릭했습니다.</p>
            <button onClick={() => setCount(count+1)}> 클릭 </button>
        </div>
    )
}

[ useEffect Hook ] ===================================
- side effect를 위한 hook
- side effect : 의도치 않은 코드 영향, 효과
    - 다른 컴포넌트에 영향을 미치지 않고 렌더링 중에 작업이 완료되지 않는 작업들
ex : 
useEffect(() => {
    // 컴포넌트가 마운트 된 후, 
    // 의존성 배열에 있는 변수들 중 하나라도 값이 변경될 시 실행,
    // 의존성 배열에 빈 배열을 넣으면 mount, unmount시에 단 한번씩만 실행됨
    // 의존성 배열 생략시 컴포넌트 업데이트마다 호출됨
}, [의존성 변수1, 의존성 변수2, 의존성 변수3, ....])

function Counter(props) {
    var [count, setCount] = useState(0);

    useEffect(() => {
        document.title = "U clicked ${count} times";    
    });

    return (
        <div>
            <p>총 {count}번 클릭했습니다.</p>
            <button onClick={() => setCount(count+1)}> 클릭 </button>
        </div>
    );
}

[ useMemo Hook ] ===================================
- Memoization : 
const memoizedValue = useMemo(() => {
        // 연상량이 높은 작업을 수행하여 결과를 반환
        return computeExpensiveValue(의존성 변수1, 의존성 변수2);
    }, [의존성 변수1, 의존성 변수2, ...]);
- 의존성 배열을 넣지 않을 경우, 매 렌더링마다 함수 실행이 되지 않음
- 의존성 배열이 빈 배열일 경우, component mount시에만 호출됨

[ useCallback Hook ] ===================================
 - useMemo와 유사하나 함수를 반환
const memoizedCallback = useCallback(() => {
        doSth(의존성변수1, 의존성변수2);
    }, [의존성 변수1, 의존성 변수2]);

즉 아래 두 줄은 동일한 역할을 한다
useCallback(함수, 의존성 배열)
useMemo(() => 함수, 의존성 배열)

[useRef Hook] ===================================
- 특정 컴포넌트를 반환할 수 있는 객체
refObject.current : 현재 참조중인 Element

cosnt refContainer = useRef(초기값);

function TextInputWithFocusButton(props) {
    const inputElem = useRef(null)
    const onButtonClick = () => {inputElem.current.focus();};

    return (
        <div>
            <input ref={inputElem} type="text"/>
            <button onClick={onButtonClick}>Focus the input</button>
        </div>
    );
}


< 3. Hook 규칙 >
1. Hook은 최상위 레벨에서만 호출될 것
    컴포넌트가 렌더링 될 때마다 호출 -> 조건문, 반복문 등에 호출 불가
2. 리엑트 함수 컴포넌트에서만 호출될 것

커스텀 Hook
- 이름이 use로 시작하고 내부에서 다른 Hook을 호출하는 JS 함수
*/
