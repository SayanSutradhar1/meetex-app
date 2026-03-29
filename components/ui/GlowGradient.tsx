import Svg from "react-native-svg";
import { Defs, RadialGradient, Stop, Circle } from "react-native-svg";

const GlowGradiant = () => (
    <Svg
        height="500"
        width="500"
        style={{
            position: 'absolute',
            top: -120,
            right: -150,
            zIndex: 0,
        }}
    >
        <Defs>
            <RadialGradient id="grad" cx="60%" cy="40%" r="50%">
                <Stop offset="0%" stopColor="#ff6309" stopOpacity="0.2" />
                <Stop offset="100%" stopColor="#ff6309" stopOpacity="0" />
            </RadialGradient>
        </Defs>

        <Circle cx="200" cy="200" r="200" fill="url(#grad)" />
    </Svg>
)

export default GlowGradiant
