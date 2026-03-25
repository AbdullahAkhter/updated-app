import { AntDesign, Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import useKeyboard from "../../components/keyboard";
import Search from "../search";
export default function Home() {
    const currentDate = new Date().toDateString();
    const { keyboardHeight, keyboardVisible } = useKeyboard();
    const[screen,setscreen]=useState(false)
    const{color}=useLocalSearchParams();
    const router=useRouter();
   
console.log("selected color is is sis",color)
    const handleScreen=()=>{
        setscreen(!screen)
    }
    return (
        <View
            style={{
                flex: 1,
            
            
                position: "relative"
            }}>
                
                <View
                style={{
                    width:40,
                    height:40,
                    paddingHorizontal:20
                  
                }}>
                      <TouchableOpacity
                style={{marginTop:60,
                    paddingHorizontal:20,
                      width:40,
                    height:40,
                    borderRadius:24,
                    backgroundColor:color,
                    justifyContent:"center",
                    alignItems:"center"
                }}
                onPress={()=>router.back()}
                >
                        <Image
                        source={require("../../assets/images/arrow.png")}
                        style={{
                            width:24,
                            height:24
                        }}/>
                    </TouchableOpacity>
                </View>
        
               

            <View
                style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    width: "100%",
                    paddingHorizontal: 20,
                    marginTop:80

                }}>
                  
                    
                    

                <View
                    style={{
                        gap: 10,
                    }}>
                    <Text
                        style={{
                            fontWeight: "bold",
                            fontSize: 20
                        }}>Today</Text>
                    <Text>Best plateform to create todolists</Text>
                </View>

                <TouchableOpacity
                    style={{
                        paddingTop: 10
                    }}
                    onPress={()=>router.push('/Setting')}>
                    <Ionicons
                        name="settings"
                        color={"gray"}
                        size={23} />
                </TouchableOpacity>
            </View>
            <View
                style={{
                    width: 320,
                    height: 150,
                    marginTop: 20,

                    marginLeft: 21,
                    marginRight: 5,

                    backgroundColor: "white",

                }}>

                <View
                    style={{
                        backgroundColor: color,
                        width: 320,
                        height: 50,
                        position: "absolute",
                        top: 0,
                        borderWidth: 1,
                        borderColor: "white",
                        borderTopLeftRadius: 10,
                        borderTopRightRadius: 10,

                    }}>

                </View>

                <View
                    style={{

                        flexDirection: "row",

                        alignItems: "center",
                        gap: 8,
                        marginBottom: 20,
                        marginTop: 15,
                        paddingTop: 40,
                        marginLeft: 20,
                        flex: 1,

                    }}>
                    <TouchableOpacity
                        style={{
                            width: 24,
                            height: 24,
                            alignItems: "center",
                            justifyContent: "center",
                            borderColor: "white",
                            backgroundColor: color,
                            borderWidth: 1,
                            borderColor: "white",
                            borderRadius: 8
                        }}
                        onPress={handleScreen}>
                        <AntDesign
                            name="plus"
                            color="white"
                            size={15} />
                    </TouchableOpacity>
                    <Text
                        style={{
                            fontWeight: "bold",
                            fontSize: 13
                        }}>Tap plus to create a new task</Text>


                </View>
                <View
                    style={{
                        width: 290,
                        marginHorizontal: 15,
                        height: 1,
                        backgroundColor: "black",
                        opacity: 0.2,

                        borderColor: "black",
                        marginBottom: 5
                    }}>

                </View>
                <View
                    style={{
                        flexDirection: "row",
                        justifyContent: 'space-between',
                        paddingHorizontal: 10,
                        paddingBottom: 20
                    }}>
                    <Text>Add your task</Text>
                    <Text>Today.{currentDate}</Text>

                </View>

            </View>

         
  
   { screen?
    <Search />:null}
    
    
  
        </View>
    )
}