import { Tabs } from "expo-router";
import { Ionicons, FontAwesome } from "@expo/vector-icons";

export default function TabLayout() {
 return (
 <Tabs
 screenOptions={({ route }) => ({
 headerShown: false,

  tabBarActiveTintColor: "#EF2A39", // color for active tab
  tabBarInactiveTintColor: "#b8b3b3", // color for inactive tab

 tabBarIcon: ({ size }) => {
 const name = route.name === "home" ? "home" : "settings";
 return <Ionicons name={name} size={size} />;
 },

// styling the NavBar: youensure you call the "tabBarStyle" inside the screen options open it with a curly bracket and style inside

 tabBarStyle: {
    
 }

 })}
 >
 <Tabs.Screen name="Home" options={{
    headerShown: false,
    tabBarIcon: ({size, color}) => <FontAwesome name = "home" size={size} color={color} />
 }} />

 <Tabs.Screen name="Favorite" options={{
    headerShown: false,
    tabBarIcon: ({size, color}) => <FontAwesome name = "heart" size={size} color={color} />
 }} />


 <Tabs.Screen name="Add" options={{
    headerShown: false,
    tabBarIcon: ({size, color}) => <FontAwesome name = "plus-circle" size={size} color={color} />
 }} />

 <Tabs.Screen name="Chat" options={{
    headerShown: false,
    tabBarIcon: ({size, color}) => <FontAwesome name = "comments" size={size} color={color} />
 }} />

 

  <Tabs.Screen name="Profile" options={{
    headerShown: false,
    tabBarIcon: ({size, color}) => <FontAwesome name = "user" size={size} color={color} />
 }} />

 


 </Tabs>
 );
}