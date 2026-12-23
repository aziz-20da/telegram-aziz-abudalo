
import type { ComponentRef } from 'react';
import { useRef, useState } from 'react';

import {
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import {
  router,
  useLocalSearchParams,
} from 'expo-router';

import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Demo verification code
const DEMO_CODE = '12345';
const SESSION_KEY = '@telegram_aziz_abudalo_logged_in_v1';

export default function VerifyScreen() {
  // Receive phone number from previous screen
  const { phone } = useLocalSearchParams<{
    phone?: string;
  }>();

  // Verification code and error message
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const isSavingSession = useRef(false);

  // Correct TextInput ref type
  const inputRef =
    useRef<ComponentRef<typeof TextInput>>(null);

  const phoneNumber =
    typeof phone === 'string'
      ? phone
      : 'No number provided';

  // Save login state only after the correct 5-digit demo code.
  async function handleCodeChange(value: string) {
    if (isSavingSession.current) return;

    const cleanCode = value
      .replace(/\D/g, '')
      .slice(0, 5);

    setCode(cleanCode);
    setError('');

    if (cleanCode.length !== 5) return;

    if (cleanCode !== DEMO_CODE) {
      setError('Incorrect code. Please try again.');
      return;
    }

    isSavingSession.current = true;

    try {
      await AsyncStorage.setItem(SESSION_KEY, 'true');
      router.replace('/chats');
    } catch (error) {
      console.warn('Unable to save login session:', error);
      isSavingSession.current = false;
      setError('Could not save your login. Please try again.');
    }
  }

  // Clear code and focus the input again
  function clearCode() {
    setCode('');
    setError('');
    inputRef.current?.focus();
  }

  // Return to phone number screen
  function editPhoneNumber() {
    router.back();
  }

  return (
    <View style={styles.container}>
      {/* Status Bar */}
      <StatusBar barStyle="dark-content" />

      {/* Back Button */}
      <Pressable
        style={styles.backButton}
        onPress={editPhoneNumber}
        accessibilityRole="button"
        accessibilityLabel="Back"
      >
        <Ionicons
          name="arrow-back"
          size={26}
          color="#222222"
        />
      </Pressable>

      <View style={styles.content}>
        {/* Lock Icon */}
        <View style={styles.iconCircle}>
          <Ionicons
            name="lock-closed-outline"
            size={48}
            color="#229ED9"
          />
        </View>

        {/* Title */}
        <Text style={styles.title}>
          Enter Code
        </Text>

        <Text style={styles.description}>
          Enter the verification code for
        </Text>

        {/* Phone Number */}
        <Text style={styles.phone}>
          {phoneNumber}
        </Text>

        {/* Edit Phone Number */}
        <Pressable
          onPress={editPhoneNumber}
          style={styles.editButton}
          accessibilityRole="button"
        >
          <Ionicons
            name="pencil-outline"
            size={17}
            color="#229ED9"
          />

          <Text style={styles.editText}>
            Edit phone number
          </Text>
        </Pressable>

        {/* Verification Code Boxes */}
        <Pressable
          style={styles.codeArea}
          onPress={() =>
            inputRef.current?.focus()
          }
          accessibilityRole="button"
          accessibilityLabel="Enter verification code"
        >
          {Array.from({ length: 5 }).map(
            (_, index) => (
              <View
                key={index}
                style={[
                  styles.codeBox,
                  code.length === index &&
                    styles.activeBox,
                  error !== '' &&
                    styles.errorBox,
                ]}
              >
                <Text style={styles.codeDigit}>
                  {code[index] || ''}
                </Text>
              </View>
            )
          )}

          {/* Hidden Input for 5-digit Code */}
          <TextInput
            ref={inputRef}
            style={styles.hiddenInput}
            value={code}
            onChangeText={handleCodeChange}
            keyboardType="number-pad"
            maxLength={5}
            autoFocus
            caretHidden
            selectionColor="#229ED9"
            accessibilityLabel="Verification code"
            textContentType="oneTimeCode"
          />
        </Pressable>

        {/* Error Message */}
        {error !== '' && (
          <Text style={styles.errorText}>
            {error}
          </Text>
        )}

        <Text style={styles.hint}>
          This is a demo. No SMS will be sent.
        </Text>

        {/* Demo Code */}
        <View style={styles.demoBox}>
          <Text style={styles.demoLabel}>
            Demo verification code
          </Text>

          <Text style={styles.demoCode}>
            {DEMO_CODE}
          </Text>
        </View>

        {/* Clear Code Button */}
        <Pressable
          style={styles.retryButton}
          onPress={clearCode}
          accessibilityRole="button"
          accessibilityLabel="Clear verification code"
        >
          <Text style={styles.retryText}>
            Clear code
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: 50,
    paddingHorizontal: 24,
  },

  backButton: {
    width: 48,
    paddingVertical: 10,
  },

  content: {
    alignItems: 'center',
    marginTop: 45,
  },

  iconCircle: {
    width: 115,
    height: 115,
    borderRadius: 58,
    backgroundColor: '#EAF6FC',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },

  title: {
    fontSize: 27,
    fontWeight: '700',
    color: '#222222',
    marginBottom: 12,
  },

  description: {
    fontSize: 15,
    color: '#777777',
    textAlign: 'center',
  },

  phone: {
    fontSize: 20,
    fontWeight: '600',
    color: '#222222',
    marginTop: 10,
  },

  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
    gap: 6,
  },

  editText: {
    color: '#229ED9',
    fontSize: 15,
    fontWeight: '600',
  },

  codeArea: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    marginTop: 48,
    position: 'relative',
  },

  codeBox: {
    width: '17%',
    height: 62,
    borderWidth: 1.5,
    borderColor: '#DDDDDD',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FAFAFA',
  },

  activeBox: {
    borderColor: '#229ED9',
    borderWidth: 2,
  },

  errorBox: {
    borderColor: '#E53935',
  },

  codeDigit: {
    fontSize: 26,
    fontWeight: '600',
    color: '#222222',
  },

  hiddenInput: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: 62,
    opacity: 0.01,
  },

  errorText: {
    color: '#E53935',
    fontSize: 14,
    marginTop: 18,
    textAlign: 'center',
  },

  hint: {
    fontSize: 13,
    color: '#999999',
    marginTop: 28,
    textAlign: 'center',
  },

  demoBox: {
    backgroundColor: '#EAF6FC',
    width: '100%',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 28,
  },

  demoLabel: {
    color: '#607D8B',
    fontSize: 13,
    marginBottom: 8,
  },

  demoCode: {
    color: '#229ED9',
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: 7,
  },

  retryButton: {
    marginTop: 22,
    padding: 12,
  },

  retryText: {
    fontSize: 15,
    color: '#229ED9',
    fontWeight: '600',
  },
});
