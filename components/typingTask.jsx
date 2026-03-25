import { useState } from "react";
import{View,Image,Text,TouchableOpacity,Modal,StyleSheet, TextInput} from "react-native"
import Modal3 from "./Modal3";
import useKeyboard from "./keyboard";
export default function TypingDetail(){
    const[visible,setvisible]=useState(true)
    const[visibleComment,setvisibleCommment]=useState(false)
    const{keyboardHeight,keyboardVisible}=useKeyboard();
    return(
        <View>
 <Modal
                visible={visible}
                transparent={true}
                animationType="slide"
                statusBarTranslucent={true}
            >
                <View
                    style={styles.modalOverlay}>
                    <View
                        style={styles.bottomSheet2}>

                        <View
                            style={{
                                paddingHorizontal: 8,
                                marginTop: 15,
                                justifyContent: "space-between",
                                flexDirection: "row"
                            }}>
                            <Text style={styles.title}>Detail Task</Text>
                            <TouchableOpacity
                            onPress={() => setvisible(!visible)}>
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
                                marginTop: 10,
                                marginLeft: 3,
                                width: 329,
                                height: 164,

                            }}>
                            <View
                                style={{
                                    flexDirection: "row",
                                    gap: 10,
                                    alignItems: "center"
                                }}>
                                <Image
                                    source={require("../assets/images/circle.png")}
                                    style={{
                                        width: 16,
                                        height: 16
                                    }} />
                                <Text
                                    style={{
                                        fontSize: 20,
                                        fontWeight: "bold"
                                    }}>

                                    Masyla Website Project
                                </Text>
                            </View>
                            <View
                                style={{
                                    paddingHorizontal: 20,
                                    marginTop: 10
                                }}>
                                <Text>One of the website projects in the field of
                                    digital services, located in california.</Text>
                                <View
                                    style={{
                                        marginTop: 10,
                                        flexDirection: "row",
                                        gap: 4,
                                        alignItems: "center"
                                    }}>
                                    <Image
                                        source={require("../assets/images/Alarm.png")}
                                        style={{
                                            height: 16,
                                            width: 16
                                        }} />
                                    <Text
                                        style={{
                                            color: 'red',
                                            fontSize: 15,

                                        }}>8.00 Am</Text>
                                </View>
                            </View>
                            <View
                                style={{
                                    flexDirection: 'row',
                                    marginTop: 25,
                                    paddingHorizontal: 20,
                                    gap: 10

                                }}>
                                <TouchableOpacity
                                onPress={()=>setvisibleCommment(!visibleComment)}>
                                <Image
                                    source={require("../assets/images/Chat.png")

                                    }
                                    style={{
                                        width: 24,
                                        height: 24
                                    }}
                                />
                                </TouchableOpacity>
                                <Image
                                    source={require("../assets/images/tabicon1.png")

                                    }
                                    style={{
                                        width: 24,
                                        height: 24
                                    }}
                                />
                                <Image
                                    source={require("../assets/images/calendar1.png")

                                    }
                                    style={{
                                        width: 24,
                                        height: 24
                                    }}
                                />
                                <Image
                                    source={require("../assets/images/clock.png")

                                    }
                                    style={{
                                        width: 24,
                                        height: 24
                                    }}
                                />
                                <Image
                                    source={require("../assets/images/goodflag.png")

                                    }
                                    style={{
                                        width: 24,
                                        height: 24
                                    }}
                                />

                                <Image
                                    source={require("../assets/images/vertical.png")

                                    }
                                    style={{
                                        width: 24,
                                        height: 24,
                                        marginLeft: 85
                                    }}
                                />


                            </View>
                        </View>
                        <View
                            style={{
                                width: 310,
                                height: 1,
                                backgroundColor: "black",
                                opacity: 0.1,
                                marginTop: 15
                            }}></View>
                            <View>
                                <TextInput
                                placeholder="Typing..."/>
                            </View>
                            <View
                            style={{
                                flexDirection:"row",
                                justifyContent:"space-between",
                                paddingHorizontal:15,
                                marginTop:10

                            }}>
                                <Image
                                source={require("../assets/images/frame.png")}
                                style={{width:24,
                                    height:24
                                }}/>
                                <TouchableOpacity>
                                 <Image
                                source={require("../assets/images/sender.png")}
                                style={{width:24,
                                    height:24
                                }}/>
                                </TouchableOpacity>

                            </View>
                            <View
                            style={{marginTop:10}}>
                                {
                                       keyboardVisible?
                                <Image source={require("../assets/images/group111.png")}
                                style={{
                                    width:327,
                                    height:25
                                }}/>:null}
                            </View>

                    
                       
                        



                





                    </View>
                </View>


            </Modal>
            {visibleComment? <Modal3/>:null}
            
            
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
        borderRadius:15,

        height: 168

    },
});