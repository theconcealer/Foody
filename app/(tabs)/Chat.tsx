import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native'
import { Ionicons } from 'expo/vector-icons'

const ChatScreen = () => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const Base_URL = 'https://jsonplaceholder.typicode.com';

  const handlepost = async () => {
    if (!title.trim() || !body.trim()) {
      Alert.alert('Validation Error', 'Please enter both title and body of the post');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(`${Base_URL}/posts`, {
        method: 'POST',
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },

        body: JSON.stringify({
          title,
          body,
          userId: 1, //Assume a logged-in user id
        }),
      });

      if (!response.ok) {
        throw new Error (`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json ();
      Alert.alert ('Success' `Post created successfully! (ID: ${data.id})`);
      setTitle('');
      setBody('');
    }catch (error) {
      console.error('Error creating post:', error);
      Alert.alert('Error', 'Failed to create post please try again');
    } finally {
      setIsSubmitting(false)
    }
  };


  return (
    <SafeAreaView
    style={styles.container}>
      <KeyboardAvoidingView 
        behavior = {Platform.OS === 'ios' ? 'padding' : 'height' }
        style={{flex:1}}
      >

        <ScrollView
          content
        >

        </ScrollView>



      </KeyboardAvoidingView>
    </SafeAreaView>
  )

}