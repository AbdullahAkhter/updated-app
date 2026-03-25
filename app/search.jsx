import { useRouter } from "expo-router";
import { useState } from "react";
import { Image, Modal, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import useKeyboard from "../components/keyboard";

export default function Search() {
    const { keyboardHeight, keyboardVisible } = useKeyboard();
    const [toogleflag, setflag] = useState(false)
    const router = useRouter();
    const [close, setclose] = useState(true)

    const handleflag = () => {
        setflag(!toogleflag)
    }
    return (

        <View
            style={{

                flex: 1




            }}>
            <Modal
                visible={close}
                transparent={true}
                animationType="slide"
                statusBarTranslucent={true}
            >
                <View
                    style={styles.modalOverlay}>
                    <View
                        style={{
                            marginTop: 10,
                            flexDirection: "row",
                            justifyContent: "flex-end",
                            paddingHorizontal: 20,
                            position:"absolute",
                            top:40,
                            right:10
                        }}>

                        <TouchableOpacity
                            style={{
                                width: 40,
                                height: 40,
                                borderRadius: 24,
                                backgroundColor: "white",
                                justifyContent: "center",
                                alignItems: "center"
                            }}
                            onPress={() => setclose(!close)}
                        >

                            <Image
                                source={require("../assets/images/close.png")}
                                style={{
                                    width: 24,
                                    height: 24
                                }} />
                        </TouchableOpacity>
                    </View>

                    <View
                        style={styles.bottomSheet2}>
                        <TextInput
                            value={"eg:Meeting with a client:"}
                            style={{
                                color: "gray",
                                fontSize: 17,
                                marginLeft: 20
                            }}
                        />

                        <TextInput
                            value={"Discription:"}
                            style={{
                                color: 'gray',
                                fontSize: 17,
                                marginLeft: 20
                            }}
                        />
                        <View
                            style={{
                                marginHorizontal: 10,
                                width: 270,
                                height: 50,
                                flexDirection: "row",
                                backgroundColor: 'white',


                                paddingHorizontal: 12,
                                alignItems: "center",
                                gap: 15
                            }}>
                            <TouchableOpacity
                                onPress={() => router.push("./inbox")}
                            >

                                <Image
                                    source={require("../assets/images/tabicon1.png")}
                                    style={{
                                        width: 25,
                                        height: 25,

                                    }} />
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={() => router.push("./calender")}
                            >
                                <Image
                                    source={require("../assets/images/calendar1.png")}
                                    style={{
                                        width: 25,
                                        height: 25
                                    }} />
                            </TouchableOpacity>
                            <Image
                                source={require("../assets/images/clock 1.png")}
                                style={{
                                    width: 25,
                                    height: 25
                                }} />
                            <TouchableOpacity
                                onPress={handleflag}>
                                {
                                    toogleflag ? <Image
                                        source={require("../assets/images/greenFlag.png")}
                                        style={{
                                            width: 25,
                                            height: 25
                                        }} /> : <Image
                                        source={require("../assets/images/goodflag.png")}
                                        style={{
                                            width: 25,
                                            height: 25
                                        }} />
                                }

                            </TouchableOpacity>
                            <TouchableOpacity>
                                <Image
                                    source={require("../assets/images/send.png")}
                                    style={{
                                        width: 27,
                                        height: 27,
                                        marginLeft: 125
                                    }} />
                            </TouchableOpacity>


                        </View>
                        <View
                            style={{
                                marginLeft: 15,
                                backgroundColor: 'black',
                                opacity: 0.2,
                                height: 1,
                                width: 310
                            }}>


                        </View>
                        {keyboardVisible?
                        <View
                            style={{
                                marginTop:20
                            }}>

                            <Image
                                source={require("../assets/images/group.png")}
                                style={{
                                    width: 308,
                                    height: 25,
                                    marginLeft: 17
                                }}
                            />
                        </View>
:null}
                        {
                            toogleflag ?
                                <View
                                    style={{

                                        width: 250,
                                        marginLeft: 10,
                                        position: "absolute",
                                        top: 195,
                                        backgroundColor: "white",
                                        gap: 7,
                                        paddingHorizontal: 12,
                                        marginLeft: 20,
                                        borderWidth: 1,
                                        borderColor: "#cdcdcd",

                                        borderRadius: 5
                                    }}>
                                    <View
                                        style={{
                                            flexDirection: "row",
                                            gap: 9,
                                            flex: 1,
                                            marginTop: 2
                                        }}>
                                        <Image
                                            source={require("../assets/images/image 17751.png")}
                                            style={{
                                                height: 20,
                                                width: 20
                                            }} />
                                        <Text
                                            style={{ color: "red" }}>Priority Task 1</Text>
                                    </View>
                                    <View
                                        style={{
                                            height: 1,
                                            width: 195,
                                            backgroundColor: "black",
                                            opacity: 0.2
                                        }}></View>
                                    <View
                                        style={{
                                            flexDirection: "row",
                                            gap: 7,
                                            flex: 1
                                        }}
                                    >
                                        <Image
                                            source={require("../assets/images/image 17752.png")}
                                            style={{
                                                height: 20,
                                                width: 20
                                            }} />
                                        <Text
                                            style={{
                                                color: "green"
                                            }}>Priority Task 2</Text>
                                    </View>
                                    <View
                                        style={{
                                            height: 1,
                                            width: 195,
                                            backgroundColor: "black",
                                            opacity: 0.2
                                        }}></View>
                                    <View
                                        style={{
                                            flexDirection: "row",
                                            gap: 7,
                                            flex: 1
                                        }}>
                                        <Image
                                            source={require("../assets/images/image 17753.png")}
                                            style={{
                                                height: 20,
                                                width: 20
                                            }} />
                                        <Text
                                            style={{ color: "blue" }}>Priority Task 3</Text>
                                    </View>
                                    <View
                                        style={{
                                            height: 1,
                                            width: 195,
                                            backgroundColor: "black",
                                            opacity: 0.2
                                        }}></View>
                                    <View
                                        style={{
                                            flexDirection: "row",
                                            gap: 7,
                                            flex: 1
                                        }}>
                                        <Image
                                            source={require("../assets/images/image 17754.png")}
                                            style={{
                                                height: 20,
                                                width: 20
                                            }} />
                                        <Text
                                            style={{ color: "black" }}>Priority Task 4</Text>
                                    </View>
                                    <View></View>

                                </View> : null}

                    </View>
                </View>

            </Modal>





        </View>


    )

}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    openBtn: {
        fontSize: 18,
        color: "blue",
    },
    modalOverlay: {
        flex: 1,
        marginTop: 0,
        justifyContent: "flex-end",  // 👈 Important (push to bottom)
        backgroundColor: "rgba(0,0,0,0.8)",
    },
    bottomSheet: {
        backgroundColor: "white",
        padding: 15,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        height: 430

    },

    bottomSheet2: {
        backgroundColor: "white",
        padding: 15,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        height: 400

    },
    title: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 20,
    },
    closeBtn: {
        color: "red",
    },
    modalOverlay1: {
        flex: 1,
        marginTop: 0,
        justifyContent: "center",  // 👈 Important (push to bottom)
        alignItems: "center",
        backgroundColor: "rgba(0,0,0,0.8)",
    },
    bottomSheet3: {
        backgroundColor: "white",
        padding: 15,
        width: 300,
        borderRadius: 15,

        height: 168

    },
});
