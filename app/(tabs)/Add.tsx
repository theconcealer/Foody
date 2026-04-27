import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'



const Add = () => {
  return (
    <SafeAreaView style ={styles.body}>
                <Text>Add Item</Text>
        
                
        
            </SafeAreaView>
  )
}

export default Add


// Styling here
const styles = StyleSheet.create({

     body:{
        padding: 16,
        backgroundColor: '#f9f9f9',
        flex: 1,
    },
})