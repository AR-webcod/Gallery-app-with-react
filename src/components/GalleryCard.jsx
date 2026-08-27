import React from "react";

const GalleryCard = () => {
  return (
    <>
     
        <div className="shadow-md  bg-[#FCE59A] rounded-2xl m-7 p-4 w-[300px] h-[250px] ">
          <img
            width={"300px"}
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Altja_j%C3%B5gi_Lahemaal.jpg/1280px-Altja_j%C3%B5gi_Lahemaal.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail"
            alt=""
          />
          <h2 className="text-[#000] font-bold text-center text-2xl pt-3 ">
            abdul rehman
          </h2>
        </div>
      
    </>
  );
};

export default GalleryCard;
