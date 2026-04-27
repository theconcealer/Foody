import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React from 'react'
import { FontAwesome } from '@expo/vector-icons'
import { SafeAreaView } from 'react-native-safe-area-context'
import Topicons from '@/components/Topicons'
import Burgerinfo from '@/components/Burgerinfo'
import bug from '@/assets/images/bug3.png'
import Price from '@/components/Price'
import { useState } from 'react'

const Burgerdetails = () => {
  const [count, setCount] = useState(0);

  const basePrice = 7000

  return (
    <SafeAreaView style={{ padding: 16 }}>

      <Topicons />

      <Burgerinfo
        image={bug}
        title='Cheese Burger'
        subtitle="The Cheeseburger Wendy's Burger is a classic fast food burger that packs a punch of flavor in every bite. Made with a juicy beef patty cooked to perfection it's topped with melted American cheese crispy lettuce ripe tomato and crunchy pickles"
        rating={4.5} time='26 mins' />

      <View style={{ flexDirection: 'row', gap: 16, alignItems: 'center', marginTop: 36 }}>

        {count > 0 && (
          <TouchableOpacity onPress={() => setCount((prev) => Math.max(0, prev - 1))}>
            <FontAwesome name="minus-circle" size={32} color="tomato" />
          </TouchableOpacity>
        )}

        <Text style={{ color: '#1e1e1e', fontSize: 24 }}>{count}</Text>

        <TouchableOpacity
          onPress={() => setCount((prev) => Math.min(10, prev + 1))}
        >
          <FontAwesome name="plus-circle" size={32} color="tomato" />
        </TouchableOpacity>

      </View>


      <Price symbol='N' price={basePrice * count} />

    </SafeAreaView>
  )
}

export default Burgerdetails

const styles = StyleSheet.create({})