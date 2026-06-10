import { useState } from "react";
import Text from "./Text";
import React from "react";

const ViewText = ({text, addAge}) => {
    console.log ("view text component");
  return (
    <>
      <Text>{text}</Text>
      <div
        style={{
          padding: "20px",
          border: "1px solid green",
          width: "50%",
          margin: "auto",
        }}
      >
        <button onClick={addAge}>Add Age</button>
        <h4>your name is: {text.name} <br/>
        you age is: {text.age} </h4>
      </div>
    </>
  );
};

export default React.memo(ViewText); 
// I tell it if the {text} coming from Text-Component is not changed
//     then skip what is under it and don't re-run or re-render


