// 1. React와 필요한 여러 Hook, 그리고 UI 컴포넌트들을 import 합니다.
import React, {
  useState,
  useEffect,
  useReducer, // 복잡한 상태 로직을 관리하기 위한 Hook
  useContext, // 전역 상태(Context)를 사용하기 위한 Hook
  useRef, // DOM 요소에 직접 접근하기 위한 Hook
  useCallback, // 함수를 메모이제이션(기억)하여 불필요한 재생성을 방지하는 Hook
} from "react";

import Card from "../UI/Card/Card";
import classes from "./Login.module.css";
import Button from "../UI/Button/Button";
import AuthContext from "../../store/auth-context"; // 로그인 상태를 전역으로 관리하는 Context
import Input from "../UI/Input/Input";
import DummyText from "../UI/DummyText"; // useCallback 최적화를 확인하기 위한 자식 컴포넌트

// 2. 이메일 입력 상태를 관리하는 리듀서 함수입니다.
// state는 최신 상태, action은 상태 변경을 위한 정보를 담습니다.
const emailReducer = (state, action) => {
  // 사용자가 입력할 때마다('USER_INPUT') value와 유효성(validity)을 업데이트합니다.
  if (action.type === "USER_INPUT") {
    return { value: action.val, isValid: action.val.includes("@") };
  }
  // 입력창에서 포커스를 잃었을 때('INPUT_BLUR') 기존 값으로 유효성을 다시 검사합니다.
  if (action.type === "INPUT_BLUR") {
    return { value: state.value, isValid: state.value.includes("@") };
  }
  // 기본 상태값
  return { value: "", isValid: false };
};

// 3. 비밀번호 입력 상태를 관리하는 리듀서 함수입니다.
const passwordReducer = (state, action) => {
  if (action.type === "USER_INPUT") {
    return { value: action.val, isValid: action.val.trim().length > 6 };
  }
  if (action.type === "INPUT_BLUR") {
    return { value: state.value, isValid: state.value.trim().length > 6 };
  }
  return { value: "", isValid: false };
};

