import { useState } from "react"
import{View,Image,Text, TextInput, TouchableOpacity} from "react-native"
import axios from "axios"
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Alert } from "react-native";
import { useRouter } from "expo-router";
export default function Acount(){
    const[name,setname]=useState();
    const[email,setemail]=useState();
    const[password,setpassword]=useState();
    const router=useRouter();
    
     
        

  const handleInput=async()=>{
     const previousdata=await AsyncStorage.getItem('userSignedIn');
        const {email:prevemail,password:prevpassword}=JSON.parse(previousdata);
        console.log("parsed data is ",prevpassword,prevemail)
    const response=await axios.post("http://192.168.71.102:3000/Changes",{
        name:name,
        password:password,
        email:email,
        prevemail:prevemail,
        prevpassword:prevpassword
    })
    if(response.data.answer){
        Alert.alert(response.data.message);
        await AsyncStorage.setItem("userSignedIn",JSON.stringify({
            email:email,
            password:password,
            status:"true"

        }))
    }
    else{
        Alert.alert(response.data.message)
    }
    
  }
    return(
        <View
        style={{flex:1}}>
            <View
            style={{
                flexDirection:'row',
                gap:100,
                paddingHorizontal:20,
                marginTop:60
            }}>
                <TouchableOpacity
                onPress={()=>router.push('/Setting')}>
                <Image
                source={require("../assets/images/arrow12.png")}
                style={{width:24,
                    height:24
                }}/>
                </TouchableOpacity>
                <Text
                style={{fontSize:18,
                    color:"gray"
                }}>Account</Text>

            </View>
            <View
            style={{
                paddingHorizontal:25,
                marginTop:40
            }}>
                <Text
                style={{
                    fontWeight:"bold"
                }}>Full Name</Text>
                <View
                style={{
                    width:300,
                    height:56,
                    borderWidth:1,
                    borderColor:"black",
                    borderRadius:20,
                    marginTop:15
                }}>
                    <TextInput
                    placeholder="Full Name"
                    onChangeText={setname}/>
                </View>
            </View>

            <View
            style={{
                paddingHorizontal:25,
                marginTop:20
            }}>
                <Text
                style={{
                    fontWeight:"bold",
                    
                }}>Email</Text>
                <View
                style={{
                    width:300,
                    height:56,
                    borderWidth:1,
                    borderColor:"black",
                    borderRadius:24,
                    marginTop:10
                }}>
                    <TextInput
                    placeholder="Email"
                    onChangeText={setemail}/>
                </View>
            </View>

             <View
            style={{
                paddingHorizontal:25,
                marginTop:20
            }}>
                <Text
                style={{
                    fontWeight:"bold"
                }}>Change password</Text>
                <View
                style={{
                    width:300,
                    height:56,
                    borderWidth:1,
                    borderColor:"black",
                    borderRadius:24,
                    marginTop:15
                }}>
                    <TextInput
                    placeholder="Change password"
                    onChangeText={setpassword}/>
                </View>
            </View>
            <TouchableOpacity
                style={{
                    width:300,
                    height:56,
                    borderWidth:1,
                    borderColor:"black",
                    borderRadius:24,
                    marginTop:10,
                    alignItems:'center',
                    justifyContent:"center",
                    backgroundColor:"green",
                    marginHorizontal:23,
                    marginTop:150
                }}
                onPress={handleInput}>
                    <Text
                    style={{
                        fontSize:20,
                        fontWeight:"bold",
                        color:"white"
                    }}>Save Changes</Text>
        
                </TouchableOpacity>

        </View>
    )
}