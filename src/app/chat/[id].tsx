
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';

import { useEffect, useState } from 'react';

import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppearance } from '../../state/AppearanceContext';
import { useChatData } from '../../state/ChatContext';

export default function PrivateChatScreen() {
  // Get selected chat ID
  const { id } = useLocalSearchParams<{
    id: string;
  }>();

  // Shared chat data and functions
  const {
    chats,
    messages,
    isLoaded,
    sendMessage: addMessage,
    markChatRead,
  } = useChatData();

  // Shared appearance settings
  const { appearance } = useAppearance();

  const {
    theme,
    accent,
    fontSize,
  } = appearance;

  const dark = theme === 'dark';

  // Theme colors
  const colors = {
    background: dark ? '#101D29' : '#E6EDF3',
    header: accent,
    composer: dark ? '#172733' : '#FFFFFF',
    input: dark ? '#253847' : '#F4F6F8',
    incomingBubble: dark ? '#263847' : '#FFFFFF',
    outgoingBubble: accent,
    incomingText: dark ? '#FFFFFF' : '#242424',
    outgoingText: '#FFFFFF',
    inputText: dark ? '#FFFFFF' : '#222222',
    placeholder: dark ? '#9AABBA' : '#999999',
    incomingTime: dark ? '#A9B9C5' : '#7C8C91',
    outgoingTime: '#F0F4FF',
    emptyTitle: dark ? '#D5E2E9' : '#667788',
    emptySubtitle: dark ? '#98AAB8' : '#8899AA',
  };

  // Find selected conversation
  const chat = chats.find(item => item.id === id);

  // Messages belonging to this conversation
  const chatMessages = messages.filter(
    item => item.chatId === id
  );

  // Text currently being typed
  const [text, setText] = useState('');

  // Mark messages as read only after saved data loads
  useEffect(() => {
    if (
      isLoaded &&
      chat &&
      chat.unread > 0
    ) {
      markChatRead(chat.id);
    }
  }, [
    isLoaded,
    chat?.id,
    chat?.unread,
    markChatRead,
  ]);

  // Send a new message
  function sendMessage() {
    const content = text.trim();

    if (!content || !chat || !isLoaded) {
      return;
    }

    addMessage(chat.id, content);
    setText('');
  }

  // Handle invalid conversation ID
  if (!chat) {
    return (
      <SafeAreaView
        style={[
          styles.container,
          { backgroundColor: colors.background },
        ]}
      >
        <Pressable onPress={() => router.back()}>
          <Text
            style={[
              styles.backText,
              { color: accent },
            ]}
          >
            Back
          </Text>
        </Pressable>

        <Text
          style={{
            color: colors.incomingText,
            textAlign: 'center',
            marginTop: 40,
          }}
        >
          Conversation not found.
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: colors.background },
      ]}
      edges={['top', 'bottom']}
    >
      <StatusBar barStyle="light-content" />

      <KeyboardAvoidingView
        style={styles.container}
        behavior={
          Platform.OS === 'ios'
            ? 'padding'
            : undefined
        }
      >
        {/* Chat Header */}
        <View
          style={[
            styles.header,
            { backgroundColor: colors.header },
          ]}
        >
          {/* Back button */}
          <Pressable
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Back to chats"
          >
            <Ionicons
              name="arrow-back"
              size={25}
              color="#FFFFFF"
            />
          </Pressable>

          {/* Open Contact Profile */}
          <Pressable
            style={styles.profileButton}
            onPress={() =>
              router.push({
                pathname: '/profile/[id]',
                params: {
                  id: chat.id,
                },
              })
            }
            accessibilityRole="button"
            accessibilityLabel={
              `View profile of ${chat.name}`
            }
          >
            <View
              style={[
                styles.avatar,
                {
                  backgroundColor:
                    chat.avatarColor,
                },
              ]}
            >
              <Text style={styles.avatarText}>
                {chat.name.charAt(0)}
              </Text>
            </View>

            <View style={styles.headerInfo}>
              <Text
                style={styles.headerName}
                numberOfLines={1}
              >
                {chat.name}
              </Text>

              <Text style={styles.status}>
                last seen recently
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={19}
              color="#DDF3FC"
            />
          </Pressable>
        </View>

        {/* Messages List */}
        <FlatList
          style={[
            styles.messagesList,
            {
              backgroundColor:
                colors.background,
            },
          ]}
          contentContainerStyle={
            styles.messagesContent
          }
          data={chatMessages}
          keyExtractor={item => item.id}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            const outgoing = item.outgoing;

            return (
              <View
                style={[
                  styles.bubble,
                  outgoing
                    ? styles.outgoingBubble
                    : styles.incomingBubble,
                  {
                    backgroundColor: outgoing
                      ? colors.outgoingBubble
                      : colors.incomingBubble,
                  },
                ]}
              >
                {/* Message content */}
                <Text
                  style={[
                    styles.messageText,
                    {
                      color: outgoing
                        ? colors.outgoingText
                        : colors.incomingText,
                      fontSize,
                      lineHeight: fontSize + 7,
                    },
                  ]}
                >
                  {item.text}
                </Text>

                {/* Message time */}
                <View style={styles.messageFooter}>
                  <Text
                    style={[
                      styles.messageTime,
                      {
                        color: outgoing
                          ? colors.outgoingTime
                          : colors.incomingTime,
                      },
                    ]}
                  >
                    {item.time}
                  </Text>

                  {/* Sent message indicator */}
                  {outgoing && (
                    <Ionicons
                      name="checkmark-done"
                      size={16}
                      color="#FFFFFF"
                    />
                  )}
                </View>
              </View>
            );
          }}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons
                name="chatbubble-ellipses-outline"
                size={43}
                color={colors.emptySubtitle}
              />

              <Text
                style={[
                  styles.emptyText,
                  {
                    color: colors.emptyTitle,
                  },
                ]}
              >
                No messages yet.
              </Text>

              <Text
                style={[
                  styles.emptySubtext,
                  {
                    color:
                      colors.emptySubtitle,
                  },
                ]}
              >
                Start the conversation!
              </Text>
            </View>
          }
        />

        {/* Message Input */}
        <View
          style={[
            styles.composer,
            {
              backgroundColor:
                colors.composer,
            },
          ]}
        >
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor:
                  colors.input,
                color: colors.inputText,
                fontSize,
              },
            ]}
            placeholder="Message"
            placeholderTextColor={
              colors.placeholder
            }
            value={text}
            onChangeText={setText}
            multiline
            maxLength={2000}
            accessibilityLabel="Type message"
          />

          <Pressable
            style={[
              styles.sendButton,
              {
                backgroundColor: accent,
              },
              (!text.trim() || !isLoaded) &&
                styles.disabledSend,
            ]}
            onPress={sendMessage}
            disabled={!text.trim() || !isLoaded}
            accessibilityRole="button"
            accessibilityLabel="Send message"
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
  },

  header: {
    height: 65,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  profileButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  avatar: {
    width: 43,
    height: 43,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
  },

  headerInfo: {
    flex: 1,
  },

  headerName: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },

  status: {
    color: '#DCF2FB',
    fontSize: 12,
    marginTop: 3,
  },

  messagesList: {
    flex: 1,
  },

  messagesContent: {
    padding: 14,
    gap: 12,
    flexGrow: 1,
  },

  bubble: {
    maxWidth: '84%',
    padding: 11,
    borderRadius: 13,
    minWidth: 90,
    elevation: 1,
  },

  incomingBubble: {
    alignSelf: 'flex-start',
    borderTopLeftRadius: 3,
  },

  outgoingBubble: {
    alignSelf: 'flex-end',
    borderTopRightRadius: 3,
  },

  messageText: {
    fontSize: 16,
    lineHeight: 23,
  },

  messageFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 5,
    marginTop: 5,
  },

  messageTime: {
    fontSize: 11,
  },

  composer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: 10,
    gap: 10,
  },

  input: {
    flex: 1,
    maxHeight: 110,
    minHeight: 42,
    borderRadius: 22,
    paddingHorizontal: 15,
    paddingVertical: 10,
  },

  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },

  disabledSend: {
    opacity: 0.5,
  },

  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },

  emptyText: {
    fontSize: 17,
    fontWeight: '600',
    marginTop: 8,
  },

  emptySubtext: {
    fontSize: 14,
    marginTop: 3,
  },

  backText: {
    margin: 20,
    fontSize: 16,
  },
});
