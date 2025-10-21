import React from "react";
import "./Box.css";

export const Box = ({ img, user }) => {
  return (
    <>
      <div className="box">
        <p>{user}</p>
        {img ? <img src={img} alt={`${user} choice`} /> : <p>선택 전</p>}
        <p>winner</p>
      </div>
    </>
  );
};
