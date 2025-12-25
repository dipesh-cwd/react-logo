import React from "react";

const Ssslogo = () => {
  const eclipse_rotations = [90, 150, 220];
  const eclipse_borders = ["white", "green-400", "red-600"];

  return (
    <div className="h-screen w-screen bg-blue-600 fixed flex justify-center items-center">
      <div className=" flex justify-center items-center  h-80 w-80  relative">
        {eclipse_rotations.map((rotation, index) => (
          <div
          key={rotation}
            className={`border-solid fixed border-6 h-100 w-20 rotate-${rotation} border-${eclipse_borders[index]} `}
            style={{ borderRadius: "50%" }}
          ></div>
        ))}
        <div className=" h-5 w-5 border-none bg-white rounded-full"></div>
      </div>
    </div>
  );
};

export default Ssslogo;
