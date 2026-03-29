import { StyleProp, View, ViewStyle } from "react-native";
import Svg, { Path } from "react-native-svg";

export default function SearchIcon({
    color = "#B3A68F",
    width = 44,
    height = 44,
}: { width?: number, height?: number, color?: string }) {
    return (
        <Svg style={{
            marginLeft: 14,
            justifyContent: "center",
            alignItems: "center",
            position: "absolute",
            top: 14,
        }} width={width} height={height} viewBox="0 0 44 44" fill="none">
            <Path d="M34 34L28.2094 28.2094M28.2094 28.2094C29.1999 27.2189 29.9856 26.043 30.5217 24.7488C31.0577 23.4547 31.3336 22.0676 31.3336 20.6668C31.3336 19.266 31.0577 17.879 30.5217 16.5848C29.9856 15.2906 29.1999 14.1147 28.2094 13.1242C27.2189 12.1337 26.043 11.348 24.7488 10.812C23.4547 10.2759 22.0676 10 20.6668 10C19.266 10 17.879 10.2759 16.5848 10.812C15.2906 11.348 14.1147 12.1337 13.1242 13.1242C11.1238 15.1247 10 17.8378 10 20.6668C10 23.4958 11.1238 26.209 13.1242 28.2094C15.1247 30.2098 17.8378 31.3336 20.6668 31.3336C23.4958 31.3336 26.209 30.2098 28.2094 28.2094Z" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
    )
}
