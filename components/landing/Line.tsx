import React from "react";

const Line = ({
  width = "w-[2px]",
  position = "right-[30%]",
  color = "bg-white",
  direction = "vertical", // 'vertical' or 'horizontal'
}) => {
  const isVertical = direction === "vertical";
  const circle = `w-3 h-3 ${color} rounded-full`;

  return (
    <div
      className={`${position} flex ${
        isVertical
          ? "flex-col items-center h-full"
          : "flex-row items-center w-full"
      } justify-between pointer-events-none`}
    >
      {/* Start Circle */}
      <div className={circle}></div>

      {/* Line */}
      <div
        className={`${color} ${isVertical ? width + " flex-1" : "h-[2px] flex-1"}`}
      ></div>

      {/* End Circle */}
      <div className={circle}></div>
    </div>
  );
};

export default Line;
