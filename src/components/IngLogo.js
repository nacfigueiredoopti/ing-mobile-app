import React from 'react';
import Svg, { Circle, Path, G } from 'react-native-svg';

const IngLogo = ({ width = 40, height = 40 }) => {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 175 45"
      style={{ overflow: 'visible' }}
    >
      <G>
        {/* Orange background circle */}
        <Circle
          cx="22.5"
          cy="22.5"
          r="22.5"
          fill="#FF6200"
        />

        {/* ING text in white - simplified paths */}
        {/* I */}
        <Path
          d="M 14 12 L 17 12 L 17 33 L 14 33 Z"
          fill="#FFFFFF"
        />

        {/* N */}
        <Path
          d="M 20 12 L 23 12 L 23 33 L 20 33 Z M 27 12 L 30 12 L 30 33 L 27 33 Z M 22 12 L 28 28 L 28 12 L 30 12 L 30 33 L 28 33 L 22 17 L 22 33 L 20 33 L 20 12 Z"
          fill="#FFFFFF"
        />

        {/* G */}
        <Path
          d="M 35 18 C 35 14 37 12 41 12 C 44 12 46 13 47 15 L 45 17 C 44 15 43 14 41 14 C 39 14 37 15 37 18 L 37 27 C 37 30 39 31 41 31 L 41 24 L 44 24 L 44 33 C 43 33 42 33 41 33 C 37 33 35 31 35 27 Z"
          fill="#FFFFFF"
        />
      </G>
    </Svg>
  );
};

export default IngLogo;
