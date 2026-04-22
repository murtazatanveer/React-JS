import "./App.css";
import { use, useState } from "react";

function App() {
  let [color, setColor] = useState("baige");

  return (
    <>
      <main
        style={{ backgroundColor: color }}
        className=" h-screen w-screen flex  flex-col justify-end items-center"
      >
        <footer className="flex flex-row items-center justify-evenly border-[5px] border-gray-600 w-[90%] basis-[15%] rounded-4xl">
          <div
            onClick={() => {
              setColor("red");
            }}
            className="bg-red-500 basis-[19%] h-[43%] text-white text-[20px] text-center rounded-2xl"
          >
            RED
          </div>
          <div
            onClick={() => {
              setColor("green");
            }}
            className="bg-green-500 basis-[19%] h-[43%] text-white text-[20px] text-center rounded-2xl"
          >
            GREEN
          </div>
          <div
            onClick={() => {
              setColor("blue");
            }}
            className="bg-blue-500 basis-[19%] h-[43%] text-white text-[20px] text-center rounded-2xl"
          >
            BLUE
          </div>
          <div
            onClick={() => {
              setColor("yellow");
            }}
            className="bg-yellow-500 basis-[19%] h-[43%] text-white text-[20px] text-center rounded-2xl"
          >
            YELLOW
          </div>
        </footer>
      </main>
    </>
  );
}

export default App;
