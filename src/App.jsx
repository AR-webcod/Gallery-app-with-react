import { Component, useState } from "react";
import GalleryCard from "./components/GalleryCard";

import "./App.css";

function App() {
  let [date, setData] = useState([]);
  let [pae, setPata] = useState(1);
  let [limit, setLimit] = useState(8);

  return (
    <>
      <div className="bg-[#fcf9f9] h-screen flex flex-col justify-between">
        {/* navbar */}
        <div className="bg-[#f0c63b] shadow-xl shadow-gray-500/20">
          <h1 className="text-black font-extrabold text-2xl p-2  pl-15">
            GALLERY APP
          </h1>
        </div>

        {/* main body */}

        <div className="flex justify-between flex-wrap overflow-y-auto over ">
          <GalleryCard />
          <GalleryCard />
          <GalleryCard />
          <GalleryCard />
          <GalleryCard />
          <GalleryCard />
          <GalleryCard />
          <GalleryCard />
          <GalleryCard />
        </div>
        {/* footer */}
        <h1 className="text-black p-2 text-center  text-1xl p-1  pl-15">
          <div className="flex gap-3 justify-center p-4">
            Page
            <button>1</button>
            <button>2</button>
            <button>3</button>
            <button>4</button>
          </div>
        </h1>

        <div className="bg-[#f0c63b] p-1  shadow-xl shadow-gray-500/20 flex justify-end ">
          <div className="">
            <select>
              <option value="8">8</option>
              <option value="10">10</option>
              <option value="15">15</option>
            </select>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
