import React from 'react';
import "./Loading.css"

export default function Loading() {
  return (
    <div style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}>
       <h1>Load</h1>
       <div className='circle'></div>
    </div>
  );
}
