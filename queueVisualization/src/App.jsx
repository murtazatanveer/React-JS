import "./App.css";

import { use, useState } from "react";

function App() {
  let [queue, setQueue] = useState([]);
  let [value, setValue] = useState("");

  function enqueue() {
    if (value == "") return;
    setQueue([...queue, value]);
    setValue("");
  }

  function dequeue() {
    if (queue.length == 0) return;
    setQueue(queue.slice(1));
  }

  return (
    <>
      <main className="h-screen w-screen flex flex-row items-center justify-center bg-gray-700 text-white">
        <section className=" border-2 border-yellow-700 w-full h-[30%] flex flex-col items-center justify-evenly">
          <article className=" flex flex-row items-center justify-start border-2 border-green-700 w-[90%] h-[30%]">
            {/* <div className="border-2 border-red-400 h-full w-[10%] text-center text-[20px] flex flex-row itesm justify-center">
              <p>10</p>
            </div> */}

            {queue.map((item, index) => {
              return (
                <div
                  key={index}
                  className="border-2 border-red-400 h-full w-[10%] text-center text-[20px] flex flex-row itesm justify-center"
                >
                  <p>{item}</p>
                </div>
              );
            })}
          </article>
          <aside className="w-[95%] h-[30%] flex flex-row items-center justify-evenly border-2 border-amber-300">
            <button
              onClick={enqueue}
              className=" bg-green-500 basis-[30%] h-[80%] rounded-full text-[20px]"
            >
              Enqueue
            </button>
            <button
              onClick={dequeue}
              className="bg-green-500 basis-[30%] h-[80%] rounded-full text-[20px]"
            >
              Dequeue
            </button>
            <div class="basis-[30%] h-[80%]  text-[20px] border-2 border-white">
              <input
                type="text"
                placeholder="Number"
                onChange={(e) => {
                  setValue(e.target.value);
                }}
                value={value}
                id="text"
                class="h-full w-full"
              />
            </div>
          </aside>
        </section>
      </main>
    </>
  );
}

export default App;
