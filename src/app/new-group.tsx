
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';

import {
    FlatList,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useChatData } from '../state/ChatContext';

export default function NewGroupScreen() {
  const { chats } = useChatData();

  const [search, setSearch] = useState('');
  const [selectedIds, setSelectedIds] =
    useState<string[]>([]);

  const keyword = search.trim().toLowerCase();

  const contacts = chats
    .filter(chat =>
      chat.name.toLowerCase().includes(keyword) ||
      chat.username.toLowerCase().includes(keyword)
    )
    .sort((a, b) => a.name.localeCompare(b.name));

  const selectedContacts = selectedIds
    .map(id => chats.find(chat => chat.id === id))
    .filter(
      (chat): chat is (typeof chats)[number] =>
        chat !== undefined
    );

  function toggleMember(id: string) {
    setSelectedIds(previous =>
      previous.includes(id)
        ? previous.filter(item => item !== id)
        : [...previous, id]
    );
  }

  function handleNext() {
    if (selectedIds.length === 0) return;

    router.push({
      pathname: '/new-group-details',
      params: {
        members: JSON.stringify(selectedIds),
      },
    });
  }

  return (
    <SafeAreaView style={styles.container}>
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

        <View style={styles.headerText}>
          <Text style={styles.title}>New Group</Text>

          <Text style={styles.subtitle}>
            Add members
          </Text>
        </View>
      </View>

      {/* Selected members */}
      {selectedIds.length > 0 && (
        <View style={styles.selectedArea}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {selectedContacts.map(contact => (
              <Pressable
                key={contact.id}
                style={styles.selectedChip}
                onPress={() =>
                  toggleMember(contact.id)
                }
              >
                <View
                  style={[
                    styles.smallAvatar,
                    {
                      backgroundColor:
                        contact.avatarColor,
                    },
                  ]}
                >
                  <Text style={styles.smallInitial}>
                    {contact.name.charAt(0)}
                  </Text>
                </View>

                <Text
                  style={styles.chipText}
                  numberOfLines={1}
                >
                  {contact.name.split(' ')[0]}
                </Text>

                <Ionicons
                  name="close"
                  size={16}
                  color="#647985"
                />
              </Pressable>
            ))}
          </ScrollView>
        </View>
      )}

      {/* Search */}
      <View style={styles.searchBox}>
        <Ionicons
          name="search"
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

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>
          CONTACTS
        </Text>

        <Text style={styles.counter}>
          {selectedIds.length} selected
        </Text>
      </View>

      {/* Contacts list */}
      <FlatList
        data={contacts}
        keyExtractor={item => item.id}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const selected = selectedIds.includes(
            item.id
          );

          return (
            <Pressable
              style={styles.contactRow}
              onPress={() =>
                toggleMember(item.id)
              }
              accessibilityRole="checkbox"
              accessibilityState={{
                checked: selected,
              }}
              accessibilityLabel={
                `Select ${item.name}`
              }
            >
              <View
                style={[
                  styles.avatar,
                  {
                    backgroundColor:
                      item.avatarColor,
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

                <Text style={styles.username}>
                  {item.username}
                </Text>
              </View>

              <Ionicons
                name={
                  selected
                    ? 'checkmark-circle'
                    : 'ellipse-outline'
                }
                size={27}
                color={
                  selected
                    ? '#229ED9'
                    : '#C1CAD0'
                }
              />
            </Pressable>
          );
        }}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No contacts found
          </Text>
        }
      />

      {/* Next button */}
      <View style={styles.footer}>
        <Text style={styles.footerHint}>
          Select at least one contact
        </Text>

        <Pressable
          style={[
            styles.nextButton,
            selectedIds.length === 0 &&
              styles.disabledButton,
          ]}
          onPress={handleNext}
          disabled={selectedIds.length === 0}
          accessibilityRole="button"
        >
          <Text style={styles.nextText}>
            Next
          </Text>

          <Ionicons
            name="arrow-forward"
            size={20}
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
    backgroundColor: '#FFFFFF',
  },
  header: {
    height: 68,
    backgroundColor: '#229ED9',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    gap: 20,
  },
  headerText: {
    flex: 1,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '700',
  },
  subtitle: {
    color: '#DAF2FC',
    fontSize: 13,
    marginTop: 4,
  },
  selectedArea: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EDF0F2',
  },
  selectedChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECF6FB',
    borderRadius: 24,
    marginRight: 9,
    paddingVertical: 5,
    paddingHorizontal: 7,
    gap: 7,
  },
  smallAvatar: {
    width: 27,
    height: 27,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  smallInitial: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
  },
  chipText: {
    color: '#446678',
    fontSize: 13,
    maxWidth: 75,
  },
  searchBox: {
    height: 47,
    margin: 15,
    borderRadius: 13,
    backgroundColor: '#F2F5F7',
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#222222',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#F3F5F7',
    paddingHorizontal: 19,
    paddingVertical: 12,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#758A99',
  },
  counter: {
    fontSize: 13,
    color: '#229ED9',
    fontWeight: '600',
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 17,
    paddingVertical: 12,
    gap: 13,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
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
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#242424',
  },
  username: {
    color: '#929BA3',
    fontSize: 13,
  },
  emptyText: {
    textAlign: 'center',
    color: '#98A4AE',
    marginTop: 50,
  },
  footer: {
    padding: 17,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#EDF0F2',
    gap: 11,
  },
  footerHint: {
    textAlign: 'center',
    color: '#8D9CA6',
    fontSize: 12,
  },
  nextButton: {
    height: 51,
    borderRadius: 12,
    backgroundColor: '#229ED9',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  disabledButton: {
    opacity: 0.4,
  },
  nextText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
});
