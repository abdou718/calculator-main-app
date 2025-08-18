import React from "react";

const KeyPad = ({ children, className = "" }) => {
    return (
        <div
        className={`grid grid-cols-4 grid-rows-5 w-full bg-[var(--toggle-bg)] ${className}`}
        >
        {children}
        </div>
    );
    }
KeyPad.defaultProps = {
    children: null,
    className: "",
};  
export default KeyPad;