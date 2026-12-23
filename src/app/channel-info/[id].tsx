
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';

import {
    ActivityIndicator,
    Pressable,
    ScrollView,
    StatusBar,
    StyleSheet,
    Switch,
    Text,
    View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useChannelData } from '../../state/ChannelContext';

export default function ChannelInfoScreen() {
  const { id } = useLocalSearchParams<{
    id: string;
  }>();

  const {
    channels,
    posts,
    channelReady,
    toggleChannelMute,
  } = useChannelData();

  const channel = channels.find(
    item => item.id === id
  );

  if (!channelReady) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator
          size="large"
          color="#229ED9"
        />
      </View>
    );
  }

  if (!channel) {
    return (
      <SafeAreaView style={styles.container}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backText}>Back</Text>
        </Pressable>
        <Text>Channel not found.</Text>
      </SafeAreaView>
    );
  }

  const postCount = posts.filter(
    post => post.channelId === channel.id
  ).length;

  return (
    <SafeAreaView
      style={styles.container}
      edges={['top', 'bottom']}
    >
      <StatusBar barStyle="light-content" />

      {/* Header */}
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
          Channel Info
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Channel identity */}
        <View style={styles.hero}>
          <View
            style={[
              styles.bigAvatar,
              {
                backgroundColor:
                  channel.avatarColor,
              },
            ]}
          >
            <Text style={styles.bigEmoji}>
              {channel.avatarEmoji}
            </Text>
          </View>

          <Text style={styles.channelName}>
            {channel.name}
          </Text>

          <Text style={styles.subscriberCount}>
            {channel.subscribers.toLocaleString()}
            {' subscribers'}
          </Text>
        </View>

        {/* Description */}
        <Text style={styles.sectionTitle}>
          DESCRIPTION
        </Text>

        <View style={styles.card}>
          <Text style={styles.description}>
            {channel.description ||
              'No description added.'}
          </Text>
        </View>

        {/* Public link */}
        <Text style={styles.sectionTitle}>
          PUBLIC LINK
        </Text>

        <View style={styles.rowCard}>
          <Ionicons
            name="link-outline"
            size={24}
            color="#229ED9"
          />

          <View style={styles.rowInfo}>
            <Text style={styles.link}>
              {channel.publicLink}
            </Text>

            <Text style={styles.hint}>
              Demo link — not an active channel
            </Text>
          </View>
        </View>

        {/* Notifications */}
        <Text style={styles.sectionTitle}>
          NOTIFICATIONS
        </Text>

        <View style={styles.rowCard}>
          <Ionicons
            name={
              channel.muted
                ? 'notifications-off-outline'
                : 'notifications-outline'
            }
            size={25}
            color="#229ED9"
          />

          <View style={styles.rowInfo}>
            <Text style={styles.rowTitle}>
              Notifications
            </Text>

            <Text style={styles.hint}>
              {channel.muted
                ? 'Muted'
                : 'Enabled'}
            </Text>
          </View>

          <Switch
            value={!channel.muted}
            onValueChange={() =>
              toggleChannelMute(channel.id)
            }
            trackColor={{
              false: '#CFD8DC',
              true: '#A2D8EF',
            }}
            thumbColor={
              channel.muted
                ? '#F5F5F5'
                : '#229ED9'
            }
          />
        </View>

        {/* Statistics */}
        <Text style={styles.sectionTitle}>
          CHANNEL DETAILS
        </Text>

        <View style={styles.rowCard}>
          <Ionicons
            name="newspaper-outline"
            size={24}
            color="#229ED9"
          />

          <View style={styles.rowInfo}>
            <Text style={styles.rowTitle}>
              {postCount} posts
            </Text>

            <Text style={styles.hint}>
              Published announcements
            </Text>
          </View>
        </View>

        {/* Return to feed */}
        <Pressable
          style={styles.openButton}
          onPress={() => router.back()}
          accessibilityRole="button"
        >
          <Ionicons
            name="megaphone-outline"
            size={22}
            color="#FFFFFF"
          />

          <Text style={styles.openText}>
            Back to Channel Feed
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F4F6',
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    backgroundColor: '#229ED9',
    height: 62,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    gap: 20,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '700',
  },
  content: {
    paddingBottom: 35,
  },
  hero: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    paddingVertical: 34,
  },
  bigAvatar: {
    width: 118,
    height: 118,
    borderRadius: 59,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 17,
  },
  bigEmoji: {
    fontSize: 53,
  },
  channelName: {
    fontSize: 24,
    color: '#202020',
    fontWeight: '700',
    textAlign: 'center',
  },
  subscriberCount: {
    color: '#8796A0',
    fontSize: 15,
    marginTop: 8,
  },
  sectionTitle: {
    color: '#758896',
    fontSize: 13,
    fontWeight: '700',
    marginHorizontal: 19,
    marginTop: 24,
    marginBottom: 10,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 19,
  },
  description: {
    color: '#303A40',
    fontSize: 15,
    lineHeight: 23,
  },
  rowCard: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 17,
  },
  rowInfo: {
    flex: 1,
    gap: 5,
  },
  rowTitle: {
    color: '#242424',
    fontSize: 16,
    fontWeight: '600',
  },
  link: {
    color: '#229ED9',
    fontSize: 15,
    fontWeight: '600',
  },
  hint: {
    color: '#95A4AE',
    fontSize: 12,
  },
  openButton: {
    marginHorizontal: 20,
    marginTop: 30,
    height: 51,
    borderRadius: 12,
    backgroundColor: '#229ED9',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 12,
  },
  openText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
  backText: {
    color: '#229ED9',
    fontSize: 17,
    margin: 20,
  },
});
