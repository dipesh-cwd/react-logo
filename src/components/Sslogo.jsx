import React from "react";

const Sslogo = () => {
  return (
    <div>
      <div className="h-screen w-screen bg-blue-600 fixed flex justify-center items-center">
        <div className=" flex justify-center items-center  h-80 w-80  relative">
          <Clone rotate="90" border="white" />
          <Clone rotate="150" border="green-400" />
          <Clone rotate="220" border="red-600" />
          <div className=" h-5 w-5 border-none bg-white rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default Sslogo;

const Clone = ({ rotate, border }) => {
  return (
    <div
      className={`border-solid fixed border-6 h-100 w-20 rotate-${rotate} border-${border} `}
      style={{ borderRadius: "50%" }}
    ></div>
  );
};
