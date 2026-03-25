import { Audio } from "expo-av";
import * as ImagePicker from 'expo-image-picker';
import { useState } from "react";
import { Image, Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import PostAudio from "../app/postAudio";
import Imagepicker from "./imagepicker";


export default function Modal3(){
    const[image,setimage]=useState();
    const[visible,setvisible]=useState(true)
    const[sendvisible,setsendvisible]=useState(false)
    const [recording, setRecording] = useState("");
  const [recordedURI, setRecordedURI] = useState("");
  const[sendvisibleAudio,setsendvisibleAudio]=useState(false)
    

    
       const takePhoto = async () => {
  const permission = await ImagePicker.requestCameraPermissionsAsync();

  if (permission.granted) {
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      console.log(result.assets[0].uri);
      setimage(result.assets[0].uri)
      setsendvisible(!sendvisible)
      
    }
     
  }
};

 const startRecording = async () => {
    try {
      await Audio.requestPermissionsAsync();
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });
        const { recording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );

      setRecording(recording);
      console.log("Recording started");
    } catch (err) {
      console.log("Failed to start recording", err);
    }
}

const stopRecording = async () => {
    
    await recording.stopAndUnloadAsync();

    const uri = recording.getURI();
    setRecordedURI(uri);
    console.log("Recording saved at:", uri);
    setsendvisibleAudio(!sendvisibleAudio)
    setRecording(null);
  };

    return(
        <View
        style={{flex:1}}>

             <Modal
                            visible={visible}
                            transparent={true}
                            animationType="slide"
                            statusBarTranslucent={true}
                        >
                            
                              
                                            <View style={{flex: 1,
        marginTop: 0,
        justifyContent: "center",  // 👈 Important (push to bottom)
        alignItems: "center",
        backgroundColor:sendvisible ||sendvisibleAudio?null:"rgba(0,0,0,0.8)"}}>
            <View
                                    style={{
                                        marginTop: 10,
                                        flexDirection: "row",
                                        justifyContent: "flex-end",
                                        paddingHorizontal: 20,
                                        position:"absolute",
                                        top:40,
                                        right:10
                                    }}>
            
                                    <TouchableOpacity
                                        style={{
                                            width: 40,
                                            height: 40,
                                            borderRadius: 24,
                                            backgroundColor: "white",
                                            justifyContent: "center",
                                            alignItems: "center"
                                        }}
                                        onPress={() => setvisible(!visible)}
                                    >
            
                                        <Image
                                            source={require("../assets/images/close.png")}
                                            style={{
                                                width: 24,
                                                height: 24
                                            }} />
                                    </TouchableOpacity>
                                </View>

                                <View style={styles.bottomSheet3}>
                                    <View
                                        style={{
                                            flexDirection: "row",
                                          alignItems: 'center'
                                        }}>
                                        <TouchableOpacity
                                        >
                                            <Image
                                                source={require("../assets/images/fileicon.png")}
                                                style={{
                                                    width: 24,
                                                    height: 24,
            
                                                }} />
                                        </TouchableOpacity>
                                        <Text
                                            style={{
                                                fontSize: 17,
            
                                                color: "rgba(36, 161, 156, 1)"
                                            }}>File/Document</Text>
                                    </View>
                                    <View
                                    style={{
                                        width:250,
                                        height:1,
                                        marginTop:15,
                                        marginLeft:8,
                                        backgroundColor:"black",
                                        opacity:0.2
                                        
                                    }}></View>
            
                                    <View
                                        style={{
                                            flexDirection: "row",
                                            gap: 8,
                                            alignItems: 'center',
                                            marginTop:10
                                        }}>
                                        <TouchableOpacity
                                        onPress={takePhoto}
                                        >
                                            <Image
                                                source={require("../assets/images/cameraicon.png")}
                                                style={{
                                                    width: 24,
                                                    height: 24,
            
                                                }} />
                                        </TouchableOpacity>
                                        <Text
                                            style={{
                                                fontSize: 17,
            
                                                color: "rgba(33, 142, 253, 1)"
                                            }}>Take a Photo</Text>
                                            </View>
                                             <View
                                    style={{
                                        width:250,
                                        height:1,
                                        marginTop:15,
                                        marginLeft:8,
                                        backgroundColor:"black",
                                        opacity:0.2
                                        
                                    }}></View>
                                    <View
                                    style={{
                                        flexDirection:'row',
                                        gap:6,
                                        alignItems:"center",
                                        marginTop:10
                                    }}>
                                    <TouchableOpacity
                                    onPress={recording ? stopRecording : startRecording}
                                        >
                                            <Image
                                                source={require("../assets/images/voice.png")}
                                                style={{
                                                    width: 24,
                                                    height: 24,
            
                                                }} />
                                        </TouchableOpacity>
                                        <Text
                                            style={{
                                                fontSize: 17,
            
                                                color: "rgba(255, 72, 106, 1)"
                                            }}>{recording ? "Stop Recording" : "Start Recording"}</Text>
                                            </View>
            
            
                                </View>
                            </View>
                            
                        </Modal>

                        {sendvisible?<Imagepicker setsendvisible={setsendvisible}image={image}/>:null}
                        {sendvisibleAudio?<PostAudio setsendvisibleAudio={setsendvisibleAudio}recordedURI={recordedURI}/>:null}
            

                       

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
        height: 630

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
        backgroundColor: "rgba(0,0,0,0.8)"
    },
    bottomSheet3: {
        backgroundColor: "white",
        padding: 15,
        width: 300,
        borderRadius:15,

        height: 168

    },
});