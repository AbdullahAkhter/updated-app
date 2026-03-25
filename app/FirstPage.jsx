import { useRouter } from "expo-router";
import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import ThemeCard from "../components/hello";


export default function Home() {
    const arr = [{color:"green"},{color:'black'},{color:'red'},{color:"blue"}]
    const router=useRouter();
     const [selectedColor, setSelectedColor] = useState(null);
     const handleThemeSelect = (color) => {
    setSelectedColor(color);
    console.log("Selected theme:", color);
  };
  const handlelistener=()=>{
    
  }
  




    


    
  
   

    


    
    return (
        
        <View
            style={{
                flex: 1,
                marginTop: 40,
                alignItems: "center"
            }}>
            <View
            style={{
                marginBottom:30
            }}>
                <Text
                    style={{
                        fontWeight: "bold",
                        fontSize: 20,
                    }}>Create a Todo App</Text>
                    <Text>Choose your theme color</Text>

                    

            </View>
            {
                arr.map((item,index)=>{
                    return <ThemeCard color={item.color} key={index} onSelect={handleThemeSelect}/>
                })
            }
            <TouchableOpacity
            onPress={()=>router.push({pathname:"/tabs",
                params:{color:selectedColor}
            })}
            style={{
                width:327,
                height:60,
                backgroundColor:selectedColor,
                borderWidth:1,
                borderColor:"white",
                borderRadius:27,
                alignItems:'center',
                justifyContent:"center"
            }}>
                <Text
                style={{
                    fontSize:20,
                    fontWeight:'bold',
                    color:'white'

                }}> Today App</Text>
            </TouchableOpacity>
           

        </View>
        
    )
}