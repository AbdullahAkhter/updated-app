import { View, Text, Image, StyleSheet, Modal, TouchableOpacity, TextInput } from "react-native"
import{useRouter}  from "expo-router"

import * as ImagePicker from 'expo-image-picker';
import Post from "./postPhoto";
import { useEffect, useState } from "react";
export default function Imagepicker({setsendvisible,image}) {
    const router=useRouter();

    const[visible,setvisible]=useState(true)
    const[postImage,setpostImage]=useState(false)

    return (
        <View
            style={{ flex: 1 }}>
            <Modal
                visible={visible}
                transparent={true}
                animationType="slide"
                statusBarTranslucent={true}
            >
                <View
                    style={styles.modalOverlay}>
                    <View
                        style={styles.bottomSheet}>
                        <View
                            style={{
                                flexDirection: "row",
                                paddingHorizontal: 15,
                                justifyContent: "space-between",
                                marginTop: 10
                            }}>
                            <TouchableOpacity
                            onPress={()=>setsendvisible(false)}>
                                <Text
                                    style={{
                                        color: "red",
                                        fontSize: 16
                                    }}>CANCEL</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                            onPress={()=>{setpostImage(!postImage)
                                setTimeout(() => {
                                    setvisible(
                                        !visible
                                    )
      // Close parent after Post is mounted
  }, 100);  
                            }}>
                                <Text
                                    style={{
                                        color: "green",
                                        fontSize: 16
                                    }}>SEND</Text>
                            </TouchableOpacity>
                        </View>
                        <View
                            style={{


                                marginTop: 35,
                                marginHorizontal: 50

                            }}>
                            <Image
                                source={{uri:image}}
                                style={{
                                    width: 203,
                                    height: 200,

                                }} />
                        </View>
                        <View
                            style={{
                                marginTop: 20,
                                width: 360,
                                height: 1,
                                paddingHorizontal: 0,
                                backgroundColor: "black",
                                opacity: 0.2
                            }}></View>
                        <View
                            style={{
                                marginTop: 10
                            }}>
                            <TextInput
                                placeholder="Type image description..."
                                style={{ fontSize: 16 }} />
                        </View>
                         <View
                            style={{
                                marginTop:20,
                                width:310,
                                height:1,
                                paddingHorizontal:0,
                                backgroundColor:"black",
                                opacity:0.2,
                                marginHorizontal:10
                            }}></View>
                            <Image
                            source={require("../assets/images/group111.png")}
                            style={{
                                width:327,
                                height:28,
                                marginHorizontal:7,
                                marginTop:15
                            }}/>
                    </View>



                </View>


            </Modal>
            {postImage?
            <Post setsendvisible={setsendvisible} image={image}/>:null}
            
            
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
        height: 500

    },
});