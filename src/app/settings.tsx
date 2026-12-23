
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';

import {
  Alert,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppearance } from '../state/AppearanceContext';
import { useChannelData } from '../state/ChannelContext';
import { useChatData } from '../state/ChatContext';
import { useGroupData } from '../state/GroupContext';

const SESSION_KEY = '@telegram_aziz_abudalo_logged_in_v1';

export default function SettingsScreen() {
  const { appearance } = useAppearance();
  const { chats } = useChatData();
  const { groups } = useGroupData();
  const { channels } = useChannelData();

  const dark = appearance.theme === 'dark';
  const accent = appearance.accent;

  const background = dark ? '#101820' : '#F2F5F7';
  const cardColor = dark ? '#1B2935' : '#FFFFFF';
  const textColor = dark ? '#FFFFFF' : '#242424';
  const mutedColor = dark ? '#A2B1BD' : '#8797A3';

  async function handleLogout() {
    try {
      // Only remove the login session. Do not clear other saved data.
      await AsyncStorage.removeItem(SESSION_KEY);
      router.replace('/');
    } catch (error) {
      console.warn('Logout failed:', error);
      Alert.alert('Error', 'Unable to log out. Please try again.');
    }
  }

  function confirmLogout() {
    Alert.alert(
      'Log Out',
      'Do you want to log out of this demo account?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Log Out',
          style: 'destructive',
          onPress: () => { void handleLogout(); },
        },
      ]
    );
  }

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: background },
      ]}
      edges={['top', 'bottom']}
    >
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View
        style={[
          styles.header,
          { backgroundColor: accent },
        ]}
      >
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Back to chats"
        >
          <Ionicons
            name="arrow-back"
            size={26}
            color="#FFFFFF"
          />
        </Pressable>

        <Text style={styles.headerTitle}>
          Settings
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Demo account */}
        <View
          style={[
            styles.profileCard,
            { backgroundColor: cardColor },
          ]}
        >
          <View
            style={[
              styles.avatar,
              { backgroundColor: accent },
            ]}
          >
            <Text style={styles.avatarText}>A</Text>
          </View>

          <Text
            style={[
              styles.userName,
              { color: textColor },
            ]}
          >
            Aziz Abu Dalo
          </Text>

          <Text
            style={[
              styles.demoLabel,
              { color: mutedColor },
            ]}
          >
            Demo Telegram Account
          </Text>
        </View>

        <Text
          style={[
            styles.sectionTitle,
            { color: mutedColor },
          ]}
        >
          ACCOUNT
        </Text>

        <View
          style={[
            styles.card,
            { backgroundColor: cardColor },
          ]}
        >
          <View style={styles.infoRow}>
            <Ionicons
              name="call-outline"
              size={23}
              color={accent}
            />

            <View style={styles.infoContent}>
              <Text
                style={[
                  styles.primaryText,
                  { color: textColor },
                ]}
              >
                +970 000 000 000
              </Text>

              <Text
                style={[
                  styles.secondaryText,
                  { color: mutedColor },
                ]}
              >
                Demo phone number
              </Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <Ionicons
              name="at-outline"
              size={23}
              color={accent}
            />

            <View style={styles.infoContent}>
              <Text
                style={[
                  styles.primaryText,
                  { color: textColor },
                ]}
              >
                @aziz_dev_demo
              </Text>

              <Text
                style={[
                  styles.secondaryText,
                  { color: mutedColor },
                ]}
              >
                Username
              </Text>
            </View>
          </View>
        </View>

        <Text
          style={[
            styles.sectionTitle,
            { color: mutedColor },
          ]}
        >
          PREFERENCES
        </Text>

        <Pressable
          style={[
            styles.preferenceRow,
            { backgroundColor: cardColor },
          ]}
          onPress={() =>
            router.push('/chat-appearance')
          }
          accessibilityRole="button"
          accessibilityLabel="Chat Appearance"
        >
          <Ionicons
            name="color-palette-outline"
            size={26}
            color={accent}
          />

          <View style={styles.infoContent}>
            <Text
              style={[
                styles.primaryText,
                { color: textColor },
              ]}
            >
              Chat Appearance
            </Text>

            <Text
              style={[
                styles.secondaryText,
                { color: mutedColor },
              ]}
            >
              Theme, colors and text size
            </Text>
          </View>

          <Ionicons
            name="chevron-forward"
            size={21}
            color={mutedColor}
          />
        </Pressable>

        <View
          style={[
            styles.preferenceRow,
            { backgroundColor: cardColor },
          ]}
        >
          <Ionicons
            name="notifications-outline"
            size={26}
            color={accent}
          />

          <View style={styles.infoContent}>
            <Text
              style={[
                styles.primaryText,
                { color: textColor },
              ]}
            >
              Notifications
            </Text>

            <Text
              style={[
                styles.secondaryText,
                { color: mutedColor },
              ]}
            >
              Managed per chat, group or channel
            </Text>
          </View>
        </View>

        <Text
          style={[
            styles.sectionTitle,
            { color: mutedColor },
          ]}
        >
          YOUR ACTIVITY
        </Text>

        <View
          style={[
            styles.statsCard,
            { backgroundColor: cardColor },
          ]}
        >
          <View style={styles.statItem}>
            <Text
              style={[
                styles.statNumber,
                { color: accent },
              ]}
            >
              {chats.length}
            </Text>
            <Text
              style={[
                styles.statLabel,
                { color: mutedColor },
              ]}
            >
              Chats
            </Text>
          </View>

          <View style={styles.statItem}>
            <Text
              style={[
                styles.statNumber,
                { color: accent },
              ]}
            >
              {groups.length}
            </Text>
            <Text
              style={[
                styles.statLabel,
                { color: mutedColor },
              ]}
            >
              Groups
            </Text>
          </View>

          <View style={styles.statItem}>
            <Text
              style={[
                styles.statNumber,
                { color: accent },
              ]}
            >
              {channels.length}
            </Text>
            <Text
              style={[
                styles.statLabel,
                { color: mutedColor },
              ]}
            >
              Channels
            </Text>
          </View>
        </View>

        {/* Log Out: remove only the saved login session */}
        <Text
          style={[
            styles.sectionTitle,
            { color: mutedColor },
          ]}
        >
          SESSION
        </Text>

        <Pressable
          style={[
            styles.preferenceRow,
            { backgroundColor: cardColor },
          ]}
          onPress={confirmLogout}
          accessibilityRole="button"
          accessibilityLabel="Log Out"
        >
          <Ionicons
            name="log-out-outline"
            size={26}
            color="#D9534F"
          />

          <View style={styles.infoContent}>
            <Text
              style={[
                styles.primaryText,
                { color: '#D9534F' },
              ]}
            >
              Log Out
            </Text>

            <Text
              style={[
                styles.secondaryText,
                { color: mutedColor },
              ]}
            >
              Return to Welcome without deleting your chats
            </Text>
          </View>

          <Ionicons
            name="chevron-forward"
            size={21}
            color={mutedColor}
          />
        </Pressable>

        <View style={styles.footer}>
          <Ionicons
            name="information-circle-outline"
            size={20}
            color={mutedColor}
          />

          <Text
            style={[
              styles.footerText,
              { color: mutedColor },
            ]}
          >
            Telegram UI Demo — React Native / Expo.
            This app does not connect to Telegram servers.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    height: 62,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    gap: 22,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
  },
  content: {
    paddingBottom: 35,
  },
  profileCard: {
    alignItems: 'center',
    paddingVertical: 33,
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 48,
    fontWeight: '700',
  },
  userName: {
    marginTop: 17,
    fontSize: 24,
    fontWeight: '700',
  },
  demoLabel: {
    marginTop: 7,
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    marginHorizontal: 20,
    marginTop: 23,
    marginBottom: 9,
  },
  card: {
    paddingHorizontal: 20,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 76,
    gap: 17,
  },
  infoContent: {
    flex: 1,
    gap: 5,
  },
  primaryText: {
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryText: {
    fontSize: 13,
  },
  divider: {
    height: 1,
    backgroundColor: '#8C9AA522',
    marginLeft: 40,
  },
  preferenceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 79,
    paddingHorizontal: 20,
    gap: 17,
    marginBottom: 2,
  },
  statsCard: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 22,
  },
  statItem: {
    alignItems: 'center',
    gap: 7,
  },
  statNumber: {
    fontSize: 25,
    fontWeight: '700',
  },
  statLabel: {
    fontSize: 13,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginHorizontal: 25,
    marginTop: 30,
  },
  footerText: {
    flex: 1,
    textAlign: 'center',
    fontSize: 12,
    lineHeight: 19,
  },
});
