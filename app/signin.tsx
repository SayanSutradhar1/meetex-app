import { FontAwesome, Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Signin = () => {
    const [secure, setSecure] = useState(true);
    const [remember, setRemember] = useState(false);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.card}>
                {/* Title */}
                <Text style={styles.title}>Get Started now</Text>
                <Text style={styles.subtitle}>
                    Create an account or log in to explore our app
                </Text>

                {/* Google Button */}
                <TouchableOpacity style={styles.socialBtn}>
                    <FontAwesome name="google" size={18} color="#DB4437" />
                    <Text style={styles.socialText}>Sign in with Google</Text>
                </TouchableOpacity>

                {/* Facebook Button */}
                <TouchableOpacity style={styles.socialBtn}>
                    <FontAwesome name="facebook" size={18} color="#1877F2" />
                    <Text style={styles.socialText}>Sign in with Facebook</Text>
                </TouchableOpacity>

                {/* OR Divider */}
                <View style={styles.dividerRow}>
                    <View style={styles.line} />
                    <Text style={styles.or}>OR</Text>
                    <View style={styles.line} />
                </View>

                {/* Email */}
                <Text style={styles.label}>Email</Text>
                <TextInput
                    placeholder="loisbecket@gmail.com"
                    placeholderTextColor="#777"
                    style={styles.input}
                />

                {/* Password */}
                <Text style={styles.label}>Password</Text>
                <View style={styles.passwordWrapper}>
                    <TextInput
                        placeholder="******"
                        placeholderTextColor="#777"
                        secureTextEntry={secure}
                        style={styles.passwordInput}
                    />
                    <TouchableOpacity onPress={() => setSecure(!secure)}>
                        <Ionicons
                            name={secure ? "eye-off" : "eye"}
                            size={20}
                            color="#888"
                        />
                    </TouchableOpacity>
                </View>

                {/* Remember + Forgot */}
                <View style={styles.row}>
                    <TouchableOpacity
                        style={styles.rememberRow}
                        onPress={() => setRemember(!remember)}
                    >
                        <View style={[styles.checkbox, remember && styles.checked]} />
                        <Text style={styles.rememberText}>Remember me</Text>
                    </TouchableOpacity>

                    <TouchableOpacity>
                        <Text style={styles.forgot}>Forgot Password ?</Text>
                    </TouchableOpacity>
                </View>

                {/* Login Button */}
                <TouchableOpacity style={styles.loginBtn}>
                    <Text style={styles.loginText}>Log In</Text>
                </TouchableOpacity>

                {/* Signup */}
                <Text style={styles.signup}>
                    Don’t have an account?{" "}
                    <Text style={styles.signupLink}>Sign Up</Text>
                </Text>
            </View>
        </SafeAreaView>
    );
};

export default Signin;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0A0F1C",
        justifyContent: "center",
        padding: 20,
    },
    card: {
        backgroundColor: "#0D1B2A",
        borderRadius: 20,
        padding: 20,
    },
    title: {
        color: "#FF7A2F",
        fontSize: 24,
        fontWeight: "700",
        textAlign: "center",
    },
    subtitle: {
        color: "#9CA3AF",
        textAlign: "center",
        marginVertical: 10,
    },
    socialBtn: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 1,
        borderColor: "#2C3E50",
        padding: 12,
        borderRadius: 12,
        marginTop: 10,
    },
    socialText: {
        color: "#E5E7EB",
        marginLeft: 10,
    },
    dividerRow: {
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 15,
    },
    line: {
        flex: 1,
        height: 1,
        backgroundColor: "#2C3E50",
    },
    or: {
        marginHorizontal: 10,
        color: "#9CA3AF",
    },
    label: {
        color: "#9CA3AF",
        marginTop: 10,
        marginBottom: 5,
    },
    input: {
        borderWidth: 1,
        borderColor: "#2C3E50",
        borderRadius: 10,
        padding: 12,
        color: "#fff",
    },
    passwordWrapper: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#2C3E50",
        borderRadius: 10,
        paddingHorizontal: 12,
    },
    passwordInput: {
        flex: 1,
        paddingVertical: 12,
        color: "#fff",
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 10,
        alignItems: "center",
    },
    rememberRow: {
        flexDirection: "row",
        alignItems: "center",
    },
    checkbox: {
        width: 16,
        height: 16,
        borderWidth: 1,
        borderColor: "#888",
        marginRight: 6,
    },
    checked: {
        backgroundColor: "#FF7A2F",
    },
    rememberText: {
        color: "#9CA3AF",
    },
    forgot: {
        color: "#FF7A2F",
    },
    loginBtn: {
        backgroundColor: "#3B82F6",
        padding: 14,
        borderRadius: 12,
        marginTop: 20,
        alignItems: "center",
    },
    loginText: {
        color: "#fff",
        fontWeight: "600",
    },
    signup: {
        textAlign: "center",
        marginTop: 15,
        color: "#9CA3AF",
    },
    signupLink: {
        color: "#FF7A2F",
        fontWeight: "600",
    },
});