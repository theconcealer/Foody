import { StyleSheet, Text, View, TouchableOpacity} from 'react-native'
import React from 'react'


type Props = {
    price: number
    symbol: string
}


const Price = (props:Props) => {
  return (
    <View style={styles.container}>
        <View style = {styles.price_Bg}>
            <Text style = {styles.price_text}>{props.symbol} {props.price}</Text>
        </View>

        <TouchableOpacity style = {styles.btn}>
            <Text style = {styles.btn_text}>Checkout</Text>
        </TouchableOpacity>
    </View>
  )
}

export default Price

const styles = StyleSheet.create({

    container: {
        marginTop: 92,
        flexDirection: 'row',
        justifyContent: 'space-between',

    },

    price_Bg: {
        padding: 20,
        backgroundColor: 'tomato',
        width: 'auto',
        borderRadius: 12
    },

    price_text: {
        textAlign: 'center',
        fontSize: 16,
        lineHeight: 24,
        fontWeight: 800,
        color: '#f9f9f9'

    },

    btn: {
        padding: 20,
        backgroundColor: '#3C2F2F',
        width: 180,
        borderRadius:12,
    },

    btn_text: {
        textAlign: 'center',
        fontSize: 16,
        lineHeight: 24,
        fontWeight: 600,
        color: '#f9f9f9'
    }

})