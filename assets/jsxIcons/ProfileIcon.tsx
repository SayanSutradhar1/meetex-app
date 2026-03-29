import React from 'react';
import Svg, { Path } from 'react-native-svg';

export default function ProfileIcon({ color = '#828386', width = 27, height = 27 }: { color?: string; width?: number; height?: number }): React.JSX.Element {
    return (
        <Svg width={width} height={height} viewBox="0 0 27 27" fill="none">
            <Path
                d="M1.125 22.125C1.125 20.5337 1.75714 19.0076 2.88236 17.8824C4.00758 16.7571 5.5337 16.125 7.125 16.125H19.125C20.7163 16.125 22.2424 16.7571 23.3676 17.8824C24.4929 19.0076 25.125 20.5337 25.125 22.125C25.125 22.9206 24.8089 23.6837 24.2463 24.2463C23.6837 24.8089 22.9206 25.125 22.125 25.125H4.125C3.32935 25.125 2.56629 24.8089 2.00368 24.2463C1.44107 23.6837 1.125 22.9206 1.125 22.125Z"
                stroke={color}
                strokeWidth="2.25"
                strokeLinejoin="round"
            />
            <Path
                d="M13.125 10.125C15.6103 10.125 17.625 8.11028 17.625 5.625C17.625 3.13972 15.6103 1.125 13.125 1.125C10.6397 1.125 8.625 3.13972 8.625 5.625C8.625 8.11028 10.6397 10.125 13.125 10.125Z"
                stroke={color}
                strokeWidth="2.25"
            />
        </Svg>
    )
}
