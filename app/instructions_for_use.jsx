import{Text,View,Image, TouchableOpacity} from "react-native"
import { useRouter } from "expo-router"

export default function Instructions(){
    const router=useRouter();
    return(
        <View>
           
                   <View
                style={{
                    flexDirection: "row",
                   gap:100,
                    paddingHorizontal: 20,
                    marginTop: 35
                }}>

               <TouchableOpacity
               onPress={()=>router.back()}
               >
                <Image
                    source={require("../assets/images/arrow12.png")}
                    style={{
                        width: 24,
                        height: 24
                    }} />
                    </TouchableOpacity>

                <Text
                    style={{
                        fontSize: 17,
                        fontWeight: "500"


                    }}>Instructions</Text>
                    </View>
                    <View
                style={{
                    flexDirection: "row",
                    paddingHorizontal: 20,
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: 25
                }}>
                <Text
                    style={{
                        fontWeight: "500",
                        fontSize: 17
                    }}>
                    Tips and Tricks  <Text
                    style={{color:"green"}}>4</Text></Text>
                <Image
                    source={require("../assets/images/vertical.png")}
                    style={{
                        width: 20,
                        height: 20
                    }} />
            </View>
            <View
            style={{
                paddingHorizontal:18,
                marginTop:15
            }}>
            <View
            style={{
                height:1,
                width:"100%",
                backgroundColor:"black",
                opacity:0.2,
                
                
            }}></View>
            </View>
            <View
            style={{
                marginTop:15,
                gap:15,
                paddingHorizontal:18
            }}>
                <Text
                style={{
                    fontSize:17,
                    color:"gray",
                    
                }}>Use click Add to create tasks!</Text>

                <Text
                style={{
                    fontSize:17,
                    color:"gray",
                    
                }}>Start own project!</Text>

                <Text
                style={{
                    fontSize:17,
                    color:"gray",
                    
                }}>Organize these tasks!  </Text>

                <Text
                style={{
                    fontSize:17,
                    color:"gray",
                    
                }}>Schedule this task</Text>
            </View>


            <View
                style={{
                    flexDirection: "row",
                    paddingHorizontal: 20,
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: 36
                }}>
                <Text
                    style={{
                        fontWeight:"500",
                        fontSize: 17
                    }}>
                    To go Further  <Text
                    style={{color:"green"}}>5</Text></Text>
                <Image
                    source={require("../assets/images/vertical.png")}
                    style={{
                        width: 20,
                        height: 20
                    }} />
            </View>
            <View
            style={{
                paddingHorizontal:18,
                marginTop:15
            }}>
            <View
            style={{
                height:1,
                width:"100%",
                backgroundColor:"black",
                opacity:0.2,
                
                
            }}></View>
            </View>
            <View
            style={{
                marginTop:15,
                gap:15,
                paddingHorizontal:18
            }}>
                <Text
                style={{
                    fontSize:17,
                    color:"gray",
                    
                }}>What do you thing about Todyapp </Text>

                <Text
                style={{
                    fontSize:17,
                    color:"gray",
                    
                }}>Visit the help center </Text>

                <Text
                style={{
                    fontSize:17,
                    color:"gray",
                    
                }}>how to use Todyapp</Text>

                <Text
                style={{
                    fontSize:17,
                    color:"gray",
                    
                }}>Get organize anywhere</Text>

                 <Text
                style={{
                    fontSize:17,
                    color:"gray",
                    
                }}>Kickstart your project </Text>
            </View>
               
        </View>)
}