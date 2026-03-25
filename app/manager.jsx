import { View, Text, Image, TouchableOpacity, TextInput } from "react-native"
export default function Manager() {
    return (
        <View>
            <View
                style={{
                    flexDirection: "row",
                    gap: 100,
                    paddingHorizontal: 20,
                    marginTop: 35
                }}>

                <TouchableOpacity
                    onPress={() => router.back()}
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


                    }}>Manage Project</Text>
            </View>

            <View
                style={{
                    paddingHorizontal: 20,
                    marginTop: 50
                }}>
                <Text
                    style={{
                        fontSize: 17,
                        fontWeight: "500"
                    }}>Name of Project</Text>

                <TextInput
                    placeholder="Name project"
                    style={{
                        width: 327,
                        height: 70,
                        borderRadius: 10,
                        backgroundColor: "rgba(246, 247, 249, 1)",
                        opacity: 0.2,
                        marginTop: 10,
                        borderColor:'black',
                        borderWidth:1,
                        
                    }} />
            </View>
            <View
                style={{
                    marginTop: 30,
                    gap: 20,
                    paddingHorizontal: 20
                }}>
                <View
                    style={{
                        flexDirection: "row",
                        gap: 10,
                        alignItems: "center"
                    }}>
                    <Image
                        source={require("../assets/images/paintbucket.png")}
                        style={{
                            width: 24,
                            height: 24
                        }} />
                    <View>
                        <Text
                            style={{
                                fontSize: 17,
                                fontWeight: "350"
                            }}>Color</Text>
                        <Text
                            style={{
                                fontSize: 15,
                                color: "gray"
                            }}>Charcoal</Text>
                    </View>
                </View>

                <View
                    style={{
                        flexDirection: "row",
                        gap: 10,
                        alignItems: "center"
                    }}>
                    <Image
                        source={require("../assets/images/User.png")}
                        style={{
                            width: 24,
                            height: 24
                        }} />
                    <View>
                        <Text
                            style={{
                                fontSize: 18,
                                fontWeight: "350"
                            }}>Collaborators</Text>
                        <Text
                            style={{
                                color: "gray"
                            }}>no collabolators</Text>
                    </View>
                </View>

                <View
                    style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                        paddingRight: 10,
                        alignItems: "center"
                    }}>
                    <View
                        style={{
                            flexDirection: "row",
                            gap: 10,
                            alignItems: "center"
                        }}>
                        <Image
                            source={require("../assets/images/Star.png")}
                            style={{
                                width: 24,
                                height: 24
                            }} />

                        <Text
                            style={{
                                fontSize: 17,
                                fontWeight: "230"
                            }}>Favourite</Text>
                    </View>
                    <Image
                        source={require("../assets/images/active.png")}
                        style={{
                            width: 40,
                            height: 22
                        }} />


                </View>
                <View
                style={{flexDirection:"row",
                    gap:10
                }}>
                    <Image
                    source={require("../assets/images/User.png")}
                    style={{width:24,
                        height:24
                    }}/>
                    <Text
                    style={{fontSize:17,
                        fontWeight:"250"
                    }}>View</Text>
                </View>
               
            </View>
             <View
             style={{
                flexDirection:"row",
                justifyContent:"space-between",
                paddingHorizontal:20,
                marginTop:20
             }}>
                 <Image
                    source={require("../assets/images/Viewlist.png")}
                    style={{width:151,
                        height:145
                    }}/>

                     <Image
                    source={require("../assets/images/Viewboards.png")}
                    style={{width:151,
                        height:145
                    }}/>
                </View>
        </View>
    )
}