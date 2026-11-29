import { useState } from "react";

function AppRoute() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>Hello!!! my self Akshat</div>
      <button type="button" onClick={() => setCount((count) => count + 1)}>
        Count is {count}
      </button>
    </>
  );
}

export default AppRoute;
