// app/_layout.js
import { Stack } from "expo-router"
import { Provider } from "react-redux"
import { store } from "../reduxStore/store"

export default function Layout() {
  return (
    <Provider store={store}>
      <Stack
      screenOptions={{
        headerShown:false
      }} />
    </Provider>
  )
}
