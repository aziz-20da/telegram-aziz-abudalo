
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';

import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useChatData } from '../../state/ChatContext';

const contactStatuses: Record<string, string> = {
  c1: 'online',
  c2: 'last seen recently',
  c3: 'last seen today',
  c4: 'online',
};

export default function ContactProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const { chats, toggleChatMute } = useChatData();

  const chat = chats.find(item => item.id === id);

  if (!chat) {
    return (
      <SafeAreaView style={styles.container}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backText}>Back</Text>
        </Pressable>
        <Text style={styles.notFound}>
          Contact not found.
        </Text>
      </SafeAreaView>
    );
  }

  const status =
    contactStatuses[chat.id] ?? 'last seen recently';

  const notificationsEnabled = !chat.muted;

  function openChat() {
    if (!chat) return;

    router.push({
      pathname: '/chat/[id]',
      params: { id: chat.id },
    });
  }

  function openSharedMedia() {
    if (!chat) return;

    router.push({
      pathname: '/shared-media/[id]',
      params: { id: chat.id },
    });
  }

  return (
    <SafeAreaView
      style={styles.container}
      edges={['top', 'bottom']}
    >
      <StatusBar
        barStyle="light-content"
      />

      <View style={styles.header}>
        <Pressable
          onPress={() => router.back()}
          accessibilityLabel="Back"
        >
          <Ionicons
            name="arrow-back"
            size={26}
            color="#FFFFFF"
          />
        </Pressable>

        <Text style={styles.headerTitle}>
          Contact Info
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Profile image and details */}
        <View style={styles.profileSection}>
          <View
            style={[
              styles.largeAvatar,
              { backgroundColor: chat.avatarColor },
            ]}
          >
            <Text style={styles.largeAvatarText}>
              {chat.name.charAt(0)}
            </Text>
          </View>

          <Text style={styles.name}>
            {chat.name}
          </Text>

          <Text
            style={[
              styles.status,
              status === 'online' && styles.onlineStatus,
            ]}
          >
            {status}
          </Text>
        </View>

        {/* Actions */}
        <View style={styles.actionsCard}>
          <Pressable
            style={styles.actionButton}
            onPress={openChat}
            accessibilityRole="button"
          >
            <View style={styles.actionCircle}>
              <Ionicons
                name="chatbubble-ellipses"
                size={25}
                color="#229ED9"
              />
            </View>

            <Text style={styles.actionText}>
              Message
            </Text>
          </Pressable>

          <Pressable
            style={styles.actionButton}
            onPress={openSharedMedia}
            accessibilityRole="button"
          >
            <View style={styles.actionCircle}>
              <Ionicons
                name="images-outline"
                size={25}
                color="#229ED9"
              />
            </View>

            <Text style={styles.actionText}>
              Shared Media
            </Text>
          </Pressable>
        </View>

        {/* Information */}
        <Text style={styles.sectionLabel}>
          INFO
        </Text>

        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Ionicons
              name="at-outline"
              size={24}
              color="#229ED9"
            />

            <View style={styles.infoTextContainer}>
              <Text style={styles.infoValue}>
                {chat.username}
              </Text>

              <Text style={styles.infoHint}>
                Username
              </Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <Ionicons
              name="information-circle-outline"
              size={24}
              color="#229ED9"
            />

            <View style={styles.infoTextContainer}>
              <Text style={styles.infoValue}>
                Telegram demo contact
              </Text>

              <Text style={styles.infoHint}>
                About
              </Text>
            </View>
          </View>
        </View>

        {/* Notifications */}
        <Text style={styles.sectionLabel}>
          NOTIFICATIONS
        </Text>

        <View style={styles.notificationsCard}>
          <Ionicons
            name={
              notificationsEnabled
                ? 'notifications-outline'
                : 'notifications-off-outline'
            }
            size={25}
            color="#229ED9"
          />

          <View style={styles.notificationText}>
            <Text style={styles.notificationTitle}>
              Notifications
            </Text>

            <Text style={styles.notificationSubtitle}>
              {notificationsEnabled
                ? 'Enabled'
                : 'Muted'}
            </Text>
          </View>

          <Switch
            value={notificationsEnabled}
            onValueChange={() =>
              toggleChatMute(chat.id)
            }
            trackColor={{
              false: '#CFD8DC',
              true: '#9BD5EF',
            }}
            thumbColor={
              notificationsEnabled
                ? '#229ED9'
                : '#F5F5F5'
            }
            accessibilityLabel="Toggle notifications"
          />
        </View>

        <Text style={styles.footerNote}>
          Demo contact information.
          No Telegram account is connected.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F4F6',
  },

  header: {
    backgroundColor: '#229ED9',
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    gap: 24,
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '700',
  },

  scrollContent: {
    paddingBottom: 35,
  },

  profileSection: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    paddingTop: 35,
    paddingBottom: 30,
  },

  largeAvatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },

  largeAvatarText: {
    color: '#FFFFFF',
    fontSize: 54,
    fontWeight: '700',
  },

  name: {
    fontSize: 25,
    fontWeight: '700',
    color: '#202020',
  },

  status: {
    fontSize: 15,
    color: '#84919B',
    marginTop: 8,
  },

  onlineStatus: {
    color: '#229ED9',
  },

  actionsCard: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    backgroundColor: '#FFFFFF',
    paddingVertical: 20,
    marginTop: 9,
  },

  actionButton: {
    alignItems: 'center',
    gap: 9,
    minWidth: 110,
  },

  actionCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EAF6FC',
  },

  actionText: {
    fontSize: 14,
    color: '#229ED9',
    fontWeight: '600',
  },

  sectionLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#7B8C98',
    marginTop: 26,
    marginBottom: 10,
    marginHorizontal: 19,
  },

  infoCard: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
    minHeight: 72,
  },

  infoTextContainer: {
    flex: 1,
    gap: 5,
  },

  infoValue: {
    fontSize: 16,
    color: '#202020',
    fontWeight: '500',
  },

  infoHint: {
    color: '#98A5AE',
    fontSize: 13,
  },

  divider: {
    height: 1,
    backgroundColor: '#EDF0F2',
    marginLeft: 42,
  },

  notificationsCard: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 18,
    gap: 18,
  },

  notificationText: {
    flex: 1,
    gap: 5,
  },

  notificationTitle: {
    color: '#222222',
    fontWeight: '600',
    fontSize: 16,
  },

  notificationSubtitle: {
    color: '#95A0A8',
    fontSize: 13,
  },

  footerNote: {
    textAlign: 'center',
    color: '#A4AFB7',
    fontSize: 12,
    lineHeight: 20,
    marginHorizontal: 30,
    marginTop: 30,
  },

  backText: {
    color: '#229ED9',
    fontSize: 17,
    margin: 20,
  },

  notFound: {
    fontSize: 18,
    textAlign: 'center',
    color: '#667788',
  },
});
