import React from "react";
import "./Buttons.css";

const Button = ({ img }) => {
  return (
    <>
      <button>
        <img src={img} alt="paper" />
      </button>
    </>
  );
};

export default Button;
