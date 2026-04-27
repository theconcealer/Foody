import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { router } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage'

const Login = () => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [submit, setSubmit] = useState(false)

    const handleSubmit = async () => {
        if (!email || !password) {
            alert('Please fill in all fields')
            return;
        }
    }
    return (
        <SafeAreaView style={styles.body}>
            <Text style={{ textAlign: 'center', fontSize: 20, lineHeight: 30, fontWeight: 700, marginTop: 56, }}>Log In</Text>

            <Text style={{ fontSize: 16, lineHeight: 24, color: '#545456', marginTop: 24, }}>Enter email here</Text>

            <View style={styles.parent_phone}>
                {/* <View style ={styles.phone_code}></View> */}

            {/* Email */}
                <View style={styles.phone_number}>
                    <TextInput placeholder='example johndoe@gmail.com' placeholderTextColor={'grey'} value={email} onChangeText={setEmail} />
                </View>
            </View>

            {/* Password */}
            <Text style={{ fontSize: 16, lineHeight: 24, color: '#545456', marginTop: 20, }}>Enter Password</Text>

            <View style={styles.password} >
                <TextInput placeholder='********' placeholderTextColor={'grey'} secureTextEntry value={password} onChangeText={setPassword} />
            </View>


            <TouchableOpacity style={styles.btn} onPress={handleSubmit}>
                <Text style={{ color: '#f9f9f9', textAlign: 'center', fontSize: 16, fontWeight: 600 }}>Login</Text>
            </TouchableOpacity>

            <TouchableOpacity>
                <Text style={{ color: '#EF2A39', textAlign: 'right', fontSize: 16, fontWeight: 400, marginTop: 16, }}>Forgot Password?</Text>
            </TouchableOpacity>

            <Text style={{ textAlign: 'center', fontSize: 16, marginTop: 24, color: '#444446' }}>OR</Text>

            <TouchableOpacity style={styles.secbtn} onPress={()=> router.push('/auth/signup')}>
                <FontAwesome name="google" size={24} color="#626161" />
                <Text style={{ fontSize: 16, lineHeight: 24, color: '#444446', }}>Continue with Google</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.secbtn_2}>
                <FontAwesome name="apple" size={24} color="#626161" />
                <Text style={{ fontSize: 16, lineHeight: 24, color: '#444446', }}>Continue with Apple ID</Text>
            </TouchableOpacity>

            <Text style={{ fontSize: 16, color: 'grey', marginTop: 20, textAlign: 'center' }}>Don't have an account? <Text style={{ color: '#ef2a39', textDecorationLine: 'underline' }} onPress={()=> router.push('/auth/signup')}>Sign Up</Text></Text>


        </SafeAreaView>
    );
};

export default Login;

const styles = StyleSheet.create({
    body: {
        padding: 16,
        backgroundColor: '#f9f9f9',
        flex: 1,
    },

    parent_phone: {
        // flexDirection: 'row',
        // borderWidth: 1,
        height: 48,
        borderRadius: 8,
        marginTop: 12
    },


    phone_number: {
        width: '100%',
        height: '100%',
        borderWidth: 1,
        padding: 16,
        borderRadius: 8,
        borderColor: 'grey'
    },

    password: {
        borderWidth: 1,
        padding: 16,
        borderRadius: 8,
        borderColor: 'grey',
        marginTop: 12,
    },

    btn: {
        backgroundColor: '#EF2A39',
        padding: 20,
        borderRadius: 8,
        marginTop: 44,
    },

    secbtn: {
        flexDirection: 'row',
        backgroundColor: '#ffdbbf',
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        marginTop: 28,
    },

    secbtn_2: {
        flexDirection: 'row',
        backgroundColor: '#ffdbbf',
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        marginTop: 16,
    },

})