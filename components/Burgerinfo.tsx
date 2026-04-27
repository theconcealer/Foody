import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { AntDesign } from '@expo/vector-icons'

 type Props = {
        image: string,
        title: string,
        rating: number,
        subtitle: string, 
        time: string,
    }

const Burgerinfo = (props:Props) => {

  return (
    <View>
      
        <Image source={props.image} style = {styles.image}></Image>
        <Text style = {styles.title}>{props.title}</Text>

        {/* Ratings */}
        <View style = {styles.rating}>
            <AntDesign name="star" size={24} color="gold" />
            <Text style = {styles.rtng_text}>{props.rating} - {props.time}</Text>
        </View>

        <Text style = {styles.subtitle}>{props.subtitle}</Text>



    </View>
  )
}

export default Burgerinfo

const styles = StyleSheet.create({

    image: {
        margin: 'auto',
        width: 340,
        height: 340.
    },

    title:{
        fontSize: 24,
        fontWeight: 700,
        color: '#1e1e1e',
        lineHeight: 36
    },

    rating: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginTop: 12,

    },

    subtitle: {
        marginTop: 12,
        fontSize: 16,
        color: '#393838',
        lineHeight: 24

    },

    rtng_text: {
        color: '#7a7575',
        fontSize: 14,
        lineHeight: 21,
        fontWeight: 600
    }


})