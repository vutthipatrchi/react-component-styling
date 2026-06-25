import React from "react";
import "./Alert.css";
import frownIcon from "../assets/frown.png";
import alertTriangleIcon from "../assets/alert-triangle.png";
import alertCircleIcon from "../assets/alert-circle.png";
import checkCircleIcon from "../assets/check-circle.png";

const alertConfig = {
  error: {
    icon: frownIcon,
    alt: "Error icon",
  },
  warning: {
    icon: alertTriangleIcon,
    alt: "Warning icon",
  },
  info: {
    icon: alertCircleIcon,
    alt: "Info icon",
  },
  success: {
    icon: checkCircleIcon,
    alt: "Success icon",
  },
};

function Alert({ type = "error", message }) {
  const config = alertConfig[type] || alertConfig.error;

  return (
    <div className={`alert alert--${type}`} role="alert">
      <img className="alert__icon" src={config.icon} alt={config.alt} />
      <p className="alert__message">{message}</p>
    </div>
  );
}

export default Alert;
