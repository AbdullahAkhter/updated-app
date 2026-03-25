import { useLocalSearchParams } from "expo-router"
import { useState } from "react"
import{View,Text,TouchableOpacity, Alert} from "react-native"
import { TextInput } from "react-native"
import axios from "axios"
import { useRouter } from "expo-router"
export default function Update(){
    
    const [password,setpassword]=useState()
    const{email}=useLocalSearchParams();
    console.log("Your email is",email)
    const router=useRouter();
    const handleInput=async()=>{
        const response=await axios.post("http://192.168.71.102:3000/Update",{
            email:email,
            password:password
        })
        if(response.data.answer){
            Alert.alert(response.data.message);
            router.push('/Login_in')
            

        }

    }
    return(
        <View
        style={{
            flex:1
        }}>

            <View
            style={{
                marginTop:40,
                alignItems:'center'
            }}>
                <Text>Set your new password</Text>
            </View>
            <View
            style={{
                width:300,
                height:56,
                borderColor:"black",
                borderWidth:1,
                borderRadius:24,
                marginTop:50


            }}>
                <TextInput
                placeholder="Password..."
                onChangeText={setpassword}/>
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