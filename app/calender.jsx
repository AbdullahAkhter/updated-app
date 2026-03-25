import { Text, TouchableOpacity, View, Image } from "react-native"
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { useState } from "react";
import{useRouter} from "expo-router"
import Clock from "./time";
export default function Calender() {
    const router=useRouter();
    const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
    const showDatePicker = () => setDatePickerVisibility(true);
    const hideDatePicker = () => setDatePickerVisibility(false);
    const handleConfirm = (date) => {
        console.log("Selected Date: ", date);
        hideDatePicker();
        

    };

    const [showclock, setclock] = useState(false)
    const clockhandle = () => {
        setclock(!showclock)
    }

    const [isTimePickerVisible, setTimePickerVisibility] = useState(false);
    const showTimePicker = () => setTimePickerVisibility(true);
    const hideTimePicker = () => setTimePickerVisibility(false);
    const handleConfirmTime = (date) => {
        console.log("Selected Date: ", date);
         if(!isTimePickerVisible){
            router.push("/time")
        }
        hideTimePicker();
        
    };
    const handleClock = () => {
        showTimePicker();
    }
    return (
        <View
            style={{
                flex: 1
            }}>
            <View
                style={{
                    backgroundColor: "black",
                    borderWidth: 1,
                    borderColor: '#cdcdcd',

                    opacity: 0.7,
                    width: 400,
                    height: 50
                }}></View>
            <View
                style={{
                    backgroundColor: "white",
                    height: 800,
                    width: 370,
                    borderWidth: 1,
                    borderTopLeftRadius: 10,
                    borderTopRightRadius: 20,
                    position: 'absolute',
                    top: 40,
                }}>
                <View
                    style={{
                        marginTop: 30,
                        paddingHorizontal: 17
                    }}>

                    <Image
                        source={require("../assets/images/day.png")}
                        style={{
                            width: 327,
                            height: 160
                        }} />
                </View>
                <View
                    style={{ height: 1, width: 360, backgroundColor: "black", opacity: 0.2, marginBottom: 100 }}></View>
                <View
                    style={{
                        flexDirection: "row",
                        gap: 10,
                        marginTop: 320,
                        paddingHorizontal: 18
                    }}>

                    <TouchableOpacity
                        style={{
                            width: 155,
                            height: 56,
                            borderWidth: 1,
                            borderColor: "white",
                            borderRadius: 24,
                            backgroundColor:isTimePickerVisible?"green":'#cdcdcd',

                            justifyContent: "center",
                            alignItems: "center",
                            flexDirection:"row",
                        
                            
                            gap:8
                        }}
                        onPress={handleClock}
                    >
                        <Image
                        source={require("../assets/images/Plus.png")}
                        style={{height:14,
                            width:14
                        }}
                        />
                        <Text
                        style={{color:isTimePickerVisible?"white":"green"}}>Add Time</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={{
                            width: 155,
                            height: 56,
                            borderWidth: 1,
                            borderColor: "white",
                            borderRadius: 24,
                            backgroundColor:isDatePickerVisible?"green":"#cdcdcd",

                            justifyContent: "center",
                            alignItems: "center",
                            flexDirection:"row",
                        
                            
                            gap:8
                        }}
                        onPress={showDatePicker}
                    >
                        <Image
                        source={require("../assets/images/Plus.png")}
                        style={{height:14,
                            width:14
                        }}
                        />
                        <Text
                        style={{color:isDatePickerVisible?"white":"green"}}>Add Date</Text>
                    </TouchableOpacity>





                </View>
                <View
                    style={{}}>

                    <DateTimePickerModal
                        isVisible={isDatePickerVisible}
                        mode="date"
                        onConfirm={handleConfirm}
                        onCancel={hideDatePicker}
                        buttonTextColorIOS="red"
                    />
                    <DateTimePickerModal
                        isVisible={isTimePickerVisible}
                        mode="time"
                        onConfirm={handleConfirmTime}
                        onCancel={hideTimePicker}
                        buttonTextColorIOS="red"
                    />


                </View>
                {
                    isTimePickerVisible ?
                        <View
                            style={{
                                position:"absolute",
                                bottom:0,
                               
                                width: 400,
                                backgroundColor: "black",
                                opacity: 0.7,
                                height: 1000,
                            }}>

                        </View> : null}

            </View>


            {/*<View
                style={{
                    positon: "absolute",
                top:0,
                    
                    width: 400,
                    backgroundColor: "black",
                    opacity: 0.7,
                    height: 400,
                }}>

            </View>*/}

        </View>
    )
}