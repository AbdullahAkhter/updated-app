import { Ionicons } from "@expo/vector-icons"
import { Tabs } from "expo-router"
import { Image } from "react-native"
import { useSelector } from "react-redux"
export default function Layout(){
     const state=useSelector((state)=>state.counter.value)
    return(
        <Tabs
        screenOptions={{
            headerShown:false,
            tabBarStyle:{
                height:50,
                marginBottom:30,
                width:327,
                borderRadius:24,
                borderWidth:1,
                marginHorizontal:15
            },
            tabBarActiveTintColor:state,
            tabBarInactiveTintColor:"gray"
        }}
        
        
        >
            <Tabs.Screen
            name="index"
            options={{
                title:"Home",
                tabBarIcon:({color,size})=>(
                    <Ionicons name="home" color={color} size={size}/>
                )
            }}/>


            <Tabs.Screen
            name="direct_inbox"
            options={{
                
                tabBarIcon:({color,size,focused})=>{
                if(focused){
                    return <Image
                   source={require("../../assets/images/greenbox.png")}
                   style={{
                
                    width:24,
                    height:24
                   }}/>}
                   else{
                    return<Image
                   source={require("../../assets/images/tabicon1.png")}
                   style={{
                
                    width:24,
                    height:24
                   }}/>}
                }
            }}/>

            
            <Tabs.Screen
            name="calender"
            options={{
                tabBarIcon:({color,size,focused})=>{
                if(focused){
                    return <Image
                   source={require("../../assets/images/opencalendar.png")}
                   style={{
                
                    width:24,
                    height:24
                   }}/>}
                   else{
                    return<Image
                   source={require("../../assets/images/calendar1.png")}
                   style={{
                
                    width:24,
                    height:24
                   }}/>}
                }
            }}/>

             <Tabs.Screen
            name="category"
            options={{
                
                tabBarIcon:({color,size,focused})=>{
                if(focused){
                    return <Image
                   source={require("../../assets/images/opencategory.png")}
                   style={{
                
                    width:24,
                    height:24
                   }}/>}
                   else{
                    return<Image
                   source={require("../../assets/images/Category.png")}
                   style={{
                
                    width:24,
                    height:24
                   }}/>}
                }
            }}/>

            <Tabs.Screen
            name="paper-plus"
             options={{
                
                tabBarIcon:({color,size,focused})=>{
                if(focused){
                    return <Image
                   source={require("../../assets/images/Papergreen.png")}
                   style={{
                
                    width:24,
                    height:24
                   }}/>}
                   else{
                    return<Image
                   source={require("../../assets/images/paper_plus11.png")}
                   style={{
                
                    width:24,
                    height:24
                   }}/>}
                }
            }}
            />
            
        </Tabs>
    )
}