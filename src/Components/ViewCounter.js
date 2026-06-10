import { useState } from "react";

const ViewCounter = ({num, numHandler})=>{
        console.log("view Counter component");

    return (
      <>
        <div
          style={{
            padding: "20px",
            border: "1px solid green",
            width: "50%",
            margin: "auto",
          }}
        >

          <h4>the counter is: {num}</h4>
          <button onClick={numHandler}>+</button>
        </div>
      </>
    );
}

export default ViewCounter;