
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useRef, useState } from 'react';

import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useChannelData } from '../state/ChannelContext';

const avatarOptions = [
  '📢',
  '🚀',
  '💻',
  '📚',
  '🎮',
  '🌟',
];

const colorOptions = [
  '#229ED9',
  '#6474CC',
  '#28A68A',
  '#E89A45',
  '#D56A99',
  '#536D8A',
];

export default function NewChannelScreen() {
  const { channelReady, createChannel } =
    useChannelData();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const [avatarEmoji, setAvatarEmoji] =
    useState('📢');

  const [avatarColor, setAvatarColor] =
    useState('#229ED9');

  const [creating, setCreating] = useState(false);

  const creatingRef = useRef(false);

  const validName = name.trim().length >= 2;

  const canCreate =
    validName && channelReady && !creating;

  function handleCreate() {
    if (!channelReady) {
      Alert.alert(
        'Please wait',
        'Channel data is still loading.'
      );
      return;
    }

    if (!validName) {
      Alert.alert(
        'Invalid name',
        'Enter at least 2 characters for the channel name.'
      );
      return;
    }

    if (creatingRef.current) {
      return;
    }

    creatingRef.current = true;
    setCreating(true);

    const newChannelId = createChannel(
      name.trim(),
      description.trim(),
      avatarColor,
      avatarEmoji
    );

    if (!newChannelId) {
      creatingRef.current = false;
      setCreating(false);

      Alert.alert(
        'Error',
        'Unable to create channel. Please try again.'
      );
      return;
    }

    // Open the newly created channel
    router.replace({
      pathname: '/channel/[id]',
      params: {
        id: newChannelId,
      },
    });
  }

  return (
    <SafeAreaView
      style={styles.container}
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
        {/* Header */}
        <View style={styles.header}>
          <Pressable
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Back"
          >
            <Ionicons
              name="arrow-back"
              size={26}
              color="#FFFFFF"
            />
          </Pressable>

          <View style={styles.headerInfo}>
            <Text style={styles.headerTitle}>
              New Channel
            </Text>

            <Text style={styles.headerSubtitle}>
              Channel details
            </Text>
          </View>
        </View>

        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Avatar preview */}
          <View style={styles.avatarSection}>
            <View
              style={[
                styles.largeAvatar,
                {
                  backgroundColor: avatarColor,
                },
              ]}
            >
              <Text style={styles.largeEmoji}>
                {avatarEmoji}
              </Text>
            </View>

            <Text style={styles.avatarTitle}>
              Channel Picture
            </Text>

            <Text style={styles.avatarHint}>
              Choose an icon and color
            </Text>
          </View>

          {/* Icon selection */}
          <Text style={styles.sectionTitle}>
            CHANNEL ICON
          </Text>

          <View style={styles.iconsContainer}>
            {avatarOptions.map(emoji => {
              const selected =
                avatarEmoji === emoji;

              return (
                <Pressable
                  key={emoji}
                  style={[
                    styles.iconChoice,
                    selected && styles.selectedIcon,
                  ]}
                  onPress={() =>
                    setAvatarEmoji(emoji)
                  }
                  accessibilityRole="button"
                  accessibilityLabel={
                    `Select icon ${emoji}`
                  }
                >
                  <Text style={styles.iconEmoji}>
                    {emoji}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* Color selection */}
          <Text style={styles.sectionTitle}>
            CHANNEL COLOR
          </Text>

          <View style={styles.colorsContainer}>
            {colorOptions.map(color => (
              <Pressable
                key={color}
                style={[
                  styles.colorCircle,
                  { backgroundColor: color },
                ]}
                onPress={() =>
                  setAvatarColor(color)
                }
                accessibilityRole="button"
                accessibilityLabel="Choose channel color"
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

          {/* Name */}
          <Text style={styles.sectionTitle}>
            CHANNEL NAME
          </Text>

          <View style={styles.inputCard}>
            <TextInput
              style={styles.nameInput}
              placeholder="Enter channel name"
              placeholderTextColor="#A1ADB5"
              value={name}
              onChangeText={setName}
              maxLength={40}
              autoCapitalize="sentences"
              accessibilityLabel="Channel name"
            />
          </View>

          {name.length > 0 && !validName && (
            <Text style={styles.validation}>
              Name must be at least 2 characters.
            </Text>
          )}

          <Text style={styles.helperText}>
            {name.length}/40 characters
          </Text>

          {/* Description */}
          <Text style={styles.sectionTitle}>
            DESCRIPTION
          </Text>

          <View style={styles.inputCard}>
            <TextInput
              style={styles.descriptionInput}
              placeholder="What is your channel about?"
              placeholderTextColor="#A1ADB5"
              value={description}
              onChangeText={setDescription}
              maxLength={200}
              multiline
              textAlignVertical="top"
              accessibilityLabel="Channel description"
            />
          </View>

          <Text style={styles.helperText}>
            Optional · {description.length}/200
          </Text>

          {/* Channel information */}
          <Text style={styles.sectionTitle}>
            CHANNEL TYPE
          </Text>

          <View style={styles.typeCard}>
            <View style={styles.typeIcon}>
              <Ionicons
                name="megaphone-outline"
                size={25}
                color="#229ED9"
              />
            </View>

            <View style={styles.typeInfo}>
              <Text style={styles.typeTitle}>
                Demo Channel
              </Text>

              <Text style={styles.typeDescription}>
                A local channel for the Telegram UI project.
              </Text>
            </View>

            <Ionicons
              name="checkmark-circle"
              size={24}
              color="#229ED9"
            />
          </View>

          {/* Preview */}
          <Text style={styles.sectionTitle}>
            PREVIEW
          </Text>

          <View style={styles.previewCard}>
            <View
              style={[
                styles.previewAvatar,
                {
                  backgroundColor: avatarColor,
                },
              ]}
            >
              <Text style={styles.previewEmoji}>
                {avatarEmoji}
              </Text>
            </View>

            <View style={styles.previewInfo}>
              <Text
                style={styles.previewName}
                numberOfLines={1}
              >
                {name.trim() || 'Your Channel Name'}
              </Text>

              <Text
                style={styles.previewDescription}
                numberOfLines={2}
              >
                {description.trim() ||
                  'Channel description will appear here.'}
              </Text>
            </View>
          </View>
        </ScrollView>

        {/* Create button */}
        <View style={styles.footer}>
          <Pressable
            style={[
              styles.createButton,
              !canCreate && styles.disabledButton,
            ]}
            onPress={handleCreate}
            disabled={!canCreate}
            accessibilityRole="button"
            accessibilityLabel="Create channel"
          >
            {creating ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <Ionicons
                  name="checkmark-circle-outline"
                  size={23}
                  color="#FFFFFF"
                />

                <Text style={styles.createText}>
                  Create Channel
                </Text>
              </>
            )}
          </Pressable>
        </View>
      </KeyboardAvoidingView>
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

  headerInfo: {
    flex: 1,
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '700',
  },

  headerSubtitle: {
    color: '#DDF2FB',
    fontSize: 13,
    marginTop: 4,
  },

  content: {
    paddingBottom: 35,
  },

  avatarSection: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    paddingVertical: 30,
  },

  largeAvatar: {
    width: 115,
    height: 115,
    borderRadius: 58,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },

  largeEmoji: {
    fontSize: 51,
  },

  avatarTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#29353D',
  },

  avatarHint: {
    color: '#8899A5',
    fontSize: 13,
    marginTop: 7,
  },

  sectionTitle: {
    marginTop: 24,
    marginBottom: 11,
    marginHorizontal: 18,
    color: '#758896',
    fontSize: 13,
    fontWeight: '700',
  },

  iconsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    paddingHorizontal: 18,
  },

  iconChoice: {
    width: 48,
    height: 48,
    borderRadius: 13,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },

  selectedIcon: {
    borderColor: '#229ED9',
    backgroundColor: '#EAF6FC',
  },

  iconEmoji: {
    fontSize: 25,
  },

  colorsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
    paddingHorizontal: 20,
  },

  colorCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
  },

  inputCard: {
    backgroundColor: '#FFFFFF',
  },

  nameInput: {
    fontSize: 17,
    color: '#222222',
    paddingHorizontal: 19,
    paddingVertical: 17,
  },

  descriptionInput: {
    minHeight: 110,
    paddingHorizontal: 19,
    paddingVertical: 15,
    fontSize: 15,
    color: '#222222',
  },

  validation: {
    color: '#D64545',
    fontSize: 12,
    marginTop: 8,
    marginHorizontal: 19,
  },

  helperText: {
    textAlign: 'right',
    marginTop: 8,
    marginHorizontal: 18,
    fontSize: 12,
    color: '#93A1AB',
  },

  typeCard: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 18,
    paddingVertical: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },

  typeIcon: {
    width: 46,
    height: 46,
    borderRadius: 13,
    backgroundColor: '#EAF6FC',
    alignItems: 'center',
    justifyContent: 'center',
  },

  typeInfo: {
    flex: 1,
  },

  typeTitle: {
    color: '#222222',
    fontSize: 16,
    fontWeight: '600',
  },

  typeDescription: {
    marginTop: 5,
    fontSize: 12,
    color: '#95A4AE',
    lineHeight: 18,
  },

  previewCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 18,
    padding: 15,
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },

  previewAvatar: {
    width: 55,
    height: 55,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },

  previewEmoji: {
    fontSize: 26,
  },

  previewInfo: {
    flex: 1,
  },

  previewName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#222222',
  },

  previewDescription: {
    marginTop: 6,
    color: '#8B99A4',
    fontSize: 13,
    lineHeight: 18,
  },

  footer: {
    backgroundColor: '#FFFFFF',
    padding: 17,
    borderTopWidth: 1,
    borderTopColor: '#E8EDF0',
  },

  createButton: {
    height: 52,
    backgroundColor: '#229ED9',
    borderRadius: 12,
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
