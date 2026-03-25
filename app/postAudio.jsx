import { Audio } from "expo-av";
import { useState } from "react";
import { Image, ImageBackground, Modal, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import useKeyboard from "../components/keyboard";
import Reaction from "./reaction";

export default function PostAudio({ setsendvisibleAudio, recordedURI }) {
    const { keyboardHeight, keyboardVisible } = useKeyboard()
    const [visible, setvisible] = useState(true);
    const [ReactionInterface, showReactionInterface] = useState(false)

    const playSound = async () => {
        const { sound } = await Audio.Sound.createAsync(
            { uri: recordedURI }
        );

        await sound.playAsync();
    };
    return (
        <View
            style={{
                flex: 1
            }}>
            <Modal
                visible={visible}
                transparent={true}
                animationType="slide"
                statusBarTranslucent={true}
            >


                <View style={{
                    flex: 1,
                    marginTop: 0,
                    justifyContent: "flex-end",
                    backgroundColor: null
                }}>

                    <View style={styles.bottomSheet}>

                        <View
                            style={{
                                flexDirection: "row",
                                justifyContent: "space-between",
                                paddingHorizontal: 25,
                                marginTop: 17
                            }}>

                            <Text
                                style={{
                                    fontSize: 20,
                                    fontWeight: "black",

                                }}>Comment</Text>
                            <TouchableOpacity
                                onPress={() => setsendvisibleAudio(false)}>
                                <Image
                                    source={require("../assets/images/close.png")}
                                    style={{
                                        width: 24,
                                        height: 24
                                    }} />
                            </TouchableOpacity>
                        </View>
                        <View
                            style={{
                                flexDirection: "row",
                                justifyContent: "space-between",
                                paddingHorizontal: 20,
                                marginTop: 30
                            }}>
                            <ImageBackground
                                source={require("../assets/images/ellipse.png")}
                                style={{
                                    width: 40,
                                    height: 40,
                                    justifyContent: "center",
                                    alignItems: "center"
                                }}>
                                <Text
                                    style={{
                                        fontSize: 20,
                                        fontWeight: "bold",
                                        color: "white"
                                    }}>F</Text>
                            </ImageBackground>
                            <View>
                                <View
                                    style={{
                                        flexDirection: "row",
                                        gap: 10,
                                        alignItems: "center"
                                    }}>
                                    <Text>Fintella Anasa</Text>
                                    <Text>Today,2:40PM</Text>
                                </View>
                                <Text
                                    style={{
                                        fontSize: 20,

                                        elevation: 8
                                    }}>Please send photo...</Text>
                            </View>

                            <Image
                                source={require("../assets/images/vertical.png")}
                                style={{
                                    width: 24,
                                    height: 24
                                }}
                            />




                        </View>


                        <View
                            style={{
                                flexDirection: "row",
                                justifyContent: "space-between",
                                paddingHorizontal: 20,
                                marginTop: 30
                            }}>
                            <Image
                                source={require("../assets/images/ellipse2.png")}
                                style={{
                                    width: 40,
                                    height: 40,
                                    justifyContent: "center",
                                    alignItems: "center"
                                }} />


                            <View>
                                <View
                                    style={{
                                        flexDirection: "row",
                                        gap: 10,
                                        alignItems: "center"
                                    }}>
                                    <Text>Fintella Anasa</Text>
                                    <Text>Today,2:40PM</Text>
                                </View>
                                <TouchableOpacity>
                               <Image
                               source={require("../assets/images/audio.png")}
                               style={{width:327,
                                height:56
                               }}/>
                               </TouchableOpacity>
                            </View>

                            <Image
                                source={require("../assets/images/vertical.png")}
                                style={{
                                    width: 24,
                                    height: 24
                                }}
                            />




                        </View>
                        <View
                            style={{
                                height: 1,
                                width: "100%",
                                backgroundColor: "black",
                                opacity: 0.2,
                                marginTop: 20
                            }}>

                        </View>
                        <View
                            style={{
                                paddingHorizontal: 20
                            }}>
                            <TextInput
                                placeholder="Typing..." />

                            <View
                                style={{
                                    flexDirection: "row",
                                    justifyContent: "space-between",

                                }}>
                                <Image
                                    source={require("../assets/images/frame.png")}
                                    style={{
                                        width: 24,
                                        height: 24
                                    }} />
                                <TouchableOpacity
                                    onPress={() => showReactionInterface(!ReactionInterface)}>

                                    <Image
                                        source={require("../assets/images/sender.png")}
                                        style={{
                                            width: 24,
                                            height: 24
                                        }} />
                                </TouchableOpacity>
                            </View>
                            <View
                                style={{
                                    height: 1,
                                    width: "100%",
                                    backgroundColor: "black",
                                    opacity: 0.2,
                                    marginTop: 10
                                }}>


                            </View>

                            {
                                keyboardVisible ?
                                    <Image
                                        source={require("../assets/images/group111.png")}
                                        style={{
                                            width: "100%",
                                            height: 25,
                                            marginTop: 10
                                        }} /> : null}

                        </View>


                    </View>
                </View>
            </Modal>
            {
                ReactionInterface ?
                    <Reaction setsendvisibleAudio={setsendvisibleAudio} recordedURI={recordedURI} /> : null}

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


    },
    bottomSheet: {
        backgroundColor: "white",
        padding: 10,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        height: 450

    },
});