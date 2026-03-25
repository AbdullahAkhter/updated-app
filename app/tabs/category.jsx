import { Text, View, Image } from "react-native"
export default function Category() {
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
                    marginTop: 35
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
                        fontWeight: "bold"


                    }}>Filters & Labels</Text>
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
                    paddingHorizontal: 20,
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: 25
                }}>
                <Text
                    style={{
                        fontWeight: "bold",
                        fontSize: 16
                    }}>
                    Filter your task</Text>
                <Image
                    source={require("../../assets/images/plusPoint.png")}
                    style={{
                        width: 20,
                        height: 20
                    }} />
            </View>
            <View
                style={{
                    paddingHorizontal: 15,
                    marginTop: 15,
                    gap: 10
                }}>

                <View
                    style={{
                        flexDirection: "row",
                        gap: 9,
                        alignItems: "center"
                    }}>
                    <Image
                        source={require("../../assets/images/Filter.png")}
                        style={{
                            width: 17,
                            height: 17
                        }} />
                    <Text
                        style={{
                            color: "gray",
                            fontSize: 17
                        }}>Assigned to me</Text>
                </View>
                <View
                    style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "center"

                    }}>
                    <View
                        style={{
                            flexDirection: "row",
                            gap: 9,
                            alignItems: "center"

                        }}>
                        <Image
                            source={require("../../assets/images/fire.png")}
                            style={{
                                width: 17,
                                height: 17
                            }} />
                        <Text
                            style={{
                                color: "gray",
                                fontSize: 17
                            }}>Priority 1</Text>
                    </View>
                    <Text>1</Text>
                </View>
                <View
                    style={{
                        flexDirection: "row",
                        justifyContent:"space-between",
                        alignItems: "center"
                    }}>
                        <View
                         style={{
                        flexDirection: "row",
                        gap: 9,
                        alignItems: "center"
                    }}>
                    <Image
                        source={require("../../assets/images/nice.png")}
                        style={{
                            width: 17,
                            height: 17
                        }} />
                    <Text
                        style={{
                            color: "gray",
                            fontSize: 17
                        }}>Priority 3</Text>
                        </View>
                        <Text>1</Text>
                </View>
                <View
                    style={{
                        flexDirection: "row",
                        gap: 9,
                        alignItems: "center"
                    }}>
                    <Image
                        source={require("../../assets/images/Setting.png")}
                        style={{
                            width: 17,
                            height: 17
                        }} />
                    <Text
                        style={{
                            color: "gray",
                            fontSize: 17
                        }}>Manage Filter</Text>
                </View>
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
                        fontWeight: "bold",
                        fontSize: 16
                    }}>
                    Labels</Text>
                <Image
                    source={require("../../assets/images/plusPoint.png")}
                    style={{
                        width: 20,
                        height: 20
                    }} />
            </View>
            <View
            style={{
                paddingHorizontal:15,
                marginTop:20,
                gap:10
            }}>
             <View
                    style={{
                        flexDirection: "row",
                        gap: 9,
                        alignItems: "center"
                    }}>
                    <Image
                        source={require("../../assets/images/task.png")}
                        style={{
                            width: 17,
                            height: 17
                        }} />
                    <Text
                        style={{
                            color: "gray",
                            fontSize: 17
                        }}>Masana labels</Text>
                </View>

                <View
                    style={{
                        flexDirection: "row",
                        gap: 9,
                        alignItems: "center"
                    }}>
                    <Image
                        source={require("../../assets/images/Setting.png")}
                        style={{
                            width: 17,
                            height: 17
                        }} />
                    <Text
                        style={{
                            color: "gray",
                            fontSize: 17
                        }}>Manage Labels</Text>
                </View>
                </View>

        </View>
    )
}