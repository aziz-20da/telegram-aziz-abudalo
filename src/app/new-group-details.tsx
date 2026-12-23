
import { Ionicons } from '@expo/vector-icons';
import {
    router,
    useLocalSearchParams,
} from 'expo-router';

import { useRef, useState } from 'react';

import {
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useChatData } from '../state/ChatContext';
import { useGroupData } from '../state/GroupContext';

const avatarOptions = [
  '👥', '💻', '📚', '🎓', '🚀', '🌟'
];

const colorOptions = [
  '#6474CC',
  '#229ED9',
  '#28A68A',
  '#E89A45',
  '#D56A99',
];

// Safely read selected members from navigation
function parseMembers(value?: string): string[] {
  if (!value) return [];

  try {
    const parsed: unknown = JSON.parse(value);

    if (!Array.isArray(parsed)) return [];

    return Array.from(
      new Set(
        parsed.filter(
          (item): item is string =>
            typeof item === 'string'
        )
      )
    );
  } catch {
    return [];
  }
}

export default function NewGroupDetailsScreen() {
  const { members } = useLocalSearchParams<{
    members?: string;
  }>();

  const { chats } = useChatData();

  const {
    groupReady,
    createGroup,
  } = useGroupData();

  const [groupName, setGroupName] = useState('');
  const [description, setDescription] = useState('');
  const [avatarEmoji, setAvatarEmoji] =
    useState('👥');
  const [avatarColor, setAvatarColor] =
    useState('#6474CC');

  // Prevent double tapping Create
  const creatingRef = useRef(false);

  const requestedIds = parseMembers(members);

  const selectedMembers = chats.filter(
    chat => requestedIds.includes(chat.id)
  );

  const memberIds = selectedMembers.map(
    member => member.id
  );

  const nameValid =
    groupName.trim().length >= 2;

  const canCreate =
    nameValid &&
    memberIds.length > 0 &&
    groupReady;

  function handleCreate() {
    if (!groupReady) {
      Alert.alert(
        'Please wait',
        'Group data is still loading.'
      );
      return;
    }

    if (!nameValid) {
      Alert.alert(
        'Group name required',
        'Enter at least 2 characters.'
      );
      return;
    }

    if (memberIds.length === 0) {
      Alert.alert(
        'No members',
        'Select at least one contact.'
      );
      return;
    }

    if (creatingRef.current) return;

    creatingRef.current = true;

    const newGroupId = createGroup(
      groupName.trim(),
      description.trim(),
      memberIds,
      avatarColor,
      avatarEmoji
    );

    if (!newGroupId) {
      creatingRef.current = false;

      Alert.alert(
        'Unable to create group',
        'Please try again.'
      );
      return;
    }

    // Open the newly created group conversation
    router.replace({
      pathname: '/group/[id]',
      params: {
        id: newGroupId,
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

        <View>
          <Text style={styles.headerTitle}>
            New Group
          </Text>

          <Text style={styles.headerSubtitle}>
            Group details
          </Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Group avatar */}
        <View style={styles.avatarSection}>
          <View
            style={[
              styles.bigAvatar,
              { backgroundColor: avatarColor },
            ]}
          >
            <Text style={styles.bigEmoji}>
              {avatarEmoji}
            </Text>
          </View>

          <Text style={styles.avatarHint}>
            Choose a group avatar
          </Text>
        </View>

        {/* Avatar selection */}
        <Text style={styles.sectionTitle}>
          GROUP ICON
        </Text>

        <View style={styles.avatarOptions}>
          {avatarOptions.map(emoji => (
            <Pressable
              key={emoji}
              style={[
                styles.emojiChoice,
                avatarEmoji === emoji &&
                  styles.selectedEmoji,
              ]}
              onPress={() =>
                setAvatarEmoji(emoji)
              }
              accessibilityLabel={
                `Choose avatar ${emoji}`
              }
            >
              <Text style={styles.emojiText}>
                {emoji}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Color selection */}
        <Text style={styles.sectionTitle}>
          GROUP COLOR
        </Text>

        <View style={styles.colorOptions}>
          {colorOptions.map(color => (
            <Pressable
              key={color}
              style={[
                styles.colorChoice,
                {
                  backgroundColor: color,
                },
              ]}
              onPress={() =>
                setAvatarColor(color)
              }
              accessibilityLabel={
                'Choose group color'
              }
            >
              {avatarColor === color && (
                <Ionicons
                  name="checkmark"
                  size={25}
                  color="#FFFFFF"
                />
              )}
            </Pressable>
          ))}
        </View>

        {/* Group name */}
        <Text style={styles.sectionTitle}>
          GROUP NAME
        </Text>

        <TextInput
          style={styles.nameInput}
          placeholder="Enter group name"
          placeholderTextColor="#A5B0B7"
          value={groupName}
          onChangeText={setGroupName}
          maxLength={40}
          autoCapitalize="sentences"
        />

        {groupName.length > 0 && !nameValid && (
          <Text style={styles.validation}>
            Group name must contain at least 2 characters.
          </Text>
        )}

        {/* Description */}
        <Text style={styles.sectionTitle}>
          DESCRIPTION
        </Text>

        <TextInput
          style={styles.descriptionInput}
          placeholder="What is this group about?"
          placeholderTextColor="#A5B0B7"
          value={description}
          onChangeText={setDescription}
          multiline
          maxLength={160}
          textAlignVertical="top"
        />

        <Text style={styles.helperText}>
          Optional · {description.length}/160
        </Text>

        {/* Selected members summary */}
        <View style={styles.membersHeader}>
          <Text style={styles.sectionTitle}>
            MEMBERS
          </Text>

          <Text style={styles.memberCount}>
            {memberIds.length + 1} including you
          </Text>
        </View>

        <View style={styles.membersCard}>
          <View style={styles.memberRow}>
            <View style={styles.myAvatar}>
              <Text style={styles.memberInitial}>
                Y
              </Text>
            </View>

            <View style={styles.memberInfo}>
              <Text style={styles.memberName}>
                You
              </Text>

              <Text style={styles.memberSubtitle}>
                Group creator
              </Text>
            </View>

            <Text style={styles.adminLabel}>
              admin
            </Text>
          </View>

          {selectedMembers.map(member => (
            <View
              key={member.id}
              style={styles.memberRow}
            >
              <View
                style={[
                  styles.memberAvatar,
                  {
                    backgroundColor:
                      member.avatarColor,
                  },
                ]}
              >
                <Text style={styles.memberInitial}>
                  {member.name.charAt(0)}
                </Text>
              </View>

              <View style={styles.memberInfo}>
                <Text style={styles.memberName}>
                  {member.name}
                </Text>

                <Text style={styles.memberSubtitle}>
                  {member.username}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Create group button */}
      <View style={styles.footer}>
        <Pressable
          style={[
            styles.createButton,
            !canCreate && styles.disabledButton,
          ]}
          disabled={!canCreate}
          onPress={handleCreate}
          accessibilityRole="button"
          accessibilityLabel="Create group"
        >
          <Ionicons
            name="checkmark-circle-outline"
            size={23}
            color="#FFFFFF"
          />

          <Text style={styles.createText}>
            Create Group
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F5F7',
  },
  header: {
    height: 68,
    backgroundColor: '#229ED9',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    gap: 19,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '700',
  },
  headerSubtitle: {
    color: '#DCF2FB',
    fontSize: 13,
    marginTop: 4,
  },
  content: {
    paddingBottom: 30,
  },
  avatarSection: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingTop: 25,
    paddingBottom: 20,
  },
  bigAvatar: {
    width: 108,
    height: 108,
    borderRadius: 54,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bigEmoji: {
    fontSize: 49,
  },
  avatarHint: {
    marginTop: 12,
    fontSize: 14,
    color: '#83939E',
  },
  sectionTitle: {
    color: '#758896',
    fontSize: 13,
    fontWeight: '700',
    marginTop: 20,
    marginBottom: 10,
    marginHorizontal: 18,
  },
  avatarOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    paddingHorizontal: 18,
  },
  emojiChoice: {
    width: 47,
    height: 47,
    borderRadius: 13,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedEmoji: {
    borderColor: '#229ED9',
    backgroundColor: '#EAF6FC',
  },
  emojiText: {
    fontSize: 25,
  },
  colorOptions: {
    flexDirection: 'row',
    gap: 13,
    paddingHorizontal: 20,
  },
  colorChoice: {
    width: 45,
    height: 45,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nameInput: {
    backgroundColor: '#FFFFFF',
    fontSize: 17,
    color: '#202020',
    paddingHorizontal: 19,
    paddingVertical: 15,
  },
  validation: {
    color: '#D64545',
    fontSize: 12,
    marginTop: 8,
    marginHorizontal: 19,
  },
  descriptionInput: {
    backgroundColor: '#FFFFFF',
    color: '#202020',
    fontSize: 15,
    minHeight: 100,
    padding: 17,
  },
  helperText: {
    textAlign: 'right',
    fontSize: 12,
    color: '#93A1AB',
    marginTop: 7,
    marginHorizontal: 18,
  },
  membersHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: 18,
  },
  memberCount: {
    color: '#229ED9',
    fontSize: 12,
    marginTop: 10,
  },
  membersCard: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 18,
  },
  memberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 65,
    gap: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#EDF0F2',
  },
  myAvatar: {
    width: 43,
    height: 43,
    borderRadius: 22,
    backgroundColor: '#229ED9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  memberAvatar: {
    width: 43,
    height: 43,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  memberInitial: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '700',
  },
  memberInfo: {
    flex: 1,
    gap: 4,
  },
  memberName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#222222',
  },
  memberSubtitle: {
    fontSize: 12,
    color: '#98A5AE',
  },
  adminLabel: {
    color: '#229ED9',
    fontSize: 13,
    fontWeight: '600',
  },
  footer: {
    backgroundColor: '#FFFFFF',
    padding: 17,
    borderTopWidth: 1,
    borderTopColor: '#E8EDF0',
  },
  createButton: {
    backgroundColor: '#229ED9',
    borderRadius: 12,
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 11,
  },
  disabledButton: {
    opacity: 0.4,
  },
  createText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
});
