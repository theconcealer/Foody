
import { Stack } from 'expo-router'

export default function Rootlayout()  {
  return (
    <Stack>

      <Stack.Screen name= "index" options={{headerShown: false}}/>
      <Stack.Screen name="modal" options={{headerShown: false}}/>

      <Stack.Screen name="(tabs)" options={{headerShown: false}}/>

      <Stack.Screen name="auth" options={{headerShown: false}}/>
      <Stack.Screen name="Burgerdetails" options={{headerShown: false}}/>

      <Stack.Screen name="search_modal" options={{headerShown: false, presentation:'modal'}}/>


    </Stack>
  )
};


