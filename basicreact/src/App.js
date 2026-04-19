// Counter App

import { useState } from "react";

function App() {
  let [count, setcount] = useState(0);

  function update() {
    if (count == 10) return;
    console.log(count + 1);
    setcount(count + 1);
  }

  function decrease() {
    if (count == 0) return;
    console.log(count - 1);
    setcount(count - 1);
  }

  return (
    <>
      <p>Counter : {count}</p>
      <br />
      <button onClick={update}>Update Counter</button>
      <br />
      <br />
      <button onClick={decrease}>Decreament Counter</button>
    </>
  );
}

export default App;
