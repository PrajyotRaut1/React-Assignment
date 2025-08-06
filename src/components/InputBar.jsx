import React from 'react';

function InputBar({ placeholder, value, onChange, inputRef }) {
  return (
    <input
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      ref={inputRef}
      className="input-bar"
    />
  );
}

export default InputBar;
