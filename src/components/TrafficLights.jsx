import React, { useEffect, useRef } from "react";
import { animate } from "motion";
import Light from "./Light";
import { useTrafficLights } from "../context/TrafficLightsContext";

const TrafficLights = ({ direction = "vertical" }) => {
  const { currentColor, onColorChange } = useTrafficLights();
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.style.opacity = 0;
    container.style.transform =
      direction === "horizontal" ? "translateX(-100px)" : "translateY(100px)";
    container.offsetHeight;

    animate(container, { opacity: 1, transform: "translate(0,0)" }, { duration: 0.6 });
  }, [direction]);

  const handleClick = (color) => {
    onColorChange(direction, color);
  };

  const containerClasses = [
    "flex items-center justify-center gap-4 p-4 rounded-2xl shadow-xl border border-base-200 bg-base-300/60",
    direction === "horizontal" ? "flex-row min-w-[320px]" : "flex-col min-h-[260px]",
  ].join(" ");

  return (
    <div ref={containerRef} className={containerClasses}>
      <Light color="red" active={currentColor[direction] === "red"} onClick={() => handleClick("red")} />
      <Light color="yellow" active={currentColor[direction] === "yellow"} onClick={() => handleClick("yellow")} />
      <Light color="green" active={currentColor[direction] === "green"} onClick={() => handleClick("green")} />
    </div>
  );
};

export default TrafficLights;
