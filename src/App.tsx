import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className=" bg-white min:h-screen flex flex-col items-center justify-between">
        <img src="../images/logo.svg" alt="" className="m-12" />
        <h2 className="text-gray-300 text-4xl">
          We are launching <span className="text-black font-bold">soon!</span>
        </h2>
        <p className="text-gray-400 m-4">Subscribe and get notified</p>
        <div className="flex md:flex-row flex-col gap-4">
          <input
            type="text"
            placeholder="Your email address"
            className="border rounded-3xl p-2 w-[300px] placeholder-gray-300 outline-none"
          />
          <button className="p-2 bg-blue-500 rounded-3xl md:w-[150px] text-white customButton shadow-2xl">
            Notify Me
          </button>
        </div>
        <img
          src="../images/illustration-dashboard.png"
          alt=""
          className="h-[300px] m-12"
        />
        <div className="flex gap-4">
          <button className="rounded-full border px-5 py-2 bg-blue-400 customButton">
            f
          </button>
          <button className="rounded-full border px-5 py-2 bg-amber-400 customButton">
            t
          </button>
          <button className="rounded-full border px-5 py-2 bg-red-400 customButton">
            I
          </button>
        </div>
        <p className="m-6 text-gray-400">
          © Copyright Ping. All rights reserved.
        </p>
      </div>
    </>
  );
}

export default App;
