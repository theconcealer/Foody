import filterImg from "@/assets/images/filter.png";
import Foodcard from '@/components/Foodcard';
import Header from '@/components/Header';
import foodItems from '@/utility/data';
import Feather from '@expo/vector-icons/Feather';
import React from 'react';
import { FlatList, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from "react";


const Home = () => {
  // Search funtion
  const [searchText, setSearchText] = useState('');

  const filteredFoodItems = foodItems.filter(item =>
    item.title.toLowerCase().includes(searchText.toLowerCase()) ||
    item.subtitle.toLowerCase().includes(searchText.toLowerCase()) ||
    item.rating.toString().includes(searchText)
  )

  return (
    <SafeAreaView style={{flex: 1}}>
      <Header />

      {/* search */}
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, marginBottom: 20, gap: 20 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1, backgroundColor: '#FFFFFF', padding: 8, borderRadius: 20, borderWidth: 1, borderColor: '#f9f9f9', boxShadow: '0px 6px 8px rgba(0, 0, 0, 0.1)' }}>
          <Feather name="search" size={24} color="black" />

          <TextInput placeholder='Search' 
          
          // search function inside the input
          value ={searchText}
          onChangeText = {setSearchText}
          
          style={{ borderWidth: 1, borderColor: '#f9f9f9', padding: 10, borderRadius: 10 }} />

        </View>

        <TouchableOpacity>
          <Image source={filterImg} style={{ width: 50, height: 50 }} />
        </TouchableOpacity>
      </View>

      {/* scroolable list of food items */}
      <ScrollView style={{ paddingHorizontal: 20 }} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 20 }}>
        <TouchableOpacity style={styles.con}><Text style={styles.text}>All</Text> </TouchableOpacity>
        <TouchableOpacity style={styles.con}><Text style={styles.text}>Combo</Text></TouchableOpacity>
        <TouchableOpacity style={styles.con}><Text style={styles.text}>Burgers</Text></TouchableOpacity>
        <TouchableOpacity style={styles.con}><Text style={styles.text}>Pizza</Text></TouchableOpacity>
        <TouchableOpacity style={styles.con}><Text style={styles.text}>Salads</Text></TouchableOpacity>
      </ScrollView>

      {/* Flatlist */}

      {filteredFoodItems.length === 0 ? (
        <View style = {{flex: 1, justifyContent: 'center', alignItems: 'center', marginBottom: 200}}>
          <Feather name="inbox" size = {64} color= '#ccc'/>
          <Text style = {{fontSize: 18, color: '#999', marginTop: 16, fontWeight: '600'}}> No items found</Text>
          <Text style = {{fontSize: 14, color: '#bbb', marginTop: 8, textAlign: 'center'}}> No items found</Text>
          
        </View>
        

      ) : (
      <FlatList
        // search function: *filteredFoodItems*
        data={filteredFoodItems}

        numColumns={2}
        columnWrapperStyle={{ justifyContent: 'space-between', paddingHorizontal: 20, marginVertical: 20,}}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Foodcard title={item.title} subTitle={item.subtitle} rating={item.rating} image={item.Image} />}
        contentContainerStyle={{ paddingBottom: 300 }}
        showsVerticalScrollIndicator={false}
      />
      )}

    </SafeAreaView>
  )
}

export default Home

const styles = StyleSheet.create({
  text: {
    textAlign: 'center',
    fontSize: 20,
    fontFamily: "Lobster_400Regular",
  },

  con: {
    width: 100,
    height: 50,
    backgroundColor: '#f9f9f9',
    borderRadius: 20,
    justifyContent: 'center'
  }

})