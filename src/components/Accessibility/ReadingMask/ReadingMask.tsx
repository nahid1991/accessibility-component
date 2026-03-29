import React from "react";
import "./ReadingMask.css";

export interface ReadingMaskProps {
  mousePosition?: number;
}

const ReadingMask: React.FC<ReadingMaskProps> = ({ mousePosition = 0 }) => {
  return (
    <div
      className="reading-mask-parent"
      style={{
        width: `${document.body.offsetWidth}px`,
      }}
    >
      <div
        className="reading-mask"
        style={{
          zIndex: 2147483647,
          width: "100vw",
          top: "0px",
          height: `${Math.max(mousePosition - 50, 0)}px`,
        }}
      />
      <div
        className="reading-mask"
        style={{
          zIndex: 2147483647,
          width: "100vw",
          height: `${Math.max(
            document.body.offsetHeight - mousePosition,
            0,
          )}px`,
          marginTop: "100px",
          top: `${mousePosition - 50}px`,
        }}
      />
    </div>
  );
};

export default ReadingMask;
