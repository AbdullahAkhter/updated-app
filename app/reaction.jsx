
import { View, Text, TouchableOpacity, Modal, Image, StyleSheet } from "react-native"
import * as ImagePicker from 'expo-image-picker';
import { useState } from "react";
import Imagepicker from "../components/imagepicker";
import { Audio } from "expo-av";
import PostAudio from "./postAudio";
import ReactionComment from "./reactionComment"
import useKeyboard from "../components/keyboard";


export default function Reaction({setsendvisibleAudio,recordedURI}) {
    const[Reactioncomment,showReactionComment]=useState(false)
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
                    justifyContent: "center",  // 👈 Important (push to bottom)
                    alignItems: "center",
                    backgroundColor: "rgba(0,0,0,0.7)"
                }}>
                    <View style={styles.bottomSheet3}>
                       <View
                       style={{
                        marginTop:17,
                        width:"100%",
                        alignItems:'center',

                       }}>
                        <Text
                        style={{
                            fontSize:20,
                            fontWeight:"bold",
                            

                        }}>Add your reaction!</Text>
                        <Text
                        style={{
                            marginLeft:4,
                            marginTop:2
                        }}>Analysa:Audio sound</Text>
                       </View>
                       
                       <Image
                       source={require("../assets/images/imogi.png")}
                       style={{
                        
                        width:235,
                        height:150,
                        alignSelf:"center"
                    
                    
                        
                        
                       }}
                       resizeMode="contain"
                       />
                       <View
                       style={{
                        height:1,
                        width:"100%",
                        backgroundColor:"black",
                        opacity:0.2,

                       }}>

                       </View>
                       <View
                       style={{
                        flexDirection:"row",
                        justifyContent:"space-between",
                        paddingHorizontal:40,
                        gap:10,
                        
                       }}>
                        <TouchableOpacity
                        onPress={()=>{setvisible(!visible)}}>
                        <Text
                        style={{
                            fontSize:17,
                            color:"red",
                            elevation:8,
                            marginTop:25
                        
                        }}
                         >CANCEL</Text>
                         </TouchableOpacity>
                    
                        <View
                        style={{
                            height:90,
                            width:1,
                            backgroundColor:'black',
                            opacity:0.2
                        }}></View>
                        <TouchableOpacity
                        onPress={()=>{showReactionComment(!Reactioncomment)
                            setTimeout(()=>{
                                setvisible(!visible)
                            },60)
                        }}>
                        <Text
                        style={{
                            fontSize:17,
                            color:"green",
                            elevation:8,
                            marginTop:25
                        }}>SEND</Text>
                        </TouchableOpacity>
                       </View>
                       



                    </View>
                </View>

            </Modal>
            {Reactioncomment?
            <ReactionComment setsendvisibleAudio={setsendvisibleAudio} recordedURI={recordedURI}/>:null}






        </View>
    )
}

const styles = StyleSheet.create({
   

    
    
    bottomSheet3: {
        backgroundColor: "white",
    
        width: 300,
        borderRadius: 15,
        height:307,
        width:327,
        borderRadius:10

    },
});