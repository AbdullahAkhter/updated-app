import { View, Text, TouchableOpacity, Image, Modal, StyleSheet, TextInput } from "react-native"
import { StatusBar } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router"


import TypingDetail from "../../components/typingTask";


export default function Direct_inbox() {
    const [visible, setvisible] = useState(false);
    const [visible2, setVisible2] = useState(false);
    const [visible3, setvisible3] = useState(false)

    const router = useRouter()
    return (
        <View
            style={{
                flex: 1,

            }}>
            <StatusBar backgroundColor="white" barStyle="dark-content" />


            <View
                style={{
                    marginTop: 50,
                    paddingHorizontal: 20,
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                }}>
                <TouchableOpacity
                    onPress={() => router.push('/index')}>
                    <Image
                        source={require("../../assets/images/arrow.png")}
                        style={{
                            width: 20,
                            height: 20
                        }}
                    />
                </TouchableOpacity>
                <Text
                    style={{
                        fontSize: 20,
                        fontWeight: 'bold',


                    }}>Inbox</Text>
                <TouchableOpacity>
                    <Image
                        source={require("../../assets/images/search1.png")}
                        style={{
                            width: 20,
                            height: 20
                        }} />

                </TouchableOpacity>

            </View>

            <View
                style={{
                    marginHorizontal: 15,
                    marginTop: 20,
                    width: 327,
                    height: 138,
                    backgroundColor: "white",
                    borderWidth: 1,
                    borderColor: "white",


                    borderTopLeftRadius: 10,
                    borderTopRightRadius: 10,

                }}>
                <View
                    style={{
                        position: "absolute",
                        bottom: 110,
                        width: 328,
                        height: 40,
                        backgroundColor: "green",
                        paddingHorizontal: 15,
                        borderWidth: 1,
                        borderColor: "white",
                        borderTopLeftRadius: 10,
                        borderTopRightRadius: 10,
                        paddingTop: 8



                    }}>
                    <View
                        style={{
                            flexDirection: 'row',
                            justifyContent: "space-between"
                        }}>

                        <View
                            style={{
                                flexDirection: "row",
                                gap: 3
                            }}>
                            <Image
                                source={require("../../assets/images/flaghollow.png")}
                                style={{
                                    width: 20,
                                    height: 20,
                                }} />
                            <Text
                                style={{ fontSize: 14 }}>Priority Task 1</Text>
                        </View>
                        <Image
                            source={require("../../assets/images/horizontal.png")}
                            style={{
                                width: 20,
                                height: 20,
                            }} />

                    </View>

                </View>
                <View
                    style={{
                        paddingHorizontal: 15,
                        marginTop: 50,
                        flexDirection: "row",
                        alignItems: 'center',
                        gap: 10
                    }}>


                    <Image
                        source={require("../../assets/images/circle.png")}
                        style={{
                            width: 18,
                            height: 18,
                        }} />
                    <Text
                        style={{
                            fontSize: 20,
                            fontWeight: "bold",


                        }}>Masly Website Project</Text>
                </View>
                <View
                    style={{
                        marginTop: 10,
                        marginLeft: 15,
                        height: 1,
                        backgroundColor: "black",
                        opacity: 0.2,
                        width: 300
                    }}></View>
                <View
                    style={{
                        marginTop: 10,
                        paddingHorizontal: 15,
                        flexDirection: "row",
                        justifyContent: "space-between"
                    }}>
                    <View
                        style={{
                            flexDirection: 'row',
                            gap: 5
                        }}>
                        <View
                            style={{
                                flexDirection: "row",
                                gap: 2,
                                alignItems: "center"
                            }}>
                            <Image
                                source={require("../../assets/images/clock.png")}
                                style={{
                                    width: 16,
                                    height: 16,
                                }} />
                            <Text
                                style={{ color: "red" }}>
                                8.30</Text>

                        </View>

                        <View
                            style={{
                                flexDirection: "row",
                                gap: 2,
                                alignItems: "center"
                            }}>
                            <Image
                                source={require("../../assets/images/Chat.png")}
                                style={{
                                    width: 16,
                                    height: 16,
                                }} />
                            <Text>1</Text>

                        </View>

                        <View
                            style={{
                                flexDirection: "row",
                                gap: 2,
                                alignItems: "center"
                            }}>
                            <Image
                                source={require("../../assets/images/tabicon1.png")}
                                style={{
                                    width: 16,
                                    height: 16,
                                }} />
                            <Text>2</Text>

                        </View>
                    </View>
                    <View>
                        <Text>26 May,2025</Text>
                    </View>

                </View>
            </View>
            <View
                style={{
                    marginHorizontal: 15,

                    marginTop: 30,
                    width: 327,
                    height: 138,
                    backgroundColor: "white"
                }}>
                <View
                    style={{
                        position: "absolute",
                        bottom: 110,
                        width: 327,
                        height: 40,
                        paddingHorizontal: 15,
                        paddingTop: 8,
                        borderWidth: 1,
                        borderColor: "white",
                        borderTopLeftRadius: 10,
                        borderTopRightRadius: 10,
                        backgroundColor: "red",


                    }}>
                    <View
                        style={{
                            flexDirection: 'row',
                            justifyContent: "space-between"
                        }}>

                        <View
                            style={{
                                flexDirection: "row",
                                gap: 3
                            }}>
                            <Image
                                source={require("../../assets/images/flaghollow.png")}
                                style={{
                                    width: 20,
                                    height: 20,
                                }} />
                            <Text
                                style={{ fontSize: 14 }}>Priority Task 1</Text>
                        </View>
                        <Image
                            source={require("../../assets/images/horizontal.png")}
                            style={{
                                width: 20,
                                height: 20,
                            }} />

                    </View>


                </View>
                <View
                    style={{
                        paddingHorizontal: 15,
                        marginTop: 50,
                        flexDirection: "row",
                        gap: 10,
                        alignItems: 'center'
                    }}>


                    <Image
                        source={require("../../assets/images/circleRed.png")}
                        style={{
                            width: 18,
                            height: 18,


                        }} />
                    <Text
                        style={{
                            fontSize: 20,
                            fontWeight: "bold",

                        }}>Medical Design System</Text>
                </View>
                <View
                    style={{}}

                >

                </View>
                <View
                    style={{
                        marginTop: 10,
                        marginLeft: 15,
                        height: 1,
                        width: 300,
                        backgroundColor: "black",
                        opacity: 0.2
                    }}></View>
                <View
                    style={{
                        marginTop: 10,
                        paddingHorizontal: 15,
                        flexDirection: "row",
                        justifyContent: "space-between"
                    }}>
                    <View
                        style={{
                            flexDirection: 'row',
                            gap: 5
                        }}>
                        <View
                            style={{
                                flexDirection: "row",
                                gap: 2,
                                alignItems: "center"
                            }}>
                            <Image
                                source={require("../../assets/images/clock.png")}
                                style={{
                                    width: 16,
                                    height: 16
                                }} />
                            <Text
                                style={{ color: "red" }}
                            >8.30 am</Text>

                        </View>

                        <View
                            style={{
                                flexDirection: "row",
                                alignItems: "center",
                                gap: 2
                            }}>
                            <Image
                                source={require("../../assets/images/Chat.png")}
                                style={{
                                    width: 16,
                                    height: 16
                                }} />
                            <Text>1</Text>

                        </View>

                        <View
                            style={{
                                flexDirection: "row",
                                gap: 2,
                                alignItems: "center"
                            }}>
                            <Image
                                source={require("../../assets/images/tabicon1.png")}
                                style={{
                                    width: 16,
                                    height: 16
                                }} />
                            <Text>2</Text>

                        </View>
                    </View>
                    <View>
                        <Text>26 May,2025</Text>
                    </View>

                </View>
            </View>
            <TouchableOpacity
                style={{
                    flexDirection: "row",
                    justifyContent: "flex-end",
                    paddingRight: 10,
                    marginTop: 30,
                    paddingRight: 20
                }}
                onPress={() => { setvisible(!visible) }}>

                <Image
                    source={require("../../assets/images/AddTask.png")}
                    style={{
                        width: 48,
                        height: 48
                    }} />

            </TouchableOpacity>
            
                 {visible?
                    <TypingDetail/>:null}
                
        
            

        </View >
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
        height: 630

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
        borderRadius:15,

        height: 168

    },
});