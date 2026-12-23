
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';

import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useChatData } from '../state/ChatContext';

export default function NewMessageScreen() {
  const { chats } = useChatData();
  const [search, setSearch] = useState('');

  const keyword = search.trim().toLowerCase();

  const contacts = chats
    .filter(chat =>
      chat.name.toLowerCase().includes(keyword) ||
      chat.username.toLowerCase().includes(keyword)
    )
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Ionicons
            name="arrow-back"
            size={26}
            color="#FFFFFF"
          />
        </Pressable>

        <Text style={styles.headerTitle}>
          New Message
        </Text>
      </View>

      <View style={styles.searchBox}>
        <Ionicons
          name="search"
          size={21}
          color="#98A4AE"
        />

        <TextInput
          style={styles.input}
          placeholder="Search people"
          placeholderTextColor="#98A4AE"
          value={search}
          onChangeText={setSearch}
          autoCapitalize="none"
        />
      </View>

      <FlatList
        data={contacts}
        keyExtractor={item => item.id}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <View>
            <Pressable
              style={styles.actionRow}
              onPress={() => router.push('/new-group')}
            >
              <View style={styles.actionIcon}>
                <Ionicons
                  name="people"
                  size={24}
                  color="#229ED9"
                />
              </View>

              <Text style={styles.actionTitle}>
                New Group
              </Text>

              <Ionicons
                name="chevron-forward"
                size={20}
                color="#B6BEC5"
              />
            </Pressable>

            <Pressable
              style={styles.actionRow}
              onPress={() => router.push('/new-channel')}
            >
              <View style={styles.actionIcon}>
                <Ionicons
                  name="megaphone"
                  size={24}
                  color="#229ED9"
                />
              </View>

              <Text style={styles.actionTitle}>
                New Channel
              </Text>

              <Ionicons
                name="chevron-forward"
                size={20}
                color="#B6BEC5"
              />
            </Pressable>

            <Text style={styles.sectionTitle}>
              CONTACTS
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <Pressable
            style={styles.contactRow}
            onPress={() =>
              router.push({
                pathname: '/chat/[id]',
                params: { id: item.id },
              })
            }
          >
            <View
              style={[
                styles.avatar,
                { backgroundColor: item.avatarColor },
              ]}
            >
              <Text style={styles.avatarText}>
                {item.name.charAt(0)}
              </Text>
            </View>

            <View style={styles.contactInfo}>
              <Text style={styles.contactName}>
                {item.name}
              </Text>

              <Text style={styles.username}>
                {item.username}
              </Text>
            </View>

            <Ionicons
              name="chatbubble-ellipses-outline"
              size={22}
              color="#A0ABB3"
            />
          </Pressable>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            No matching contacts
          </Text>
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
    backgroundColor: '#229ED9',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    gap: 20,
  },
  headerTitle: {
    fontSize: 21,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  searchBox: {
    height: 48,
    margin: 15,
    paddingHorizontal: 14,
    backgroundColor: '#F2F5F7',
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#222222',
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 19,
    paddingVertical: 11,
    gap: 16,
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#EAF6FC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionTitle: {
    flex: 1,
    color: '#229ED9',
    fontSize: 16,
    fontWeight: '600',
  },
  sectionTitle: {
    backgroundColor: '#F3F5F7',
    color: '#758A99',
    fontWeight: '700',
    fontSize: 13,
    paddingHorizontal: 19,
    paddingVertical: 11,
    marginTop: 15,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 17,
    paddingVertical: 13,
    gap: 13,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
  },
  contactInfo: {
    flex: 1,
    gap: 5,
  },
  contactName: {
    color: '#242424',
    fontWeight: '700',
    fontSize: 16,
  },
  username: {
    color: '#929BA3',
    fontSize: 13,
  },
  empty: {
    textAlign: 'center',
    color: '#98A4AE',
    marginTop: 45,
  },
});
