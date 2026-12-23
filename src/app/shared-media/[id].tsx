
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import {
  Alert,
  FlatList,
  Image,
  Linking,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useChatData } from '../../state/ChatContext';

import {
  getSharedPhotos,
} from '../../data/sharedMediaData';

import type {
  SharedPhoto,
} from '../../data/sharedMediaData';

type MediaTab = 'Media' | 'Files' | 'Links';

const filesByChat: Record<string, string[]> = {
  c1: [
    'University_Notes.pdf',
    'Class_Schedule.pdf',
    'Homework.docx',
  ],
  c2: [
    'React_Native_Project.pdf',
    'Assignment.docx',
    'Project_Plan.pdf',
  ],
  c3: [
    'Study_Notes.pdf',
    'Lecture_Summary.docx',
  ],
  c4: [
    'React_Native_Tips.pdf',
    'Practice_Exercises.pdf',
  ],
};

const links = [
  {
    title: 'Expo Documentation',
    description: 'Learn Expo and React Native',
    url: 'https://docs.expo.dev',
  },
  {
    title: 'React Native',
    description: 'Official React Native documentation',
    url: 'https://reactnative.dev',
  },
  {
    title: 'Telegram',
    description: 'Telegram official website',
    url: 'https://telegram.org',
  },
];

function PhotoTile({
  photo,
  index,
  chatId,
}: {
  photo: SharedPhoto;
  index: number;
  chatId: string;
}) {
  const [failed, setFailed] = useState(false);

  function openViewer() {
    router.push({
      pathname: '/media-viewer/[id]',
      params: {
        id: chatId,
        index: String(index),
      },
    });
  }

  return (
    <Pressable
      style={styles.photoTile}
      onPress={openViewer}
      accessibilityRole="button"
      accessibilityLabel={`View photo ${index + 1}`}
    >
      {failed ? (
        <View style={styles.photoFallback}>
          <Ionicons
            name="image-outline"
            size={34}
            color="#7895A6"
          />
        </View>
      ) : (
        <Image
          source={{ uri: photo.thumbnail }}
          style={styles.photo}
          resizeMode="cover"
          onError={() => setFailed(true)}
        />
      )}

      <View style={styles.photoCounter}>
        <Text style={styles.photoCounterText}>
          {index + 1}
        </Text>
      </View>
    </Pressable>
  );
}

