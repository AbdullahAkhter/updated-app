import { AntDesign } from "@expo/vector-icons";
import { Image, TouchableOpacity, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { increment } from "../reduxStore/slice.js";

export default function ThemeCard({ color,onSelect }) {   // <-- destructure props

  const dispatch = useDispatch();
  const state = useSelector((state) => state.counter.value);
 

 const handleColor = () => {
    dispatch(increment(color));
    onSelect(color)
   
  
  };

   
  
  return (
    <View
      style={{
      
      }}>

      <View
        style={{
          width: 327,
          height: 104,
          marginHorizontal: 10,
          backgroundColor: "white",
          borderWidth: 1,
          borderColor: 'white',
          borderRadius: 10,
          marginBottom: 16

        }}>
        <TouchableOpacity
          style={{
            width: 327,
            height: 37,
            backgroundColor: color,
            borderWidth: 1,
            borderColor: 'white',
            borderTopLeftRadius: 10,
            borderTopRightRadius: 10,
            position: "absolute",
            top: 0
          }}
          onPress={handleColor}>


        </TouchableOpacity>
        {
          state===color?
        <TouchableOpacity
        style={{
          width:32,
          height:32,
          borderWidth:1,
          borderColor:"white",
          position:"absolute",
          bottom:94,
          right:307,
          borderRadius:20,
          backgroundColor:color,
          justifyContent:'center',
          alignItems:"center"
        }}>
          <AntDesign
          name="check"
          size={12}
          color={"white"}/>
        </TouchableOpacity>:null}

       
        <View
        style={{
          marginTop:50,
          paddingHorizontal:30
        }}>
          <Image
          source={require("../assets/images/Frame 11.png")}
           style={{
            width:235,
            height:34
          }}/>
         
          
        </View>




      </View>
    </View>
      


)

}
