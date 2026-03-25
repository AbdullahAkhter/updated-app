import {View,Text, StatusBar,Image} from "react-native"
import { useRouter } from "expo-router"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { useEffect } from "react";


export default function App(){
    const router=useRouter()

    

  useEffect(()=>{
     setTimeout(async()=>{
        const sign_up=await AsyncStorage.getItem('userSignedIn');
        const login=await AsyncStorage.getItem('logged');
        console.log("status is",sign_up)
        console.log(
            "login",login
        )
        if(sign_up && login){
            router.push('/FirstPage')
        }
        else if(sign_up){
            router.push('/Login_in')
        }
        else{
            router.push('/Sign_up')
        }
    
      
      
   

   },2000)
  },[])
   
      
   

 
   
  
    return(
        <View
        style={{
            flex:1,
            backgroundColor:"rgba(36, 161, 156, 1)",
            justifyContent:"center",
            alignItems:'center'
        }}>
            <StatusBar
            barStyle={"light-content"} backgroundColor={"rgba(36, 161, 156, 1)"}/>
            <Image
            source={require("../assets/images/Onboarding.png")}
            style={{
                width:213,
                height:238
            }}/>
        </View>
    )
}