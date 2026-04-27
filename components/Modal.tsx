import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { AntDesign } from '@expo/vector-icons'

type Props = {
    name: string,
    restaurant: string,
    rating: number,
    price: number
}


const Modal = (props: Props) => {
  return (
    <SafeAreaView>
    <View style ={{ flexDirection: 'row', height: 150, marginTop: 32}}>

            <View style = {styles.img}>
                <Image source={require('@/assets/images/bug3.png')} style = {{width: 135, height: 135, }}/>
            </View>

            <View style = {styles.info}>

                <Text style={styles.name}>{props.name}</Text>
                <Text style={styles.restaurant}>{props.restaurant}</Text>

                <View style={{flexDirection: 'row', marginTop:8, gap: 4,  alignItems: 'center',}}>
                    <AntDesign name="star" size={24} color="gold" />
                    <Text style={styles.rating}>{props.rating}</Text>
                </View>

                <Text style={styles.price}>{props.price}</Text>

            </View>
        </View>




    </SafeAreaView>
  )
}

export default Modal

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

    img:{
        width: '40%',
        // borderWidth: 2,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#e8e8ea'
        
    },

    info: {
        paddingHorizontal:16,
    },

    name: {
        fontSize:20,
        fontWeight: 600,
        lineHeight:30,
        color: '#1e1e1e'
    },
    restaurant: {
        fontSize: 16,
        marginTop:4,
        lineHeight: 24,
        color: '#7c7979'
    }, 

    rating: {
        color: '#959292',

    },

    price:{
        marginTop: 8,
        fontSize: 18,
        lineHeight: 27,
        fontWeight: 600,
        color: 'tomato'
        
    }

})
  
