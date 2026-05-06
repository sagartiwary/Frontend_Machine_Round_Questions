import React, { useState } from "react";

const Child = ({ name }) => {
  console.log(`Child component rendered with name:${name}`);
  return <div>{name}</div>;
};

const Parent = () => {
  const [count, setCount] = useState(0);
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Increment {count}</button>
      <Child name={"sagar"} />
    </div>
  );
};

export default Parent;
