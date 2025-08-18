import React from "react";

function Screen({ value }) {
  return (
    <div className="w-full h-24 bg-[var(--screen-bg)] text-[var(--text-color)] flex items-center justify-end px-4 text-4xl font-bold mb-5">
      {value}
    </div>
  );
}
Screen.defaultProps = {
  value: "",
};
export default Screen;""