import React from "react";
import PropTypes from "prop-types";

function ChangeButton({ label, amount, onChange }) {
  return (
    <button className="counter-button" onClick={() => onChange(amount)}>
      {label}
    </button>
  );
}

ChangeButton.propTypes = {
  label: PropTypes.string.isRequired,
  amount: PropTypes.number.isRequired,
  onChange: PropTypes.func.isRequired,
};

export default ChangeButton;
