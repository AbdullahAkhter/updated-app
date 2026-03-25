import { View, Text, TextInput, Image, TouchableOpacity, StatusBar} from "react-native"
import axios from "axios"
import { useState } from "react";
import { useRouter } from "expo-router";
import { Alert } from "react-native";
import  AsynStorage from "@react-native-async-storage/async-storage";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Sign_up() {
    const router=useRouter()
    const[password,setpassword]=useState();

     const[email,setemail]=useState();
    
    const handleInput= async ()=>{
        try{
        var response=await axios.post("http://192.168.71.102:3000/Sign_up",
            {
                password:password,
                email:email
            }
           
        )
         console.log("The response is ",response.data.message)

         if(response.data.answer){
            await AsynStorage.setItem("userSignedIn",JSON.stringify({
                password:password,
                email:email,
                status:true
            }))
            const {status}=await AsyncStorage.getItem("userSignedIn")
            console.log("status in signed up",status)


            router.push("/FirstPage")

         }
    }
         catch(err){
            console.log("error happened",err)
         }
         Alert.alert(response.data.message)

    }
    return (
        <View>
            <StatusBar
                barStyle={"dark-content"} backgroundColor={"white"} />
            <View
                style={{
                    justifyContent: 'center',
                    marginTop: 90,
                    alignItems: "center"
                }}>
                <Text
                    style={{
                        fontSize: 20,
                        fontWeight: "bold"
                    }}>Sing Up</Text>
                <Text
                    style={{

                    }}>Let sign up and feel the benefits  </Text>
            </View>
            <View
                style={{
                    gap: 40,
                    marginTop: 40,
                    paddingHorizontal: 20
                }}>
                <View>
                    <Text>Username:</Text>
                    <TextInput
                        placeholder="Email"
                        style={{
                            borderWidth: 1,
                            borderColor: 'black',
                            backgroundColor: "rgba(246, 247, 249, 1)",
                            width: 327,
                            height: 56,
                            borderRadius: 24

                        }} 
                        onChangeText={setemail}/>
                </View>
                <View>
                    <Text>Password:</Text>
                    <View
                        style={{
                            borderWidth: 1,
                            borderColor: 'black',
                            backgroundColor: "rgba(246, 247, 249, 1)",
                            width: 327,
                            height: 56,
                            borderRadius: 24,
                            flexDirection:"row",
                            justifyContent:"space-between",
                            alignItems:"center"




                        }}>

                        <TextInput
                            placeholder="Password"
                            onChangeText={setpassword}
                        />
                        <TouchableOpacity
                        >
                        <Image
                        source={require("../assets/images/eye.png")}
                        style={{width:24,
                            height:24,
                            marginRight:10
                        }}/>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
            <TouchableOpacity
                style={{
                    paddingHorizontal: 20,
                    marginTop: 200,
                    flexDirection: 'row'
                }}
                onPress={handleInput}>
                <Image
                    source={require("../assets/images/Button.png")}
                    style={{
                        width: 327,
                        height: 56
                    }} />
            </TouchableOpacity>
             
            <View
            style={{
                alignItems:"center",
                marginTop:10
            }}>
                 <Text
            >If you have an account?</Text>
                 <TouchableOpacity
            onPress={()=>router.push('/Login_in')}
            >
               
                <Text
                style={{
                    color:"blue"
                }}>Login in</Text>
            </TouchableOpacity>
            </View>
          

        </View>
    )
}