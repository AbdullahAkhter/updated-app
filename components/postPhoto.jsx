import { useState } from "react"
import { View, Text, Image, StyleSheet, Modal, TouchableOpacity, ImageBackground, TextInput } from "react-native"
import useKeyboard from "./keyboard"

export default function Post({setsendvisible,image}) {
    const [visible, setvisible] = useState(true)
    const { keyboardHeight, keyboardVisible }=useKeyboard()
    
     
    return (
        <View
            style={{ flex: 1 }}>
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
                    backgroundColor:null
                }}>

                    <View style={styles.bottomSheet3}>

                        <View
                            style={{
                                flexDirection: "row",
                                justifyContent: "space-between",
                                paddingHorizontal:25,
                                marginTop: 17
                            }}>

                            <Text
                                style={{
                                    fontSize: 20,
                                    fontWeight: "black",

                                }}>Comment</Text>
                            <TouchableOpacity
                                onPress={() => setsendvisible(false)}>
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
                                <Image
                                    source={{uri:image}}
                                    style={{
                                        width: 200,
                                        height: 150,
                                        marginTop: 10
                                    }} />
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
                            paddingHorizontal:20
                        }}>
                            <TextInput
                            placeholder="Typing..."/>

                            <View
                            style={{
                                flexDirection:"row",
                                justifyContent:"space-between",
                                
                            }}>
                                <Image
                                source={require("../assets/images/frame.png")}
                                style={{width:24,
                                    height:24
                                }}/>

                                <Image
                                source={require("../assets/images/sender.png")}
                                style={{width:24,
                                    height:24
                                }}/>
                            </View>
                            <View
                            style={{height:1,
                                width:"100%",
                                backgroundColor:"black",
                                opacity:0.2,
                                marginTop:10
                            }}>
                            

                            </View>
                            {
                             keyboardVisible?
                            <Image
                            source={require("../assets/images/group111.png")}
                            style={{
                                width:"100%",
                                height:25,
                                marginTop:10
                            }}/>:null}

                        </View>


                    </View>
                </View>
            </Modal>


        </View>
    )
}


const styles = StyleSheet.create({
    
    modalOverlay1: {
        flex: 1,
        marginTop: 0,
        justifyContent: "center",  // 👈 Important (push to bottom)
        alignItems: "center",
        backgroundColor: "rgba(0,0,0,0.8)"
    },
    bottomSheet3: {
        backgroundColor: "white",
        
        width: "100%",
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,

        height: 470

    },
})