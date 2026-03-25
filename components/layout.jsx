import { Tabs } from "expo-router";
export default function Layout(){
    return(
        <Tabs
        screenOptions={{
            tabBarStyle:{
                margin:20,
                backgroundColor:'white'
            },
            tabBarShowLabel:"green",
            

        }}>
            <Tabs.Screen
            name="index"
            options={{
                title:'home',
                tabBarIcon:(color,focused)=>{
                    if(focused){
                        return<Image/>
                    }
                    else{
                        return<Image/>
                    }
                }


            }}/>

        </Tabs>
    )
}