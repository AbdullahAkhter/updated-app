import { Text, View, Image, TouchableOpacity } from "react-native"
import { useRouter } from "expo-router"
export default function Calender() {
    const router = useRouter();
    return (
        <View
            style={{
                flex: 1
            }}>
            <View
                style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    paddingHorizontal: 20,
                    marginTop: 50
                }}>


                <Image
                    source={require("../../assets/images/arrow12.png")}
                    style={{
                        width: 24,
                        height: 24
                    }} />

                <Text
                    style={{
                        fontSize: 17,
                        fontWeight:"bold"
                        
                       
                    }}>Upcoming</Text>
                <Image
                    source={require("../../assets/images/search12.png")}
                    style={{
                        width: 24,
                        height: 25,
                    }} />
            </View>
            <View
                style={{
                    flexDirection: "row",
                    justifyContent: 'space-between',
                    paddingHorizontal: 20,
                    marginTop: 30
                }}>
                <Text
                    style={{
                        fontSize: 17
                    }}>Today.Wednesday</Text>
                <Text
                    style={{
                        fontSize: 17,
                        color: "rgba(36, 161, 156, 1)"
                    }}>
                    Reschedule</Text>
            </View>
            <View
                style={{
                    height: 1, width: "100%",
                    backgroundColor: "black",
                    opacity: 0.2,
                    marginTop: 15
                }}></View>
            <View>
                <View
                    style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                        paddingHorizontal: 20,
                        marginTop: 10
                    }}>
                    <View
                        style={{
                            flexDirection: "row",
                            gap: 10,
                            alignItems: 'center'

                        }}>
                        <Image
                            source={require("../../assets/images/circle.png")}
                            style={{
                                width: 20,
                                height: 20
                            }} />
                        <Text
                            style={{
                                fontSize: 18,
                               fontWeight:"bold"


                            }}>Masyla Web Project</Text>
                    </View>
                    <Image
                        source={require("../../assets/images/framehor.png")}
                        style={{
                            width: 24,
                            height: 24
                        }} />
                </View>
                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: "space-between",
                        paddingHorizontal: 20,
                        marginTop: 17
                    }}>
                    <View
                        style={{
                            flexDirection: 'row',
                            gap: 4,
                            alignItems: "center",

                        }}>
                        <Image
                            source={require("../../assets/images/Alarm.png")}
                            style={{ height: 17, width: 17 }} />
                        <Text
                            style={{
                                color: "red",
                                fontSize: 17
                            }}>8.00 AM</Text>
                    </View>
                    <View
                        style={{
                            flexDirection: 'row',
                            gap: 4,
                            alignItems: "center"
                        }}>
                        <View
                            style={{
                                flexDirection: 'row',
                                gap: 4,
                                alignItems: "center"
                            }}>
                            <Image
                                source={require("../../assets/images/Chat.png")

                                }
                                style={{
                                    width: 17,
                                    height: 17
                                }} />
                            <Text
                                style={{
                                    fontSize: 17
                                }}>1</Text>
                        </View>
                        <View
                            style={{
                                flexDirection: 'row',
                                gap: 4,
                                alignItems: "center"
                            }}>
                            <Image
                                source={require("../../assets/images/tabicon1.png")

                                }
                                style={{
                                    width: 17,
                                    height: 17
                                }} />
                            <Text
                                style={{ fontSize: 17 }}>2</Text>
                        </View>

                    </View>

                </View>
                <View
                    style={{
                        height: 1, width: "100%",
                        backgroundColor: "black",
                        opacity: 0.2,
                        marginTop: 15
                    }}></View>
                <View
                    style={{
                        paddingHorizontal: 20,
                        marginTop: 15
                    }}>
                    <Text
                        style={{
                            fontSize: 20,
                            color: 'gray'
                        }}>8 Apr 2022.Thursday</Text>

                    <View
                        style={{
                            height: 1, width: "100%",
                            backgroundColor: "black",
                            opacity: 0.2,
                            marginTop: 15
                        }}></View>
                </View>

                <View
                    style={{
                        paddingHorizontal: 20,
                        marginTop: 15
                    }}>
                    <Text
                        style={{
                            fontSize: 20,
                            color: 'gray'
                        }}>9 Apr 2022.Friday</Text>

                    <View
                        style={{
                            height: 1, width: "100%",
                            backgroundColor: "black",
                            opacity: 0.2,
                            marginTop: 15
                        }}></View>
                </View>

                <View
                    style={{
                        paddingHorizontal: 20,
                        marginTop: 15
                    }}>
                    <Text
                        style={{
                            fontSize: 20,
                            color: 'gray'
                        }}>10 Apr 2022.Saturday</Text>

                    <View
                        style={{
                            height: 1, width: "100%",
                            backgroundColor: "black",
                            opacity: 0.2,
                            marginTop: 15
                        }}></View>
                </View>

            </View>

             <View>
                <View
                    style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                        paddingHorizontal: 20,
                        marginTop: 10
                    }}>
                    <View
                        style={{
                            flexDirection: "row",
                            gap: 10,
                            alignItems: 'center'

                        }}>
                        <Image
                            source={require("../../assets/images/circle.png")}
                            style={{
                                width: 20,
                                height: 20
                            }} />
                        <Text
                            style={{
                                fontSize: 18,
                               fontWeight:"bold"


                            }}>Medical Web Project</Text>
                    </View>
                    <Image
                        source={require("../../assets/images/framehor.png")}
                        style={{
                            width: 24,
                            height: 24
                        }} />
                </View>
                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: "space-between",
                        paddingHorizontal: 20,
                        marginTop: 17
                    }}>
                    <View
                        style={{
                            flexDirection: 'row',
                            gap: 4,
                            alignItems: "center",

                        }}>
                        <Image
                            source={require("../../assets/images/Alarm.png")}
                            style={{ height: 17, width: 17 }} />
                        <Text
                            style={{
                                color: "red",
                                fontSize: 17
                            }}>8.00 AM</Text>
                    </View>
                    <View
                        style={{
                            flexDirection: 'row',
                            gap: 4,
                            alignItems: "center"
                        }}>
                        <View
                            style={{
                                flexDirection: 'row',
                                gap: 4,
                                alignItems: "center"
                            }}>
                            <Image
                                source={require("../../assets/images/Chat.png")

                                }
                                style={{
                                    width: 17,
                                    height: 17
                                }} />
                            <Text
                                style={{
                                    fontSize: 17
                                }}>1</Text>
                        </View>
                        <View
                            style={{
                                flexDirection: 'row',
                                gap: 4,
                                alignItems: "center"
                            }}>
                            <Image
                                source={require("../../assets/images/tabicon1.png")

                                }
                                style={{
                                    width: 17,
                                    height: 17
                                }} />
                            <Text
                                style={{ fontSize: 17 }}>2</Text>
                        </View>

                    </View>

                </View>
                <View
                    style={{
                        height: 1, width: "100%",
                        backgroundColor: "black",
                        opacity: 0.2,
                        marginTop: 15
                    }}></View>
                <View
                    style={{
                        paddingHorizontal: 20,
                        marginTop: 15
                    }}>
                    <Text
                        style={{
                            fontSize: 20,
                            color: 'gray'
                        }}>11 Apr 2022.Sunday</Text>

                    <View
                        style={{
                            height: 1, width: "100%",
                            backgroundColor: "black",
                            opacity: 0.2,
                            marginTop: 15
                        }}></View>
                </View>

                <View
                    style={{
                        paddingHorizontal: 20,
                        marginTop: 15
                    }}>
                    <Text
                        style={{
                            fontSize: 20,
                            color: 'gray'
                        }}>12 Apr 2022.Monday</Text>

                    <View
                        style={{
                            height: 1, width: "100%",
                            backgroundColor: "black",
                            opacity: 0.2,
                            marginTop: 15
                        }}></View>
                </View>

                

            </View>

        </View>
    )
}