
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import {
  FlatList,
  Pressable,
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

type ConversationItem = {
  id: string;
  kind: 'private' | 'group' | 'channel';
  name: string;
  preview: string;
  time: string;
  color: string;
  avatar: string;
  unread: number;
  muted: boolean;
  pinned: boolean;
};

function ConversationRow({
  item,
  accent,
  dark,
}: {
  item: ConversationItem;
  accent: string;
  dark: boolean;
}) {
  const mainText = dark ? '#FFFFFF' : '#202020';
  const secondaryText = dark ? '#A3B1BB' : '#8B939B';
  const rowBackground = dark ? '#172530' : '#FFFFFF';

  function openConversation() {
    if (item.kind === 'group') {
      router.push({
        pathname: '/group/[id]',
        params: { id: item.id },
      });
    } else if (item.kind === 'channel') {
      router.push({
        pathname: '/channel/[id]',
        params: { id: item.id },
      });
    } else {
      router.push({
        pathname: '/chat/[id]',
        params: { id: item.id },
      });
    }
  }

  return (
    <Pressable
      style={[
        styles.chatRow,
        { backgroundColor: rowBackground },
      ]}
      onPress={openConversation}
      accessibilityRole="button"
      accessibilityLabel={`Open ${item.name}`}
    >
      <View
        style={[
          styles.avatar,
          { backgroundColor: item.color },
        ]}
      >
        <Text style={styles.avatarText}>
          {item.avatar}
        </Text>
      </View>

      <View style={styles.chatDetails}>
        <View style={styles.topRow}>
          <Text
            style={[
              styles.chatName,
              { color: mainText },
            ]}
            numberOfLines={1}
          >
            {item.name}
          </Text>

          <Text
            style={[
              styles.time,
              { color: secondaryText },
            ]}
          >
            {item.time}
          </Text>
        </View>

        <View style={styles.previewRow}>
          <Text
            style={[
              styles.preview,
              { color: secondaryText },
            ]}
            numberOfLines={1}
          >
            {item.preview}
          </Text>

          {item.muted && (
            <Ionicons
              name="notifications-off-outline"
              size={16}
              color={secondaryText}
            />
          )}

          {item.pinned && (
            <Ionicons
              name="pin-outline"
              size={16}
              color={secondaryText}
            />
          )}

          {item.unread > 0 && (
            <View
              style={[
                styles.unreadBadge,
                { backgroundColor: accent },
              ]}
            >
              <Text style={styles.unreadText}>
                {item.unread}
              </Text>
            </View>
          )}
        </View>
      </View>
    </Pressable>
  );
}

export default function ChatsScreen() {
  const { chats } = useChatData();

  const { groups, groupReady } = useGroupData();
  const { channels, channelReady } = useChannelData();

  const { appearance } = useAppearance();

  const accent = appearance.accent;
  const dark = appearance.theme === 'dark';

  const background = dark ? '#172530' : '#FFFFFF';
  const secondary = dark ? '#A3B1BB' : '#607D8B';

  const privateRows: ConversationItem[] =
    chats.map(chat => ({
      id: chat.id,
      kind: 'private',
      name: chat.name,
      preview: chat.preview,
      time: chat.time,
      color: chat.avatarColor,
      avatar: chat.name.charAt(0),
      unread: chat.unread,
      muted: chat.muted,
      pinned: chat.pinned,
    }));

  const groupRows: ConversationItem[] =
    groupReady
      ? groups.map(group => ({
          id: group.id,
          kind: 'group' as const,
          name: group.name,
          preview: group.preview,
          time: group.time,
          color: group.avatarColor,
          avatar: group.avatarEmoji,
          unread: group.unread,
          muted: group.muted,
          pinned: false,
        }))
      : [];

  const channelRows: ConversationItem[] =
    channelReady
      ? channels.map(channel => ({
          id: channel.id,
          kind: 'channel' as const,
          name: channel.name,
          preview: channel.preview,
          time: channel.time,
          color: channel.avatarColor,
          avatar: channel.avatarEmoji,
          unread: channel.unread,
          muted: channel.muted,
          pinned: false,
        }))
      : [];

  const listData: ConversationItem[] = [
    ...privateRows.filter(item => item.pinned),
    ...channelRows,
    ...groupRows,
    ...privateRows.filter(item => !item.pinned),
  ];

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: accent },
      ]}
      edges={['top']}
    >
      <StatusBar barStyle="light-content" />

      {/* Telegram header */}
      <View
        style={[
          styles.header,
          { backgroundColor: accent },
        ]}
      >
        <Pressable
          onPress={() => router.push('/settings')}
          accessibilityRole="button"
          accessibilityLabel="Open Settings"
        >
          <Ionicons
            name="menu"
            size={27}
            color="#FFFFFF"
          />
        </Pressable>

        <Text style={styles.headerTitle}>
          Telegram
        </Text>

        <Pressable
          onPress={() => router.push('/search')}
          accessibilityRole="button"
          accessibilityLabel="Search"
        >
          <Ionicons
            name="search"
            size={25}
            color="#FFFFFF"
          />
        </Pressable>
      </View>

      {/* All conversations */}
      <FlatList
        data={listData}
        keyExtractor={item =>
          `${item.kind}-${item.id}`
        }
        renderItem={({ item }) => (
          <ConversationRow
            item={item}
            accent={accent}
            dark={dark}
          />
        )}
        style={{
          backgroundColor: background,
        }}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons
              name="chatbubbles-outline"
              size={55}
              color={secondary}
            />

            <Text
              style={[
                styles.emptyTitle,
                { color: secondary },
              ]}
            >
              No conversations yet
            </Text>
          </View>
        }
      />

      {/* Bottom actions */}
      <View
        style={[
          styles.bottomActions,
          {
            backgroundColor: background,
            borderTopColor: dark
              ? '#30404C'
              : '#EEEEEE',
          },
        ]}
      >
        <Pressable
          style={styles.secondaryAction}
          onPress={() => router.push('/contacts')}
          accessibilityRole="button"
          accessibilityLabel="Contacts"
        >
          <Ionicons
            name="people-outline"
            size={25}
            color={accent}
          />

          <Text
            style={[
              styles.actionLabel,
              { color: secondary },
            ]}
          >
            Contacts
          </Text>
        </Pressable>

        <Pressable
          style={styles.secondaryAction}
          onPress={() => router.push('/settings')}
          accessibilityRole="button"
          accessibilityLabel="Settings"
        >
          <Ionicons
            name="settings-outline"
            size={25}
            color={accent}
          />

          <Text
            style={[
              styles.actionLabel,
              { color: secondary },
            ]}
          >
            Settings
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.composeButton,
            { backgroundColor: accent },
          ]}
          onPress={() => router.push('/new-message')}
          accessibilityRole="button"
          accessibilityLabel="New Message"
        >
          <Ionicons
            name="create"
            size={25}
            color="#FFFFFF"
          />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    gap: 22,
  },
  headerTitle: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
  },
  list: {
    flexGrow: 1,
  },
  chatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 13,
    minHeight: 80,
  },
  avatar: {
    width: 55,
    height: 55,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },
  avatarText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  chatDetails: {
    flex: 1,
    gap: 7,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  chatName: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
  },
  time: {
    fontSize: 12,
  },
  previewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  preview: {
    flex: 1,
    fontSize: 14,
  },
  unreadBadge: {
    minWidth: 21,
    height: 21,
    borderRadius: 11,
    paddingHorizontal: 5,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 2,
  },
  unreadText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  bottomActions: {
    borderTopWidth: 1,
    paddingHorizontal: 20,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 25,
  },
  secondaryAction: {
    alignItems: 'center',
    gap: 4,
  },
  actionLabel: {
    fontSize: 11,
  },
  composeButton: {
    marginLeft: 'auto',
    width: 55,
    height: 55,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 15,
  },
});
