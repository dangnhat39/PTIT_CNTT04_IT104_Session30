import React from "react";

export default function TaskFilter() {
  return (
    <div style={{ textAlign: "center", marginBottom: "20px" }}>
      <button style={{ padding: "6px 12px", margin: "0 5px", backgroundColor: "blue", color: "white"}}>Tất cả</button>
      <button style={{ padding: "6px 12px", margin: "0 5px" }}>Hoàn thành</button>
      <button style={{ padding: "6px 12px", margin: "0 5px" }}>Đang thực hiện</button>
    </div>
  )
}