// 1. React 라이브러리와 함께 'memo'라는 고차 컴포넌트(Higher-Order Component)를 import 합니다.
// 'memo'는 컴포넌트의 props가 변경되지 않으면 리렌더링을 방지하여 성능을 최적화하는 데 사용됩니다.
import React, { memo } from "react";

// 2. DummyText라는 이름의 함수형 컴포넌트를 정의합니다.
// 이 컴포넌트는 부모로부터 props를 전달받습니다.
const DummyText = (props) => {
  // 3. 부모 컴포넌트(Login.js)에서 전달받은 func라는 이름의 함수를 호출합니다.
  // Login.js에서는 useCallback으로 이 함수를 생성했기 때문에,
  // 부모가 리렌더링되어도 이 함수의 참조값은 바뀌지 않습니다.
  // 이는 React.memo가 최적화를 수행하는 데 중요한 역할을 합니다.
  props.func();

  // 4. 이 컴포넌트가 실제로 렌더링될 때마다 콘솔에 메시지를 출력합니다.
  // React.memo 덕분에, props가 바뀌지 않으면 이 로그는 출력되지 않아
  // 리렌더링이 방지되었음을 확인할 수 있습니다.
  console.log("child Component rendered");

  // 5. 화면에 <p>Hello Dummy</p>라는 JSX를 렌더링합니다.
  return <p>Hello Dummy</p>;
};

// 6. 컴포넌트를 내보낼 때 'memo'로 감싸줍니다.
// 이렇게 하면 React는 이 컴포넌트를 렌더링하기 전에 이전 props와 현재 props를 비교합니다.
// 만약 props가 같다면, React는 컴포넌트를 다시 렌더링하지 않고 마지막 렌더링 결과를 재사용합니다.
export default memo(DummyText);
