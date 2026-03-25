import { useRouter } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";
export default function Inbox(){
    const router=useRouter();
    return(
        <View
        style={{
            flex:1,
            marginTop:50
        }}>
            <TouchableOpacity
            style={{
                marginLeft:15
            }}
            onPress={()=>router.back()}
            >
                <Image
                source={require("../assets/images/arrow.png")}
                style={{
                    width:26,
                    height:26
                }}/>
            </TouchableOpacity>
            <View
            style={{
                marginTop:15,
                paddingHorizontal:15
            }}>
                <Image
                source={require("../assets/images/text.png")}
                style={{
                    width:322,
                    height:130
                }}/>
            </View>
            <View
            style={{
                marginTop:15,
                marginLeft:15,
                flexDirection:'row',
                gap:10
            
            }}>
                <View
                style={{
                    paddingHorizontal:15,
                    borderWidth:1,
                    borderRadius:10,
                    width:158,
                    height:164,
                    paddingVertical:15,
                
                    
                }}>
                    <Text
                    style={{
                        fontSize:15
                    }}>
                        Annual Package
                    </Text>
                    <Text
                    style={{
                        marginTop:10,
                        fontSize:20,
                        fontWeight:"bold"
                    }}>$35.0</Text>
                    <Text
                    style={{
                        marginTop:6,
                        
                    }}>Find and feel a year access</Text>
                    <Text>premium on Today app</Text>
                   <View
                   style={{
                    width:80,
                    height:24,
                    justifyContent:"center",
                    alignItems:"center",
                    backgroundColor:"green",
                    borderWidth:1,
                    borderColor:"white",
                    borderRadius:13,
                    position:"absolute",
                    bottom:150,
                    left:10
                   }}>
                    <Text>Save 30%</Text>
                   </View>
                </View>



                 <View
                style={{
                    paddingHorizontal:15,
                    borderWidth:1,
                    borderRadius:10,
                    width:158,
                    height:164,
                    paddingVertical:15,
                
                    
                }}>
                    <Text
                    style={{
                        fontSize:15
                    }}>
                        Monthly Package
                    </Text>
                    <Text
                    style={{
                        marginTop:10,
                        fontSize:20,
                        fontWeight:"bold"
                    }}>$5.0</Text>
                    <Text
                    style={{
                        marginTop:6,
                        
                    }}>The most affordable premium</Text>
                    <Text>One month</Text>
                  
                </View>

            </View>
            <TouchableOpacity
            style={{
                width:327,
                height:56,
                justifyContent:"center",
                alignItems:"center",
                backgroundColor:"green",
                borderWidth:1,
                borderColor:"white",
                borderRadius:25,
                marginHorizontal:20,
                marginTop:270
            }}>
                <Text
                style={{
                    fontSize:20,
                    fontWeight:"bold",
                    color:"white"
                }}>Continue</Text>
            </TouchableOpacity>
        </View>

    )
}