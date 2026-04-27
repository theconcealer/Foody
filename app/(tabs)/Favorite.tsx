import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'


const Favorite = () => {
  return (
    <SafeAreaView style ={styles.body}>
                <Text>Index</Text>
        
                
        
            </SafeAreaView>
  )
}

export default Favorite

const styles = StyleSheet.create({
     body:{
        padding: 16,
        backgroundColor: '#f9f9f9',
        flex: 1,
    },
})