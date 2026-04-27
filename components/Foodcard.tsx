import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { AntDesign, FontAwesome } from '@expo/vector-icons';
import { Roboto_400Regular } from '@expo-google-fonts/roboto/400Regular';
import { router } from 'expo-router';

type Props = {
    title: string,
    subTitle: string,
    rating: number,
    image: string,
}

const Foodcard = (props: Props) => {
    return (
        <TouchableOpacity style={styles.card} onPress={()=>router.push('/Burgerdetails')}>
            <Image source = {props.image} style={styles.image} />
            <View>
                <Text style={{ fontWeight: '400', fontSize: 18, color: "#3C2F2F", fontFamily: "Roboto_400Regular" }}>{props.title}</Text>
                <Text style={{fontSize: 15, color: "#3C2F2F", fontFamily: "Roboto_400Regular"}}>{props.subTitle}</Text>
            </View>
            <View style={styles.rating}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <AntDesign name="star" size={24} color="gold" />
                    <Text style={{ fontFamily: "Roboto_400Regular", color: "#3C2F2F" }}>{props.rating}</Text>
                </View>

                <View>
                    <TouchableOpacity>
                        <FontAwesome name="heart-o" size={24} color="black" />
                    </TouchableOpacity>
                </View>


            </View>
        </TouchableOpacity>
    )
}

export default Foodcard

const styles = StyleSheet.create({
    card: {
        width: 200,
        height: 250,
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 20,
        boxShadow: '0px 8px 10px rgba(0, 0, 0, 0.1)',
    },
    image: {
        width: 100,
        height: 100,
        margin: 'auto',
    },
    rating:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 10,
    }
})