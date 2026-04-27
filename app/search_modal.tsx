import { StyleSheet, Text, View, TextInput, Image, FlatList } from 'react-native'
import React, {useState} from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'
import Modal from '@/components/Modal'
import searchModal from '@/utility/search_Modal'


const Search_modal = () => {

    const [searchText, setSearchText] = useState('');


    const filteredsearchModal = searchModal.filter(item =>
    item.name.toLowerCase().includes(searchText.toLowerCase()) ||
    item.restaurant.toLowerCase().includes(searchText.toLowerCase()) ||
    item.rating.toString().includes(searchText))


  return (
    <SafeAreaView style = {styles.body}>

        <View style = {styles.search}>
            <Ionicons name="search-sharp" size={24} color="grey"/>
            <TextInput placeholder='Search food here' placeholderTextColor={'grey'}
            value= {searchText}
            onChangeText={setSearchText}
            />
        </View>

        <FlatList
        // search function: *filteredFoodItems*
        data={filteredsearchModal}

        // numColumns={2}
        // columnWrapperStyle={{ justifyContent: 'space-between', paddingHorizontal: 20, marginVertical: 20,}}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Modal name={item.name} restaurant={item.restaurant} rating={item.rating} price={item.price} />}
        contentContainerStyle={{ paddingBottom: 300 }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>

  )}

    export default Search_modal
    const styles = StyleSheet.create({

            body: {
        padding: 16,

    },
    search: {
        flexDirection: 'row',
        gap: 16,
        padding:12,
        borderWidth: 1,
        borderRadius: 12,
        marginTop: 36,
        borderColor: '#bbb6b6'
    },

    })