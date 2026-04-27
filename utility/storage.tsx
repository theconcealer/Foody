import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

const inMemoryStore: Record<string, string> = {};
const hasNativeAsyncStorage = Boolean(AsyncStorage && typeof AsyncStorage.getItem === 'function');

// storage utility that works on both native and web
class Storage {
    // get item from storage
    static async getItem(key: string): Promise<string | null> {
        try {
            if (Platform.OS === 'web') {
                // Use localstorage for web
                return localStorage.getItem(key);
            }

            if (!hasNativeAsyncStorage) {
                console.warn('AsyncStorage native module unavailable; using fallback memory storage.');
                return inMemoryStore[key] ?? null;
            }

            return await AsyncStorage.getItem(key);
        } catch (error) {
            console.error('Storage getItem error:', error);
            return null
        }
    }


    // set item in storage

    static async setItem(key: string, value: string): Promise<void> {
        try {
            if (Platform.OS === 'web') {
                // use localstorage for web
                localStorage.setItem(key, value);
                return;
            }

            if (!hasNativeAsyncStorage) {
                console.warn('AsyncStorage native module unavailable; using fallback memory storage.');
                inMemoryStore[key] = value;
                return;
            }

            await AsyncStorage.setItem(key, value);
        } catch (error) {
            console.error('storage setItem error:', error)
            throw error;
        }
    }

    // Clear all storage
    static async clear(): Promise<void> {
        try {
            if (Platform.OS === 'web') {
                // use localStorage for web
                localStorage.clear();
                return;
            }

            if (!hasNativeAsyncStorage) {
                console.warn('AsyncStorage native module unavailable; clearing fallback memory storage.');
                Object.keys(inMemoryStore).forEach(key => delete inMemoryStore[key]);
                return;
            }

            await AsyncStorage.clear();
        } catch (error) {
            console.error('Storage clear error:', error);
            throw error;
        }
    }


}

export default Storage;