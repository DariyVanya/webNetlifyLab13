import React, { useRef, useState } from "react";
import { animate } from "motion";

const Light = ({ color, active, onClick }) => {
  const ref = useRef(null);
  const [blinking, setBlinking] = useState(false);

  const handleClick = () => {
    if (!blinking) {
      setBlinking(true);
      const element = ref.current;
      animate(
        element,
        { filter: ["brightness(1)", "brightness(1.5)", "brightness(0.3)", "brightness(1)"] },
        { duration: 0.6 }
      ).finished.then(() => setBlinking(false));
    }
    onClick();
  };

  return (
    <div
      ref={ref}
      onClick={handleClick}
      className="w-16 h-16 rounded-full border-4 border-base-100 shadow-inner transition duration-200 cursor-pointer"
      style={{
        backgroundColor: color,
        boxShadow: active ? `0 0 30px ${color}` : "inset 0 0 10px rgba(0,0,0,0.35)",
        filter: active ? "brightness(1.15)" : "brightness(0.45)",
      }}
    />
  );
};

export default Light;
