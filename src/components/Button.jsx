// Start coding here
import React from "react";

function Button({ variant, children }) {
  // สร้าง Object สำหรับเก็บ CSS Style ทั้ง 2 แบบ
  const styles = {
    primary: {
      backgroundColor: "#0f4cda", // สีน้ำเงิน (Primary)
      color: "white",
      padding: "12px 48px",
      border: "none",
      borderRadius: "4px",
      fontSize: "16px",
      cursor: "pointer",
    },
    secondary: {
      backgroundColor: "#0ea5e9", // สีฟ้า (Secondary)
      color: "white",
      padding: "12px 48px",
      border: "none",
      borderRadius: "4px",
      fontSize: "16px",
      cursor: "pointer",
    },
  };

  // เลือกใช้ Style ตาม Prop 'variant' ที่ส่งมา (ถ้าไม่มีให้ใช้ primary เป็นค่าเริ่มต้น)
  const buttonStyle = styles[variant] || styles.primary;

  return (
    // ใช้ CSS Prop (style) ในการกำหนด Style
    <button style={buttonStyle}>{children}</button>
  );
}

export default Button;
