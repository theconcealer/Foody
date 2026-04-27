import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Feather, Ionicons } from '@expo/vector-icons'
import { router } from 'expo-router'

const Topicons = () => {
  return (
    <View style = {styles.topIcons}>
        <Feather name="arrow-left" size={24} color="#1e1e1e" onPress={()=> router.back ()} />
        <Ionicons name="search-sharp" size={24} color="grey"  onPress={()=> router.push('/search_modal')}/>
    </View>
  )
}

export default Topicons

const styles = StyleSheet.create({

    topIcons:{
        width:'100%',
        height: 40,
        // borderWidth: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    }
})