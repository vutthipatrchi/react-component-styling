import frownIcon from "../assets/frown.svg";
import alertTriangleIcon from "../assets/alert-triangle.svg";
import alertCircleIcon from "../assets/alert-circle.svg";
import checkCircleIcon from "../assets/check-circle.svg";

const alertIcons = {
  error: frownIcon,
  warning: alertTriangleIcon,
  info: alertCircleIcon,
  success: checkCircleIcon,
};

function Alert(props) {
  const alertStyle = {
    width: "650px",
    height: "76px",
    opacity: 1,
    borderRadius: "10px",
    fontFamily: "'Kanit', sans-serif",
    fontSize: "20px",
    fontWeight: "700",
    lineHeight: "1",
    color: "#444444",
    display: "flex",
    alignItems: "center",
    gap: "16px",
    paddingLeft: "24px",
    boxSizing: "border-box",
  };
  const iconStyle = {
    width: "28px",
    height: "28px",
  };

  if (props.variant === "error") {
    alertStyle.backgroundColor = "#F9C8C8";
  } else if (props.variant === "warning") {
    alertStyle.backgroundColor = "#F9D9C8";
  } else if (props.variant === "info") {
    alertStyle.backgroundColor = "#F9EBC8";
  } else if (props.variant === "success") {
    alertStyle.backgroundColor = "#CEF7CD";
  }

  return (
    <div style={alertStyle}>
      <img src={alertIcons[props.variant]} alt="" style={iconStyle} />
      {props.text}
    </div>
  );
}

export default Alert;
