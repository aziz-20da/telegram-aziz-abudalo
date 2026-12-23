
import { useState } from 'react';
import {
  FlatList,
  Modal,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

type Country = {
  name: string;
  code: string;
  flag: string;
};

const countries: Country[] = [
  { name: 'Palestine', code: '+970', flag: '🇵🇸' },
  { name: 'Jordan', code: '+962', flag: '🇯🇴' },
  { name: 'Egypt', code: '+20', flag: '🇪🇬' },
  { name: 'Saudi Arabia', code: '+966', flag: '🇸🇦' },
  { name: 'United Arab Emirates', code: '+971', flag: '🇦🇪' },
];

export default function PhoneScreen() {
  const [selectedCountry, setSelectedCountry] =
    useState<Country>(countries[0]);

  const [phoneNumber, setPhoneNumber] = useState('');

  const [showCountries, setShowCountries] = useState(false);

  const validNumber =
    phoneNumber.length >= 7 && phoneNumber.length <= 15;

  function handleContinue() {
    if (!validNumber) return;

    const fullNumber =
      `${selectedCountry.code} ${phoneNumber}`;

    router.push({
      pathname: '/verify',
      params: {
        phone: fullNumber,
      },
    });
  }

  return (
    <View style={styles.container}>
      <StatusBar
        
        barStyle="dark-content"
      />

      <Pressable
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Ionicons
          name="arrow-back"
          size={26}
          color="#222222"
        />
      </Pressable>

      <View style={styles.content}>
        <Text style={styles.title}>
          Your Phone Number
        </Text>

        <Text style={styles.description}>
          Please confirm your country code and
          enter your phone number.
        </Text>

        <Pressable
          style={styles.countrySelector}
          onPress={() => setShowCountries(true)}
        >
          <Text style={styles.flag}>
            {selectedCountry.flag}
          </Text>

          <Text style={styles.countryName}>
            {selectedCountry.name}
          </Text>

          <Ionicons
            name="chevron-down"
            size={20}
            color="#777777"
          />
        </Pressable>

        <View style={styles.phoneRow}>
          <View style={styles.codeBox}>
            <Text style={styles.codeText}>
              {selectedCountry.code}
            </Text>
          </View>

          <TextInput
            style={styles.phoneInput}
            value={phoneNumber}
            onChangeText={(value) =>
              setPhoneNumber(value.replace(/\D/g, ''))
            }
            placeholder="Phone number"
            placeholderTextColor="#AAAAAA"
            keyboardType="phone-pad"
            maxLength={15}
          />
        </View>

        <Text style={styles.hint}>
          Demo only — no real SMS will be sent.
        </Text>

        <Pressable
          style={styles.demoButton}
          onPress={() => setPhoneNumber('599123456')}
        >
          <Text style={styles.demoText}>
            Use demo number
          </Text>
        </Pressable>
      </View>

      <Pressable
        style={[
          styles.continueButton,
          !validNumber && styles.disabledButton,
        ]}
        disabled={!validNumber}
        onPress={handleContinue}
      >
        <Text style={styles.continueText}>
          Continue
        </Text>
      </Pressable>

      <Modal
        visible={showCountries}
        transparent
        animationType="slide"
        onRequestClose={() => setShowCountries(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                Select Country
              </Text>

              <Pressable
                onPress={() => setShowCountries(false)}
              >
                <Ionicons
                  name="close"
                  size={25}
                  color="#222222"
                />
              </Pressable>
            </View>

            <FlatList
              data={countries}
              keyExtractor={(item) => item.code}
              renderItem={({ item }) => (
                <Pressable
                  style={styles.countryItem}
                  onPress={() => {
                    setSelectedCountry(item);
                    setShowCountries(false);
                  }}
                >
                  <Text style={styles.flag}>
                    {item.flag}
                  </Text>

                  <Text style={styles.countryItemName}>
                    {item.name}
                  </Text>

                  <Text style={styles.countryCode}>
                    {item.code}
                  </Text>
                </Pressable>
              )}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 25,
    paddingTop: 50,
    paddingBottom: 30,
  },

  backButton: {
    width: 45,
    paddingVertical: 10,
  },

  content: {
    marginTop: 60,
    alignItems: 'center',
  },

  title: {
    fontSize: 27,
    fontWeight: '700',
    color: '#222222',
    marginBottom: 15,
  },

  description: {
    fontSize: 15,
    lineHeight: 24,
    textAlign: 'center',
    color: '#777777',
    marginBottom: 45,
  },

  countrySelector: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#229ED9',
    paddingVertical: 14,
    marginBottom: 20,
  },

  flag: {
    fontSize: 24,
    marginRight: 12,
  },

  countryName: {
    flex: 1,
    fontSize: 18,
    color: '#222222',
  },

  phoneRow: {
    flexDirection: 'row',
    width: '100%',
    gap: 15,
  },

  codeBox: {
    borderBottomWidth: 1,
    borderBottomColor: '#229ED9',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },

  codeText: {
    fontSize: 19,
    color: '#222222',
  },

  phoneInput: {
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: '#229ED9',
    fontSize: 19,
    color: '#222222',
    paddingVertical: 10,
  },

  hint: {
    fontSize: 12,
    color: '#999999',
    marginTop: 22,
    textAlign: 'center',
  },

  demoButton: {
    marginTop: 24,
    padding: 12,
  },

  demoText: {
    color: '#229ED9',
    fontWeight: '600',
    fontSize: 15,
  },

  continueButton: {
    backgroundColor: '#229ED9',
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 'auto',
  },

  disabledButton: {
    opacity: 0.4,
  },

  continueText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },

  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'flex-end',
  },

  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    padding: 22,
    maxHeight: '65%',
  },

  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },

  modalTitle: {
    fontSize: 21,
    fontWeight: '700',
    color: '#222222',
  },

  countryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 17,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },

  countryItemName: {
    flex: 1,
    color: '#222222',
    fontSize: 16,
  },

  countryCode: {
    color: '#777777',
    fontSize: 16,
  },
});