const Login = (props) => {
  // 4. 주석 처리된 useState: useReducer를 사용하면서 더 이상 필요 없어진 코드입니다.
  // useReducer는 연관된 여러 상태(예: 값과 유효성)를 하나로 묶어 더 체계적으로 관리할 수 있게 해줍니다.
  // const [enteredEmail, setEnteredEmail] = useState('');
  // const [emailIsValid, setEmailIsValid] = useState();
  // const [enteredPassword, setEnteredPassword] = useState('');
  // const [passwordIsValid, setPasswordIsValid] = useState();
  const [formIsValid, setFormIsValid] = useState(false);

  // 5. useReducer를 사용하여 이메일과 비밀번호 상태를 초기화합니다.
  // dispatchEmail, dispatchPassword 함수를 통해 리듀서에 action을 보낼 수 있습니다.
  const [emailState, dispatchEmail] = useReducer(emailReducer, {
    value: "",
    isValid: null, // null은 아직 사용자가 상호작용하지 않았다는 의미로 사용될 수 있습니다.
  });
  const [passwordState, dispatchPassword] = useReducer(passwordReducer, {
    value: "",
    isValid: null,
  });

  // 6. useContext를 사용해 AuthContext의 전역 데이터(예: onLogin 함수)에 접근합니다.
  const authCtx = useContext(AuthContext);

  // 7. 주석 처리된 useEffect: 폼 유효성 검사를 위한 코드입니다.
  // 이 코드가 활성화되면, 이메일이나 비밀번호 유효성이 바뀔 때마다 500ms 후에 폼 전체 유효성을 체크합니다.
  // setTimeout을 사용(디바운싱)하여 사용자가 타이핑을 멈췄을 때만 검사를 실행해 성능을 최적화합니다.
  // cleanup 함수(return)는 다음 effect가 실행되기 전이나 컴포넌트가 사라질 때 이전 타이머를 제거합니다.
  // const { isValid: emailIsValid } = emailState;
  // const { isValid: passwordIsValid } = passwordState;
  // useEffect(() => {
  //   console.log("EFFECT RUNNING");

  //   return () => {
  //     console.log("EFFECT CLEANUP");
  //   };
  // }, []);

  // 8. useRef를 사용하여 Input 컴포넌트(내부의 input DOM 요소)에 대한 참조를 생성합니다.
  // 유효성 검사 실패 시 해당 입력창에 포커스를 주기 위해 사용됩니다.
  const emailInputRef = useRef();
  const passwordInputRef = useRef();

  // useEffect(() => {
  //   const identifier = setTimeout(() => {
  //     console.log("Checking form validity!");
  //     setFormIsValid(emailIsValid && passwordIsValid);
  //   }, 500);

  //   return () => {
  //     console.log("CLEANUP");
  //     clearTimeout(identifier);
  //   };
  // }, [emailIsValid, passwordIsValid]);

  // 9. 이메일 입력값이 변경될 때 호출되는 핸들러입니다.
  const emailChangeHandler = (event) => {
    // 'USER_INPUT' 액션을 디스패치하여 emailState를 업데이트합니다.
    dispatchEmail({ type: "USER_INPUT", val: event.target.value });

    // 폼 유효성 상태를 여기서 직접 업데이트합니다.
    setFormIsValid(event.target.value.includes("@") && passwordState.isValid);
  };

  // 10. 비밀번호 입력값이 변경될 때 호출되는 핸들러입니다.
  const passwordChangeHandler = (event) => {
    dispatchPassword({ type: "USER_INPUT", val: event.target.value });

    setFormIsValid(emailState.isValid && event.target.value.trim().length > 6);
  };

  // 11. 이메일 입력창에서 포커스를 잃었을 때 유효성을 검사하는 핸들러입니다.
  const validateEmailHandler = () => {
    dispatchEmail({ type: "INPUT_BLUR" });
  };

  // 12. 비밀번호 입력창에서 포커스를 잃었을 때 유효성을 검사하는 핸들러입니다.
  const validatePasswordHandler = () => {
    dispatchPassword({ type: "INPUT_BLUR" });
  };

  // 13. 폼 제출 시 실행되는 핸들러입니다.
  const submitHandler = (event) => {
    event.preventDefault(); // 폼 제출 시 페이지가 새로고침되는 기본 동작을 막습니다.
    if (formIsValid) {
      // 폼이 유효하면 Context의 onLogin 함수를 호출합니다.
      authCtx.onLogin(emailState.value, passwordState.value);
    } else if (!emailState.isValid) {
      // 이메일이 유효하지 않으면 이메일 입력창에 포커스를 줍니다.
      emailInputRef.current.focus();
    } else {
      // 비밀번호가 유효하지 않으면 비밀번호 입력창에 포커스를 줍니다.
      passwordInputRef.current.focus();
    }
  };

  // 14. 컴포넌트 렌더링 시 콘솔에 로그를 출력합니다.
  console.log("parent Component rendered");

  // 15. useCallback을 사용하여 함수를 메모이제이션합니다.
  // 의존성 배열 `[]`이 비어있으므로, 이 `foo` 함수는 컴포넌트가 처음 생성될 때 단 한 번만 생성됩니다.
  // 이 함수를 자식 컴포넌트(DummyText)에 prop으로 전달하면, 부모(Login)가 리렌더링되어도
  // 자식은 prop이 바뀌지 않았다고 판단하여 불필요한 리렌더링을 건너뛸 수 있습니다. (React.memo와 함께 사용)
  const foo = useCallback(() => {}, []);

  const [text, setText] = useState("Alex");
  // 16. 컴포넌트가 렌더링할 JSX를 반환합니다.
  return (
    <>
      <Card className={classes.login}>
        <form onSubmit={submitHandler}>
          {/* 17. 재사용 가능한 Input 컴포넌트. 상태와 핸들러 함수, ref를 props로 전달합니다. */}
          <Input
            ref={emailInputRef}
            isValid={emailState.isValid}
            label="이메일"
            type="email"
            value={emailState.value}
            onChange={emailChangeHandler}
            onBlur={validateEmailHandler}
          />
          <Input
            ref={passwordInputRef}
            isValid={passwordState.isValid}
            label="비밀번호"
            type="password"
            value={passwordState.value}
            onChange={passwordChangeHandler}
            onBlur={validatePasswordHandler}
          />
          <div className={classes.actions}>
            <Button type="submit" className={classes.btn}>
              로그인
            </Button>
          </div>
        </form>
      </Card>
      {/* 18. 자식 컴포넌트에 메모이제이션된 함수를 전달합니다. */}
      <DummyText func={foo} />
      {/* 19. 이 버튼을 클릭하면 Login 컴포넌트의 'text' 상태가 변경되어 리렌더링이 발생합니다.
           하지만 DummyText 컴포넌트는 React.memo와 useCallback 덕분에 리렌더링되지 않습니다. */}
      <button
        onClick={() => {
          setText("Brian");
        }}
      >
        컴포넌트 Re-evaluating
      </button>
    </>
  );
};

export default Login;
