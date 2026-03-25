import { View, Text, Image, TouchableOpacity } from "react-native"
import { useRouter } from "expo-router"
export default function Paper_Plus() {
    const router=useRouter();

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


                    }}>Project</Text>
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
                paddingHorizontal:15,
                marginTop:20,
                gap:10
            }}>
                 
                        <TouchableOpacity
                        style={{
                        flexDirection: "row",
                        gap: 11,
                        alignItems: "center"
                    }}
                    onPress={()=>router.push("/instructions_for_use")}>
                    <Image
                        source={require("../../assets/images/message-question.png")}
                        style={{
                            width: 17,
                            height: 17
                        }} />
                    <Text
                        style={{
                            color: "gray",
                            fontSize: 17
                        }}>Instructions for use</Text>
                        </TouchableOpacity>
                

                 <View
                    style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "center"

                    }}>
                    
                      <TouchableOpacity
                       style={{
                            flexDirection: "row",
                            gap: 9,
                            alignItems: "center"

                        }}
                        onPress={()=>router.push("/tryBoards")}>

                        <Image
                            source={require("../../assets/images/Document.png")}
                            style={{
                                width: 17,
                                height: 17
                            }} />
                        <Text
                            style={{
                                color: "gray",
                                fontSize: 17
                            }}>Try Boards</Text>
                            </TouchableOpacity>
                    
                    <Image
                    source={require("../../assets/images/Heart1.png")}
                    style={{
                        width:17,
                        height:17
                    }}/>
                </View>
                 <View
                    style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "center"

                    }}>
                   
                            <TouchableOpacity
                            style={{
                            flexDirection: "row",
                            gap: 9,
                            alignItems: "center"

                        }}
                        onPress={()=>router.push("/manager")}>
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
                            }}>Manage projects</Text>
                            </TouchableOpacity>
                    
                     <Image
                    source={require("../../assets/images/Heart1.png")}
                    style={{
                        width:17,
                        height:17
                    }}/>
                </View>

            </View>
        </View>
    )
}