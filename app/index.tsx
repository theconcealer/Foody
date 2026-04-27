import { ImageBackground, StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import {LinearGradient} from 'expo-linear-gradient'
import img from '@/assets/images/Splash screen.jpg'
import { useRouter } from 'expo-router'

const Splash = () => {

    const router = useRouter();
    useEffect (() => {
        const timer = setTimeout(() =>{
            router.push("/auth/login")
        },
        2000
    );

        return() => clearTimeout (timer);
    }, [router]);

  return (
    // How to add a gradient background (ensure linear gradient is imported)

    // <LinearGradient colors={["#ff9347", "#d9d9d9"]}
    // style = {{flex: 1, justifyContent: "center", alignItems: 'center'}}
    // >

    // <Text style = {{fontSize: 40, color: '#f9f9f9'}}>DeliverEat</Text>

    // </LinearGradient>


    <ImageBackground source = {img} resizeMode='cover' style = {styles.background}></ImageBackground>
  )
}

export default Splash

const styles = StyleSheet.create({

    background:{
        flex: 1,
        width: '100%',
        height: '100%',
    }
})