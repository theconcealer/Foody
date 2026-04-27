import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { FontAwesome } from '@expo/vector-icons'
import { router } from 'expo-router'
import Storage from '@/utility/storage'

const signup = () => {

  const [fullname, setFullname] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)


  const handleRegister = async () => {
    if (!fullname || !email || !password || !confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }

    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      Alert.alert('Error', 'Please enter a valid email');
      return;
    }

    setIsSubmitting(true);

    try {
      const existingUsers = await Storage.getItem('users');
      let users = existingUsers ? JSON.parse(existingUsers) : {};

      if (users[email]) {
        Alert.alert('Error', 'A user already exists with this email');
        return;
      }

      users[email] = { password, fullname };

      await Storage.setItem('users', JSON.stringify(users));

      Alert.alert('Success', 'Registration successful! Please sign in', [
        { text: 'OK', onPress: () => router.replace('/auth/login') }
      ]);

    } catch (error) {
      console.error('Registration error:', error);
      Alert.alert('Error', 'Registration failed, please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.body}>

      <Text style={styles.title}>Sign Up</Text>

      {/* Fullname */}
      <Text style={styles.label}>Full Name</Text>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder='John Doe'
          placeholderTextColor='grey'
          value={fullname}
          onChangeText={setFullname}
        />
      </View>

      {/* Email */}
      <Text style={styles.label}>Email Address</Text>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder='johndoe@gmail.com'
          placeholderTextColor='grey'
          value={email}
          onChangeText={setEmail}
          keyboardType='email-address'
          autoCapitalize='none'
        />
      </View>

      {/* Password */}
      <Text style={styles.label}>Password</Text>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder='********'
          placeholderTextColor='grey'
          secureTextEntry={!showPassword}
          value={password}
          onChangeText={setPassword}
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeIcon}>
          <FontAwesome name={showPassword ? 'eye' : 'eye-slash'} size={20} color='grey' />
        </TouchableOpacity>
      </View>

      {/* Confirm Password */}
      <Text style={styles.label}>Confirm Password</Text>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder='********'
          placeholderTextColor='grey'
          secureTextEntry={!showConfirm}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />
        <TouchableOpacity onPress={() => setShowConfirm(!showConfirm)} style={styles.eyeIcon}>
          <FontAwesome name={showConfirm ? 'eye' : 'eye-slash'} size={20} color='grey' />
        </TouchableOpacity>
      </View>

      {/* Submit Button */}
      <TouchableOpacity
        style={[styles.btn, isSubmitting && styles.btnDisabled]}
        onPress={handleRegister}
        disabled={isSubmitting}
      >
        <Text style={styles.btnText}>
          {isSubmitting ? 'Creating Account...' : 'Sign Up'}
        </Text>
      </TouchableOpacity>

      <Text style={styles.signinText}>
        Already have an account?{' '}
        <Text style={styles.signinLink} onPress={() => router.back()}>
          Sign In
        </Text>
      </Text>

    </SafeAreaView>
  )
}

export default signup


const styles = StyleSheet.create({
  body: {
    padding: 16,
    backgroundColor: '#f9f9f9',
    flex: 1,
  },

  title: {
    textAlign: 'center',
    fontSize: 20,
    lineHeight: 30,
    fontWeight: '700',
    marginTop: 56,
  },

  label: {
    fontSize: 16,
    lineHeight: 24,
    color: '#545456',
    marginTop: 20,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'grey',
    borderRadius: 8,
    paddingHorizontal: 16,
    height: 52,
    marginTop: 8,
  },

  input: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },

  eyeIcon: {
    padding: 4,
  },

  btn: {
    backgroundColor: '#ef2a39',
    padding: 16,
    borderRadius: 8,
    marginTop: 44,
    alignItems: 'center',
  },

  btnDisabled: {
    backgroundColor: '#f28b92',
  },

  btnText: {
    color: '#f9f9f9',
    fontSize: 16,
    fontWeight: '600',
  },

  signinText: {
    fontSize: 16,
    color: 'grey',
    marginTop: 20,
    textAlign: 'center',
  },

  signinLink: {
    color: '#ef2a39',
    textDecorationLine: 'underline',
  },
})