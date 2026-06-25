// Start coding here

function Button(props) {

let finalStyle = {width: "171.19px",
    height: "50px",
    borderRadius: "4px",
    paddingLeft: "16px",
    paddingRight: "16px",
    
    color: "white",
    fontSize: "16px",
    fontWeight: "normal",
    border: "none",
    cursor: "pointer",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",};

  if (props.variant === "primary") {
    finalStyle.backgroundColor = "#074EE8" 
  } else if (props.variant === "secondary") {
    finalStyle.backgroundColor = "#07A4E8" 
    };

  return (
    <button style={finalStyle}>
      {props.text}
    </button>
  );
}

export default Button;
