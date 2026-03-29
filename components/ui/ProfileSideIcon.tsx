import { Link } from "expo-router"
import { Image, ImageSourcePropType } from "react-native"

export default function ProfileSideIcon({ iconUrl, width=40, height=40 }: { iconUrl: ImageSourcePropType; width?: number; height?: number }) {
    return (
        <Link href={"/(tabs)/Profile"}>
            <Image source={iconUrl} style={{ width: width, height: height, resizeMode: 'contain' }} />
        </Link>
    )
}
