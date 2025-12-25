import React from "react";

const Slogo = () => {
  return (
    <div className="h-screen w-screen bg-blue-600 fixed flex justify-center items-center">
      <div className=" flex justify-center items-center  h-80 w-80  relative">
        <div
          className="fixed border-solid border-white border-6 h-100 w-20 rotate-90"
          style={{ borderRadius: "50%" }}
        ></div>
        <div
          className="border-solid fixed border-6 h-100 w-20 rotate-150 border-green-400 rounded-full  "
          style={{ borderRadius: "50%" }}
        ></div>
        <div
          className="border-solid fixed border-6 h-100 w-20 rotate-220 border-red-600 rounded-full  "
          style={{ borderRadius: "50%" }}
        ></div>

        <div className=" h-5 w-5 border-none bg-white rounded-full"></div>
      </div>
    </div>
  );
};

export default Slogo;
