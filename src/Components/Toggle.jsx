import React, { useState,useEffect } from 'react'

const Toggle = ({className=''}) => {
  const themes = ['theme-1', 'theme-2', 'theme-3'];
  const [themeIndex, setThemeIndex] = useState(0);

  const currentTheme = themes[themeIndex];
  
  
  useEffect(() => {
    const body = document.body;
    // Remove all theme classes first
    themes.forEach((theme) => body.classList.remove(theme));

    // Add the current one
    body.classList.add(currentTheme);
  }, [currentTheme]);
  const handleSliderClick = (index) => {
    setThemeIndex(index);
  };
  return (
    <div className='flex ${className}'>
      {/* Toggle Slider */}
      <div className="w-32">
        <div className="flex justify-between text-sm mb-1 px-2">
          <span>1</span>
          <span>2</span>
          <span>3</span>
        </div>

        <div
          className="relative right-1.5 w-35 h-8 bg-[var(--toggle-bg)] rounded-full cursor-pointer px-2 flex items-center"
        >
          {/* Sliding circle */}
          <div
            className={`absolute top-0.8 w-6 h-6 rounded-full bg-[var(--toggle-color)] shadow-md transition-all duration-300`}
            style={{
              left: `calc(${themeIndex * 40}% + 0.2rem)`,
              boxShadow: `0 2px var(--toggle-shadow)`,
            }}
          ></div>

          {/* Clickable sections */}
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              onClick={() => handleSliderClick(i)}
              className="w-1/3 h-full z-10"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Toggle;
