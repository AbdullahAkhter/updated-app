import{View,Text, TouchableOpacity, Alert} from "react-native"
import { TextInput } from "react-native"
import axios from "axios"
import { useRouter } from "expo-router";
import { useState } from "react";
export default function Forget(){
    const router=useRouter();
    const[email,setemail]=useState();
    const handleInput=async()=>{
        const response=await axios.post(

               "http://192.168.71.102:3000/Forget",{
                email:email
               }
        )
        if(response.data.answer){
            Alert.alert(response.data.message);
            router.push({
                pathname:'/Update_password',
                params:{email}
            })

        }
        else{
            Alert.alert(response.data.message)
        }



    }
    return(
        <View
        style={{
            flex:1
        }}>
            <View
            style={{
                alignItems:"center",
                marginTop:40
            }}>
                <Text
                style={{fontSize:18,
                    fontWeight:"500"
                }}>Enter your email</Text>
                <Text>At which you set your password</Text>

            </View>
            <View
            style={{
                width:300,
                height:56,
                borderWidth:1,
                borderColor:"black",
                borderRadius:24,
                marginTop:50,
                marginHorizontal:20

            }}>
                <TextInput
                placeholder="Email:"
                onChangeText={setemail}
                />
            </View>
            <TouchableOpacity
            style={{
                width:300,
                height:56,
                borderWidth:1,
                borderColor:"black",
                borderRadius:24,
                marginTop:50,
                marginHorizontal:20,
                backgroundColor:"green",
                justifyContent:"center",
                alignItems:"center"

            }}
            onPress={handleInput}>
                <Text
                style={{
                    fontSize:18,
                    color:'white',
                    fontWeight:"500"
                }}>
                    Enter</Text>
            </TouchableOpacity>
            
        </View>
    )
}