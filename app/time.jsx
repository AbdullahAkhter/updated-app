import { useState } from "react";
import{View,Text} from "react-native"
import DateTimePickerModal from "react-native-modal-datetime-picker";
export default function Clock(){
    const [isTimePickerVisible, setTimePickerVisibility] = useState(false);
    const showTimePicker = () => setTimePickerVisibility(true);
    const hideTimePicker = () => setTimePickerVisibility(false);
    const handleConfirmTime = (date) => {
    console.log("Selected Date: ", date);
    hideTimePicker();}
    return(
        <View
        style={{flex:1,
            backgroundColor:"black",
            opacity:0.7
        }}>
            <DateTimePickerModal
           isVisible={isTimePickerVisible}
           mode="time"
           onConfirm={handleConfirmTime}
           onCancel={hideTimePicker}
            buttonTextColorIOS="red"
           />

        </View>
    )
}