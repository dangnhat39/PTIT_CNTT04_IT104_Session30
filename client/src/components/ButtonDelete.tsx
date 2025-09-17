import React from "react";

export default function ButtonDelete() {
  return (
    <div style={{ marginTop: "20px", textAlign: "center" }}>
      <button
        style={{
          padding: "8px 12px",
          marginRight: "10px",
          background: "red",
          color: "white",
          border: "none",
        }}
      >
        Xóa công việc hoàn thành
      </button>
      <button
        style={{
          padding: "8px 12px",
          background: "red",
          color: "white",
          border: "none",
        }}
      >
        Xóa tất cả công việc
      </button>
    </div>
  );
}