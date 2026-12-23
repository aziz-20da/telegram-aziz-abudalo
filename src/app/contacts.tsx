
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';

import {
    Pressable,
    SectionList,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import type { Chat } from '../data/mockData';
import { useChatData } from '../state/ChatContext';

// Demo statuses for contacts
const contactStatuses: Record<string, string> = {
  c1: 'online',
  c2: 'last seen recently',
  c3: 'last seen today',
  c4: 'online',
};

export default function ContactsScreen() {
  const { chats } = useChatData();
  const [search, setSearch] = useState('');

  // Filter contacts by name or username
  const filteredContacts = chats
    .filter(chat =>
      chat.name.toLowerCase().includes(
        search.trim().toLowerCase()
      ) ||
      chat.username.toLowerCase().includes(
        search.trim().toLowerCase()
      )
    )
    .sort((a, b) => a.name.localeCompare(b.name));

  // Create alphabetic sections
  const letters = Array.from(
    new Set(
      filteredContacts.map(chat =>
        chat.name.charAt(0).toUpperCase()
      )
    )
  );

  const sections = letters.map(letter => ({
    title: letter,
    data: filteredContacts.filter(
      chat =>
        chat.name.charAt(0).toUpperCase() === letter
    ),
  }));

  function openContact(chat: Chat) {
    router.push({
      pathname: '/chat/[id]',
      params: { id: chat.id },
    });
  }

  return (
    <SafeAreaView
      style={styles.container}
      edges={['top', 'bottom']}
    >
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
          Contacts
        </Text>

        <Ionicons
          name="people-outline"
          size={25}
          color="#FFFFFF"
        />
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Ionicons
          name="search-outline"
          size={21}
          color="#98A4AE"
        />

        <TextInput
          style={styles.searchInput}
          placeholder="Search contacts"
          placeholderTextColor="#98A4AE"
          value={search}
          onChangeText={setSearch}
          autoCapitalize="none"
        />

        {search.length > 0 && (
          <Pressable onPress={() => setSearch('')}>
            <Ionicons
              name="close-circle"
              size={20}
              color="#98A4AE"
            />
          </Pressable>
        )}
      </View>

      {/* Alphabetical Contacts */}
      <SectionList
        sections={sections}
        keyExtractor={item => item.id}
        keyboardShouldPersistTaps="handled"
        stickySectionHeadersEnabled
        showsVerticalScrollIndicator={false}
        renderSectionHeader={({ section }) => (
          <Text style={styles.sectionHeader}>
            {section.title}
          </Text>
        )}
        renderItem={({ item }) => {
          const status =
            contactStatuses[item.id] ??
            'last seen recently';

          const isOnline = status === 'online';

          return (
            <Pressable
              style={styles.contactRow}
              onPress={() => openContact(item)}
              accessibilityRole="button"
              accessibilityLabel={
                `Open conversation with ${item.name}`
              }
            >
              <View
                style={[
                  styles.avatar,
                  {
                    backgroundColor: item.avatarColor,
                  },
                ]}
              >
                <Text style={styles.avatarText}>
                  {item.name.charAt(0)}
                </Text>
              </View>

              <View style={styles.contactInfo}>
                <Text style={styles.name}>
                  {item.name}
                </Text>

                <Text
                  style={[
                    styles.status,
                    isOnline && styles.onlineStatus,
                  ]}
                >
                  {status}
                </Text>
              </View>

              <Ionicons
                name="chatbubble-outline"
                size={21}
                color="#A1ADB5"
              />
            </Pressable>
          );
        }}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons
              name="people-outline"
              size={55}
              color="#B0BEC5"
            />

            <Text style={styles.emptyText}>
              No contacts found
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  header: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    paddingHorizontal: 18,
    backgroundColor: '#229ED9',
  },

  headerTitle: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '700',
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 15,
    paddingHorizontal: 15,
    backgroundColor: '#F2F5F7',
    borderRadius: 14,
    height: 48,
    gap: 10,
  },

  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#222222',
  },

  sectionHeader: {
    backgroundColor: '#F5F7F9',
    color: '#229ED9',
    fontSize: 14,
    fontWeight: '700',
    paddingHorizontal: 20,
    paddingVertical: 9,
  },

  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 17,
    paddingVertical: 12,
    gap: 13,
    backgroundColor: '#FFFFFF',
  },

  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  contactInfo: {
    flex: 1,
    gap: 5,
  },

  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#242424',
  },

  status: {
    fontSize: 13,
    color: '#929BA3',
  },

  onlineStatus: {
    color: '#229ED9',
  },

  emptyContainer: {
    alignItems: 'center',
    paddingTop: 90,
    gap: 15,
  },

  emptyText: {
    color: '#8998A5',
    fontSize: 16,
  },
});
