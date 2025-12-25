import React from "react";

const eclipes = [
  {
    id: 1,
    useCss: true,
    exCss: "  border-white rotate-90",
  },
  {
    id: 2,
    useCss: true,
    exCss: "  border-green-400 rotate-150",
  },
  {
    id: 3,
    useCss: true,
    exCss: "  border-red-600 rotate-220",
  },
  {
    id: 4,
    useCss: false,
    exCss: " rounded-full h-5 w-5 bg-white",
  },
];

const Logo = () => {
  return (
    <div className="h-screen w-screen bg-blue-600 fixed flex justify-center items-center">
      <div className=" flex justify-center items-center  h-80 w-80  relative">
        {eclipes.map((eclipe) => (
          <div
            key={eclipe.id}
            className={
              eclipe.useCss
                ? `border-solid fixed border-6 h-100 w-20 ${eclipe.exCss} rounded-full`
                : `${eclipe.exCss} `
            }
            style={eclipe.useCss ? { borderRadius: "50%" } : {}}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default Logo;
