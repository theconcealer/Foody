import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const Profile = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={{styles.listContainer}}>

      </View>



    </SafeAreaView>
  )
}

export default Profile

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#f9f9f9',
    flex: 1,
  },

  listContainer:{
    flex:1,
    paddingHorizontal: 16,
  }


})