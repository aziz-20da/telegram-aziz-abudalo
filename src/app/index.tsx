
import { useEffect, useState } from 'react';

import { FontAwesome5 } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import {
  ActivityIndicator,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const SESSION_KEY = '@telegram_aziz_abudalo_logged_in_v1';

export default function WelcomeScreen() {
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function checkSavedSession() {
      try {
        const saved = await AsyncStorage.getItem(SESSION_KEY);
        if (!isMounted) return;

        if (saved === 'true') {
          router.replace('/chats');
          return;
        }
      } catch (error) {
        console.warn('Unable to check login session:', error);
      }

      if (isMounted) setCheckingSession(false);
    }

    void checkSavedSession();

    return () => {
      isMounted = false;
    };
  }, []);

  // Avoid flashing Welcome while an existing login is being checked.
  if (checkingSession) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" />
        <ActivityIndicator size="large" color="#229ED9" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar  barStyle="dark-content" />

      <View style={styles.logoCircle}>
        <FontAwesome5
          name="telegram-plane"
          size={65}
          color="#FFFFFF"
        />
      </View>

      <Text style={styles.title}>
        Telegram
      </Text>

      <Text style={styles.description}>
        The world's fastest messaging app.
        {'\n'}
        It is free and secure.
      </Text>

      <Pressable
        style={styles.startButton}
        onPress={() => router.push('/phone')}
        accessibilityRole="button"
        accessibilityLabel="Start Messaging"
      >
        <Text style={styles.buttonText}>
          Start Messaging
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },

  logoCircle: {
    width: 136,
    height: 136,
    borderRadius: 68,
    backgroundColor: '#229ED9',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 28,
  },

  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#171717',
    marginBottom: 14,
  },

  description: {
    fontSize: 16,
    lineHeight: 25,
    color: '#7A7A7A',
    textAlign: 'center',
    marginBottom: 50,
  },

  startButton: {
    width: '100%',
    paddingVertical: 17,
    backgroundColor: '#229ED9',
    borderRadius: 12,
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
