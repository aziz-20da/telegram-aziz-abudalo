
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';

import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

// Get live chats and messages from shared state
import { useChatData } from '../state/ChatContext';

export default function SearchScreen() {
  // Shared data
  const { chats, messages } = useChatData();

  // Search text
  const [query, setQuery] = useState('');

  const keyword = query.trim().toLowerCase();

  // Search by name or username
  const matchingChats = keyword
    ? chats.filter(chat =>
        chat.name.toLowerCase().includes(keyword) ||
        chat.username.toLowerCase().includes(keyword)
      )
    : chats;

  // Search all messages, including newly sent ones
  const matchingMessages = keyword
    ? messages.filter(message =>
        message.text.toLowerCase().includes(keyword)
      )
    : [];

  // Open selected conversation
  function openChat(id: string) {
    router.push({
      pathname: '/chat/[id]',
      params: { id },
    });
  }

  function clearSearch() {
    setQuery('');
  }

  const noResults =
    matchingChats.length === 0 &&
    matchingMessages.length === 0;

  return (
    <SafeAreaView style={styles.container}>
      {/* Search header */}
      <View style={styles.searchBar}>
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Back to chats"
        >
          <Ionicons
            name="arrow-back"
            size={25}
            color="#333333"
          />
        </Pressable>

        <TextInput
          style={styles.input}
          value={query}
          onChangeText={setQuery}
          placeholder="Search chats and messages"
          placeholderTextColor="#999999"
          autoFocus
          returnKeyType="search"
          accessibilityLabel="Search chats and messages"
        />

        {query.length > 0 && (
          <Pressable
            onPress={clearSearch}
            accessibilityRole="button"
            accessibilityLabel="Clear search"
          >
            <Ionicons
              name="close-circle"
              size={22}
              color="#AAAAAA"
            />
          </Pressable>
        )}
      </View>

      {/* Search results */}
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Chats results */}
        {matchingChats.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>
              Chats
            </Text>

            {matchingChats.map(chat => (
              <Pressable
                key={chat.id}
                style={styles.resultRow}
                onPress={() => openChat(chat.id)}
                accessibilityRole="button"
                accessibilityLabel={`Open chat with ${chat.name}`}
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

                <View style={styles.resultContent}>
                  <Text style={styles.name}>
                    {chat.name}
                  </Text>

                  <Text style={styles.subtitle}>
                    {chat.username}
                  </Text>
                </View>

                <Ionicons
                  name="chevron-forward"
                  size={18}
                  color="#C0C8CF"
                />
              </Pressable>
            ))}
          </>
        )}

        {/* Message results */}
        {matchingMessages.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>
              Messages
            </Text>

            {matchingMessages.map(message => {
              const chat = chats.find(
                item => item.id === message.chatId
              );

              return (
                <Pressable
                  key={message.id}
                  style={styles.messageRow}
                  onPress={() =>
                    openChat(message.chatId)
                  }
                  accessibilityRole="button"
                  accessibilityLabel={`Open message from ${chat?.name ?? 'chat'}`}
                >
                  <View style={styles.messageHeader}>
                    <Ionicons
                      name="chatbubble-outline"
                      size={18}
                      color="#229ED9"
                    />

                    <Text style={styles.name}>
                      {chat?.name ?? 'Unknown chat'}
                    </Text>

                    <Text style={styles.messageTime}>
                      {message.time}
                    </Text>
                  </View>

                  <Text
                    style={styles.messageText}
                    numberOfLines={2}
                  >
                    {message.text}
                  </Text>
                </Pressable>
              );
            })}
          </>
        )}

        {/* Empty results */}
        {noResults && (
          <View style={styles.emptyContainer}>
            <Ionicons
              name="search-outline"
              size={55}
              color="#BCC7CE"
            />

            <Text style={styles.emptyTitle}>
              No results found
            </Text>

            <Text style={styles.emptySubtitle}>
              Try searching with another name
              or message.
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 17,
    gap: 14,
    height: 60,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },

  input: {
    flex: 1,
    fontSize: 17,
    color: '#222222',
  },

  sectionTitle: {
    backgroundColor: '#F3F5F7',
    color: '#229ED9',
    paddingHorizontal: 17,
    paddingVertical: 11,
    fontWeight: '700',
    fontSize: 14,
  },

  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 17,
    paddingVertical: 12,
    gap: 13,
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F2',
  },

  avatar: {
    width: 45,
    height: 45,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 20,
  },

  resultContent: {
    flex: 1,
  },

  name: {
    color: '#222222',
    fontSize: 16,
    fontWeight: '600',
  },

  subtitle: {
    color: '#9299A2',
    fontSize: 14,
    marginTop: 4,
  },

  messageRow: {
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F2',
  },

  messageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },

  messageTime: {
    marginLeft: 'auto',
    fontSize: 12,
    color: '#A0A8AE',
  },

  messageText: {
    color: '#697782',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
    marginLeft: 27,
  },

  emptyContainer: {
    alignItems: 'center',
    marginTop: 85,
    paddingHorizontal: 30,
  },

  emptyTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#657783',
    marginTop: 18,
  },

  emptySubtitle: {
    color: '#A0A8AE',
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'center',
    marginTop: 8,
  },
});
