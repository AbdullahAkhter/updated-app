import { View, Text, Image, TouchableOpacity } from "react-native"
import { useRouter } from "expo-router"
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Alert } from "react-native";
import axios from "axios";

export default function Setting() {
    const router=useRouter()
    const logout=async()=>{
       
       const delete_data=await AsyncStorage.getItem('userSignedIn');
       const parsedata=JSON.parse(delete_data)
       try{
       const response=await axios.post( "http://192.168.71.102:3000/Delete",parsedata)
       
       if(response){
        Alert.alert(response.data.message)
       }
    }
    catch(err){
        console.log("error",err)
    }
       await AsyncStorage.removeItem('logged')
       await AsyncStorage.removeItem('userSignedIn')
       router.push('/Sign_up')

        }

    return (
        <View
            style={{
                flex: 1
            }}>
            <View
                style={{
                    marginTop: 40,
                    paddingHorizontal: 20,
                    justifyContent: "space-between",

                    flexDirection: "row"
                }}>
                <TouchableOpacity
                    onPress={() => router.back()}>
                    <Image
                        source={require("../assets/images/arrow.png")}
                        style={{
                            width: 24,
                            height: 24
                        }} />
                </TouchableOpacity>
                <Text
                    style={{
                        fontSize: 20,
                        fontWeight: "500"
                    }}>Setting</Text>
                <Image
                    source={require("../assets/images/search1.png")}
                    style={{
                        width: 24,
                        height: 24
                    }}
                />

            </View>
            <View
                style={{
                    alignItems: "center",
                    marginTop: 30,
                    gap: 10
                }}>

                <Image
                    source={require("../assets/images/profile.png")}
                    style={{
                        width: 81,
                        height: 89
                    }} />
                <Text
                    style={{
                        fontSize: 20,
                        fontWeight: 'bold'
                    }}>Kurama Musamba</Text>
                <Text
                    style={{
                        marginLeft: 10,
                        color: "gray",
                        fontSize: 17
                    }}>@kuram1290</Text>


            </View>
            <View
                style={{
                    marginTop: 25,
                    gap: 25,
                    paddingHorizontal: 22
                }}>
                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: "space-between",

                        alignItems: "center"
                    }}>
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
                        <Text
                            style={{
                                fontSize: 18,
                                color: 'gray'
                            }}>Account</Text>
                    </View>
                    <TouchableOpacity
                    onPress={()=>router.push('/account')}>
                    <Image
                        source={require("../assets/images/right.png")}
                        style={{
                            width: 24,
                            height: 24
                        }} />
                        </TouchableOpacity>


                </View>

                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: "space-between",

                        alignItems: "center"
                    }}>
                    <View
                        style={{
                            flexDirection: "row",
                            gap: 10,
                            alignItems: "center"
                        }}>
                        <Image
                            source={require("../assets/images/magicpen.png")}
                            style={{
                                width: 24,
                                height: 24
                            }} />
                        <Text
                            style={{
                                fontSize: 18,
                                color: 'gray'
                            }}>Theme</Text>
                    </View>
                    <Image
                        source={require("../assets/images/right.png")}
                        style={{
                            width: 24,
                            height: 24
                        }} />


                </View>

                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: "space-between",

                        alignItems: "center"
                    }}>
                    <View
                        style={{
                            flexDirection: "row",
                            gap: 10,
                            alignItems: "center"
                        }}>
                        <Image
                            source={require("../assets/images/medal-star.png")}
                            style={{
                                width: 24,
                                height: 24
                            }} />
                        <Text
                            style={{
                                fontSize: 18,
                                color: 'gray'
                            }}>App icon</Text>
                    </View>
                    <Image
                        source={require("../assets/images/right.png")}
                        style={{
                            width: 24,
                            height: 24
                        }} />


                </View>
                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: "space-between",

                        alignItems: "center"
                    }}>
                    <View
                        style={{
                            flexDirection: "row",
                            gap: 10,
                            alignItems: "center"
                        }}>
                        <Image
                            source={require("../assets/images/productivity.png")}
                            style={{
                                width: 24,
                                height: 24
                            }} />
                        <Text
                            style={{
                                fontSize: 18,
                                color: 'gray'
                            }}>Productivity</Text>
                    </View>
                    <Image
                        source={require("../assets/images/right.png")}
                        style={{
                            width: 24,
                            height: 24
                        }} />


                </View>
                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: "space-between",

                        alignItems: "center"
                    }}>
                    <View
                        style={{
                            flexDirection: "row",
                            gap: 10,
                            alignItems: "center"
                        }}>
                        <Image
                            source={require("../assets/images/sun.png")}
                            style={{
                                width: 24,
                                height: 24
                            }} />
                        <Text
                            style={{
                                fontSize: 18,
                                color: 'gray'
                            }}>Change mode</Text>
                    </View>
                    <Image
                        source={require("../assets/images/active.png")}
                        style={{
                            width: 42,
                            height: 24
                        }} />


                </View>
                <View
                    style={{
                        height: 1,
                        width: '100%',
                        backgroundColor: "black",
                        opacity: 0.2

                    }}></View>
            </View>
            <View
            style={{
                marginTop:15,
                paddingHorizontal:22,
                gap:15
            }}>
                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: "space-between",

                        alignItems: "center"
                    }}>
                    <View
                        style={{
                            flexDirection: "row",
                            gap: 10,
                            alignItems: "center"
                        }}>
                        <Image
                            source={require("../assets/images/key.png")}
                            style={{
                                width: 24,
                                height: 24
                            }} />
                        <Text
                            style={{
                                fontSize: 18,
                                color: 'gray'
                            }}>Privacy Policy</Text>
                    </View>
                    <Image
                        source={require("../assets/images/right.png")}
                        style={{
                            width: 24,
                            height: 24
                        }} />


                </View>

                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: "space-between",

                        alignItems: "center"
                    }}>
                    <View
                        style={{
                            flexDirection: "row",
                            gap: 10,
                            alignItems: "center"
                        }}>
                        <Image
                            source={require("../assets/images/message-question.png")}
                            style={{
                                width: 24,
                                height: 24
                            }} />
                        <Text
                            style={{
                                fontSize: 18,
                                color: 'gray'
                            }}>Help Center</Text>
                    </View>
                    <Image
                        source={require("../assets/images/right.png")}
                        style={{
                            width: 24,
                            height: 24
                        }} />


                </View>

                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: "space-between",

                        alignItems: "center"
                    }}>
                    <View
                        >
                            <TouchableOpacity
                            onPress={logout}
                            style={{
                            flexDirection: "row",
                            gap: 10,
                            alignItems: "center"
                        }}
                            >
                        <Image
                            source={require("../assets/images/logout.png")}
                            style={{
                                width: 24,
                                height: 24
                            }} />
                        <Text
                            style={{
                                fontSize: 18,
                                color: 'gray'
                            }}>Logout</Text>
                            </TouchableOpacity>
                    </View>
                    <Image
                        source={require("../assets/images/right.png")}
                        style={{
                            width: 24,
                            height: 24
                        }} />


                </View>
            </View>



        </View>
    )

}