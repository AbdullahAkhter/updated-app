import { useState } from "react"
import { View, Text, Image, TouchableOpacity } from "react-native"
import { TextInput } from "react-native"
import axios from "axios"
import { useRouter } from "expo-router"
import { Alert } from "react-native"
import AsyncStorage from "@react-native-async-storage/async-storage"
export default function Login() {
    const [email, setemail] = useState("");
    const [password, setpassword] = useState("");
    const router = useRouter();
    const handleInput = async () => {
        try {
            const response = await axios.post(
                "http://192.168.71.102:3000/Login_in", {
                password: password,
                email: email

            }

            )
            if (response.data.answer) {
                await AsyncStorage.setItem("logged",JSON.stringify({email:email,
                    password:password,
                    isLogin:true
                }))


                router.push('/FirstPage')

                Alert.alert(response.data.message)

            }
            else {
                Alert.alert(response.data.message)
            }
        }
        catch (err) {
            Alert.alert("err", err)
        }
    }
    return (
        <View
            style={{
                flex: 1
            }}>
            <View
                style={{
                    marginTop: 50,
                    alignItems: "center"
                }}
            >
                <Text
                    style={{
                        fontSize: 18,
                        fontWeight: "bold"
                    }}>LOGIN IN</Text>
                <Text>if you have an account</Text>
            </View>
            <View
                style={{
                    gap: 30,
                    paddingHorizontal: 20,
                    marginTop: 50

                }}>
                <View

                    style={{
                        width: 300,
                        height: 56,
                        borderWidth: 1,
                        borderColor: "black",
                        borderRadius: 24,

                    }}>
                    <TextInput
                        placeholder="email"
                        onChangeText={setemail} />
                </View>
                <View

                    style={{
                        width: 300,
                        height: 56,
                        borderWidth: 1,
                        borderColor: "black",
                        borderRadius: 24
                    }}>
                    <TextInput
                        placeholder="password"
                        onChangeText={setpassword} />
                </View>
            </View>
            <TouchableOpacity
                style={{
                    width: 300,
                    height: 56,
                    borderWidth: 1,
                    borderColor: "black",
                    borderRadius: 24,
                    backgroundColor: 'green',
                    alignItems: "center",
                    justifyContent: "center",
                    marginTop: 100,
                    marginHorizontal: 20

                }}
                onPress={handleInput}>
                <Text
                    style={{
                        fontSize: 20,
                        fontWeight: "bold",
                        color: "white"
                    }}>Login in</Text>


            </TouchableOpacity>

            <View
                style={{
                    alignItems: "center",
                    marginTop: 10
                }}>
                <Text
                >If you have not an account?</Text>
                <TouchableOpacity
                    onPress={() => router.push('/Sign_up')}
                >

                    <Text
                        style={{
                            color: "blue"
                        }}>Sign_up</Text>
                </TouchableOpacity>
            </View>

            <View
                style={{
                    alignItems: "center",
                    marginTop: 10
                }}>
                <Text
                >Forget Password?</Text>
                <TouchableOpacity
                    onPress={() => router.push('/Forget_password')}
                >

                    <Text
                        style={{
                            color: "blue"
                        }}>Set a password</Text>
                </TouchableOpacity>
            </View>

        </View>
    )
}