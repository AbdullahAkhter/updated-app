import{Text,View,Image,TouchableOpacity}from "react-native"
import { useRouter } from "expo-router"
export default function Try(){
    const router=useRouter();
    return(
        <View>
              <View
                            style={{
                                flexDirection: "row",
                               gap:100,
                                paddingHorizontal: 20,
                                marginTop: 35
                            }}>
            
                           <TouchableOpacity
                           onPress={()=>router.back()}
                           >
                            <Image
                                source={require("../assets/images/arrow12.png")}
                                style={{
                                    width: 24,
                                    height: 24
                                }} />
                                </TouchableOpacity>
            
                            <Text
                                style={{
                                    fontSize: 18,
                                    fontWeight: "600"
            
            
                                }}>Try boards</Text>
                                </View>

                                 <View
                style={{
                    flexDirection: "row",
                    paddingHorizontal: 20,
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: 25
                }}>
                <Text
                    style={{
                        fontWeight: "500",
                        fontSize: 17
                    }}>
                    In progress</Text>
                <Image
                    source={require("../assets/images/vertical.png")}
                    style={{
                        width: 20,
                        height: 20
                    }} />
            </View>




            <View
                style={{
                    marginHorizontal: 15,
                    marginTop: 30,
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
                        backgroundColor: "rgba(36, 161, 156, 1)",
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
                                source={require("../assets/images/flaghollow.png")}
                                style={{
                                    width: 20,
                                    height: 20,
                                }} />
                            <Text
                                style={{ fontSize: 14 }}>Priority Task 1</Text>
                        </View>
                        <Image
                            source={require("../assets/images/horizontal.png")}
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
                        source={require("../assets/images/circle.png")}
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
                                source={require("../assets/images/clock.png")}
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
                                source={require("../assets/images/Chat.png")}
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
                                source={require("../assets/images/tabicon1.png")}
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
                        backgroundColor: "rgba(234, 67, 53, 1)",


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
                                source={require("../assets/images/flaghollow.png")}
                                style={{
                                    width: 20,
                                    height: 20,
                                }} />
                            <Text
                                style={{ fontSize: 14 }}>Priority Task 1</Text>
                        </View>
                        <Image
                            source={require("../assets/images/horizontal.png")}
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
                        source={require("../assets/images/circleRed.png")}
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
                                source={require("../assets/images/clock.png")}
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
                                source={require("../assets/images/Chat.png")}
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
                                source={require("../assets/images/tabicon1.png")}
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
           
        </View>
    )
}