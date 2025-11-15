import { useEffect, useState } from "react";

function EffectDemo() {
  const [count, setCount] = useState(0);

  // useEffect runs when the component loads
  useEffect(() => {
    console.log("Component loaded!");
    alert("Welcome Khushboo! useEffect is working.");
  }, []); // empty array = run only once

  return (
    <div>
      <h2>Count: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </div>
  );
}

export default EffectDemo;
