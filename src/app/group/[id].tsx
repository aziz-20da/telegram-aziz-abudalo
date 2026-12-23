
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';

import {
    ActivityIndicator,
    FlatList,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useChatData } from '../../state/ChatContext';

import {
    useGroupData,
} from '../../state/GroupContext';

import type {
    GroupMessage,
} from '../../state/GroupContext';

function getDayLabel(day: string) {
  const today = new Date();

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  function key(date: Date) {
    return [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, '0'),
      String(date.getDate()).padStart(2, '0'),
    ].join('-');
  }

  if (day === key(today)) return 'Today';
  if (day === key(yesterday)) return 'Yesterday';

  const parsed = new Date(`${day}T12:00:00`);

  return Number.isNaN(parsed.getTime())
    ? day
    : parsed.toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
}

export default function GroupChatScreen() {
  const { id } = useLocalSearchParams<{
    id: string;
  }>();

  const { chats } = useChatData();

  const {
    groups,
    groupMessages,
    groupReady,
    sendGroupMessage,
    markGroupRead,
  } = useGroupData();

  const [text, setText] = useState('');

  const listRef = useRef<FlatList<GroupMessage>>(null);

  const group = groups.find(item => item.id === id);

  const messages = groupMessages.filter(
    message => message.groupId === id
  );

  useEffect(() => {
    if (groupReady && group && group.unread > 0) {
      markGroupRead(group.id);
    }
  }, [
    groupReady,
    group?.id,
    group?.unread,
    markGroupRead,
  ]);

  function handleSend() {
    if (!group || !text.trim()) return;

    sendGroupMessage(group.id, text);
    setText('');
  }

  function getSender(senderId: string) {
    if (senderId === 'me') {
      return {
        name: 'You',
        color: '#229ED9',
      };
    }

    const contact = chats.find(
      item => item.id === senderId
    );

    return {
      name: contact?.name ?? 'Member',
      color: contact?.avatarColor ?? '#78909C',
    };
  }

  if (!groupReady) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator
          size="large"
          color="#229ED9"
        />
      </View>
    );
  }

  if (!group) {
    return (
      <SafeAreaView style={styles.container}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backText}>Back</Text>
        </Pressable>

        <Text>Group not found.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={styles.container}
      edges={['top', 'bottom']}
    >
      <KeyboardAvoidingView
        style={styles.container}
        behavior={
          Platform.OS === 'ios'
            ? 'padding'
            : undefined
        }
      >
        {/* Group header */}
        <View style={styles.header}>
          <Pressable
            onPress={() => router.back()}
            accessibilityLabel="Back to chats"
          >
            <Ionicons
              name="arrow-back"
              size={25}
              color="#FFFFFF"
            />
          </Pressable>

          <Pressable
            style={styles.groupHeader}
            onPress={() =>
              router.push({
                pathname: '/group-info/[id]',
                params: { id: group.id },
              })
            }
          >
            <View
              style={[
                styles.groupAvatar,
                {
                  backgroundColor:
                    group.avatarColor,
                },
              ]}
            >
              <Text style={styles.groupEmoji}>
                {group.avatarEmoji}
              </Text>
            </View>

            <View style={styles.headerDetails}>
              <Text
                style={styles.groupName}
                numberOfLines={1}
              >
                {group.name}
              </Text>

              <Text style={styles.memberCount}>
                {group.memberIds.length + 1} members
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={20}
              color="#E1F4FC"
            />
          </Pressable>
        </View>

        {/* Group messages */}
        <FlatList
          ref={listRef}
          style={styles.messageList}
          contentContainerStyle={styles.listContent}
          data={messages}
          keyExtractor={item => item.id}
          keyboardShouldPersistTaps="handled"
          onContentSizeChange={() =>
            listRef.current?.scrollToEnd({
              animated: false,
            })
          }
          renderItem={({ item, index }) => {
            const sender = getSender(item.senderId);
            const outgoing =
              item.senderId === 'me';

            const showDay =
              index === 0 ||
              messages[index - 1].day !== item.day;

            return (
              <View>
                {showDay && (
                  <View style={styles.dayContainer}>
                    <Text style={styles.dayText}>
                      {getDayLabel(item.day)}
                    </Text>
                  </View>
                )}

                <View
                  style={[
                    styles.messageRow,
                    outgoing &&
                      styles.outgoingRow,
                  ]}
                >
                  {!outgoing && (
                    <View
                      style={[
                        styles.senderAvatar,
                        {
                          backgroundColor:
                            sender.color,
                        },
                      ]}
                    >
                      <Text
                        style={styles.senderInitial}
                      >
                        {sender.name.charAt(0)}
                      </Text>
                    </View>
                  )}

                  <View
                    style={[
                      styles.bubble,
                      outgoing
                        ? styles.outgoingBubble
                        : styles.incomingBubble,
                    ]}
                  >
                    {!outgoing && (
                      <Text
                        style={[
                          styles.senderName,
                          { color: sender.color },
                        ]}
                      >
                        {sender.name}
                      </Text>
                    )}

                    <Text style={styles.messageText}>
                      {item.text}
                    </Text>

                    <View style={styles.messageFooter}>
                      <Text style={styles.time}>
                        {item.time}
                      </Text>

                      {outgoing && (
                        <Ionicons
                          name="checkmark"
                          size={15}
                          color="#539773"
                        />
                      )}
                    </View>
                  </View>
                </View>
              </View>
            );
          }}
          ListEmptyComponent={
            <Text style={styles.emptyText}>
              No messages yet. Say hello!
            </Text>
          }
        />

        {/* Send message */}
        <View style={styles.composer}>
          <TextInput
            style={styles.input}
            placeholder="Message"
            placeholderTextColor="#9BA6AF"
            value={text}
            onChangeText={setText}
            multiline
            maxLength={2000}
          />

          <Pressable
            style={[
              styles.sendButton,
              !text.trim() && styles.disabled,
            ]}
            onPress={handleSend}
            disabled={!text.trim()}
            accessibilityRole="button"
            accessibilityLabel="Send group message"
          >
            <Ionicons
              name="send"
              size={22}
              color="#FFFFFF"
            />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E6EDF3',
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  header: {
    height: 66,
    backgroundColor: '#229ED9',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    gap: 13,
  },
  groupHeader: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  groupAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  groupEmoji: {
    fontSize: 23,
  },
  headerDetails: {
    flex: 1,
  },
  groupName: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
  memberCount: {
    color: '#DDF2FB',
    fontSize: 12,
    marginTop: 4,
  },
  messageList: {
    flex: 1,
  },
  listContent: {
    paddingVertical: 15,
    paddingHorizontal: 12,
    gap: 11,
  },
  dayContainer: {
    alignSelf: 'center',
    paddingHorizontal: 15,
    paddingVertical: 6,
    backgroundColor: '#B4C6D4',
    borderRadius: 15,
    marginBottom: 12,
  },
  dayText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 7,
  },
  outgoingRow: {
    justifyContent: 'flex-end',
  },
  senderAvatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  senderInitial: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  bubble: {
    maxWidth: '81%',
    minWidth: 100,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 13,
    elevation: 1,
  },
  incomingBubble: {
    backgroundColor: '#FFFFFF',
    borderBottomLeftRadius: 3,
  },
  outgoingBubble: {
    backgroundColor: '#D7F7C8',
    borderBottomRightRadius: 3,
  },
  senderName: {
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 5,
  },
  messageText: {
    color: '#242424',
    fontSize: 15,
    lineHeight: 21,
  },
  messageFooter: {
    flexDirection: 'row',
    alignSelf: 'flex-end',
    alignItems: 'center',
    gap: 4,
    marginTop: 5,
  },
  time: {
    color: '#829097',
    fontSize: 11,
  },
  composer: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: 10,
    gap: 9,
  },
  input: {
    flex: 1,
    minHeight: 42,
    maxHeight: 110,
    borderRadius: 22,
    backgroundColor: '#F3F5F7',
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 15,
    color: '#242424',
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#229ED9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: {
    opacity: 0.5,
  },
  emptyText: {
    textAlign: 'center',
    color: '#78909C',
    marginTop: 60,
  },
  backText: {
    color: '#229ED9',
    margin: 20,
    fontSize: 17,
  },
});