export default function SharedMediaScreen() {
  const { id } = useLocalSearchParams<{
    id: string;
  }>();

  const { chats } = useChatData();

  const [activeTab, setActiveTab] =
    useState<MediaTab>('Media');

  const chat = chats.find(item => item.id === id);

  if (!chat) {
    return (
      <SafeAreaView style={styles.container}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backText}>
            Back
          </Text>
        </Pressable>
        <Text style={styles.emptyText}>
          Conversation not found.
        </Text>
      </SafeAreaView>
    );
  }

  const photos = getSharedPhotos(chat.id);
  const files = filesByChat[chat.id] ?? [];

  async function openLink(url: string) {
    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert(
        'Unable to open link',
        'Please check your internet connection.'
      );
    }
  }

  return (
    <SafeAreaView
      style={styles.container}
      edges={['top', 'bottom']}
    >
      <StatusBar
        barStyle="light-content"
      />

      {/* Header */}
      <View style={styles.header}>
        <Pressable
          onPress={() => router.back()}
          accessibilityLabel="Back to profile"
        >
          <Ionicons
            name="arrow-back"
            size={26}
            color="#FFFFFF"
          />
        </Pressable>

        <View style={styles.headerText}>
          <Text style={styles.headerTitle}>
            Shared Media
          </Text>
          <Text style={styles.headerSubtitle}>
            {chat.name}
          </Text>
        </View>

        <Ionicons
          name="images-outline"
          size={25}
          color="#FFFFFF"
        />
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        {(['Media', 'Files', 'Links'] as MediaTab[]).map(
          tab => (
            <Pressable
              key={tab}
              style={[
                styles.tab,
                activeTab === tab && styles.activeTab,
              ]}
              onPress={() => setActiveTab(tab)}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab &&
                    styles.activeTabText,
                ]}
              >
                {tab}
              </Text>
            </Pressable>
          )
        )}
      </View>

      {/* Photos */}
      {activeTab === 'Media' && (
        <FlatList
          key="photos"
          data={photos}
          numColumns={3}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.photoList}
          renderItem={({ item, index }) => (
            <PhotoTile
              photo={item}
              index={index}
              chatId={chat.id}
            />
          )}
          ListEmptyComponent={
            <Text style={styles.emptyText}>
              No shared photos.
            </Text>
          }
        />
      )}

      {/* Files */}
      {activeTab === 'Files' && (
        <FlatList
          key="files"
          data={files}
          keyExtractor={(item, index) =>
            `${item}-${index}`
          }
          contentContainerStyle={styles.contentList}
          renderItem={({ item }) => {
            const isPdf = item.endsWith('.pdf');

            return (
              <Pressable
                style={styles.fileRow}
                onPress={() =>
                  Alert.alert(
                    item,
                    'This is a demo file. No document is attached.'
                  )
                }
              >
                <View style={styles.fileIcon}>
                  <Ionicons
                    name="document-text-outline"
                    size={28}
                    color="#229ED9"
                  />
                </View>

                <View style={styles.fileInfo}>
                  <Text
                    style={styles.fileName}
                    numberOfLines={1}
                  >
                    {item}
                  </Text>

                  <Text style={styles.fileSubtitle}>
                    {isPdf
                      ? 'PDF document'
                      : 'Word document'}
                    {' · Demo file'}
                  </Text>
                </View>
              </Pressable>
            );
          }}
        />
      )}

      {/* Links */}
      {activeTab === 'Links' && (
        <FlatList
          key="links"
          data={links}
          keyExtractor={item => item.url}
          contentContainerStyle={styles.contentList}
          renderItem={({ item }) => (
            <Pressable
              style={styles.linkCard}
              onPress={() => openLink(item.url)}
            >
              <View style={styles.linkHeader}>
                <Ionicons
                  name="link-outline"
                  size={23}
                  color="#229ED9"
                />

                <Text style={styles.linkTitle}>
                  {item.title}
                </Text>

                <Ionicons
                  name="open-outline"
                  size={19}
                  color="#98A6AF"
                />
              </View>

              <Text style={styles.linkDescription}>
                {item.description}
              </Text>

              <Text style={styles.linkUrl}>
                {item.url}
              </Text>
            </Pressable>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    height: 65,
    backgroundColor: '#229ED9',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingHorizontal: 17,
  },
  headerText: {
    flex: 1,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
  },
  headerSubtitle: {
    color: '#DDF2FB',
    fontSize: 13,
    marginTop: 3,
  },
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E8EDF0',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 16,
  },
  activeTab: {
    borderBottomWidth: 3,
    borderBottomColor: '#229ED9',
  },
  tabText: {
    color: '#8C9AA5',
    fontSize: 15,
    fontWeight: '600',
  },
  activeTabText: {
    color: '#229ED9',
  },
  photoList: {
    padding: 3,
  },
  photoTile: {
    flex: 1,
    aspectRatio: 1,
    margin: 2,
    borderRadius: 5,
    backgroundColor: '#EAF1F5',
    overflow: 'hidden',
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  photoFallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoCounter: {
    position: 'absolute',
    bottom: 6,
    right: 6,
    backgroundColor: 'rgba(0,0,0,0.45)',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
  },
  photoCounterText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  contentList: {
    padding: 14,
  },
  fileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    gap: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#EDF0F2',
  },
  fileIcon: {
    width: 46,
    height: 46,
    borderRadius: 12,
    backgroundColor: '#EAF6FC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fileInfo: {
    flex: 1,
    gap: 6,
  },
  fileName: {
    color: '#222222',
    fontSize: 15,
    fontWeight: '600',
  },
  fileSubtitle: {
    color: '#98A5AE',
    fontSize: 12,
  },
  linkCard: {
    backgroundColor: '#F8FAFB',
    padding: 17,
    borderRadius: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#EBF0F3',
  },
  linkHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  linkTitle: {
    flex: 1,
    color: '#222222',
    fontSize: 16,
    fontWeight: '700',
  },
  linkDescription: {
    color: '#7F8D98',
    fontSize: 14,
    marginTop: 11,
  },
  linkUrl: {
    color: '#229ED9',
    fontSize: 13,
    marginTop: 9,
  },
  emptyText: {
    color: '#8C9AA5',
    textAlign: 'center',
    marginTop: 65,
    fontSize: 16,
  },
  backText: {
    color: '#229ED9',
    fontSize: 17,
    margin: 20,
  },
});
