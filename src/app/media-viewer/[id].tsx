
import { Ionicons } from '@expo/vector-icons';
import {
    router,
    useLocalSearchParams,
} from 'expo-router';

import { useRef, useState } from 'react';

import {
    FlatList,
    Image,
    Pressable,
    StatusBar,
    StyleSheet,
    Text,
    useWindowDimensions,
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

export default function MediaViewerScreen() {
  // Read chat ID and selected photo index
  const { id, index } = useLocalSearchParams<{
    id: string;
    index?: string;
  }>();

  const { chats } = useChatData();

  const { width } = useWindowDimensions();

  const listRef = useRef<FlatList<SharedPhoto>>(null);

  const chat = chats.find(item => item.id === id);

  const photos = getSharedPhotos(id);

  // Determine which photo was selected
  const requestedIndex = Number(index ?? '0');

  const initialIndex =
    photos.length > 0 && Number.isFinite(requestedIndex)
      ? Math.min(
          Math.max(0, Math.floor(requestedIndex)),
          photos.length - 1
        )
      : 0;

  const [activeIndex, setActiveIndex] =
    useState(initialIndex);

  const activePhoto = photos[activeIndex];

  // Move to a photo by index
  function goToPhoto(targetIndex: number) {
    if (
      targetIndex < 0 ||
      targetIndex >= photos.length
    ) {
      return;
    }

    listRef.current?.scrollToIndex({
      index: targetIndex,
      animated: true,
    });

    setActiveIndex(targetIndex);
  }

  function showPrevious() {
    goToPhoto(activeIndex - 1);
  }

  function showNext() {
    goToPhoto(activeIndex + 1);
  }

  // Handle swipe gesture
  function handleSwipe(offsetX: number) {
    const newIndex = Math.round(offsetX / width);

    const safeIndex = Math.min(
      Math.max(newIndex, 0),
      photos.length - 1
    );

    setActiveIndex(safeIndex);
  }

  if (!chat || photos.length === 0 || !activePhoto) {
    return (
      <SafeAreaView style={styles.container}>
        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons
            name="arrow-back"
            size={26}
            color="#FFFFFF"
          />
          <Text style={styles.backText}>
            Back
          </Text>
        </Pressable>

        <Text style={styles.errorText}>
          Photo not found.
        </Text>
      </SafeAreaView>
    );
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
          accessibilityRole="button"
          accessibilityLabel="Back to shared media"
        >
          <Ionicons
            name="arrow-back"
            size={26}
            color="#FFFFFF"
          />
        </Pressable>

        <View style={styles.headerInfo}>
          <Text style={styles.senderName}>
            {chat.name}
          </Text>

          <Text style={styles.photoDate}>
            {activePhoto.date}
          </Text>
        </View>

        <Ionicons
          name="images-outline"
          size={24}
          color="#FFFFFF"
        />
      </View>

      {/* Full screen swipeable gallery */}
      <FlatList
        ref={listRef}
        style={styles.gallery}
        data={photos}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={item => item.id}
        initialScrollIndex={initialIndex}
        getItemLayout={(_, itemIndex) => ({
          length: width,
          offset: width * itemIndex,
          index: itemIndex,
        })}
        onMomentumScrollEnd={event =>
          handleSwipe(
            event.nativeEvent.contentOffset.x
          )
        }
        renderItem={({ item }) => (
          <View
            style={[
              styles.imagePage,
              { width },
            ]}
          >
            <Image
              source={{ uri: item.uri }}
              style={[
                styles.fullImage,
                { width },
              ]}
              resizeMode="contain"
            />
          </View>
        )}
      />

      {/* Image information */}
      <View style={styles.infoSection}>
        <Text style={styles.captionLabel}>
          CAPTION
        </Text>

        <Text style={styles.caption}>
          {activePhoto.caption}
        </Text>

        <Text style={styles.senderDetail}>
          Shared by {chat.name} · {activePhoto.date}
        </Text>

        {/* Pagination */}
        <View style={styles.navigation}>
          <Pressable
            style={[
              styles.arrowButton,
              activeIndex === 0 &&
                styles.disabledArrow,
            ]}
            onPress={showPrevious}
            disabled={activeIndex === 0}
            accessibilityLabel="Previous photo"
          >
            <Ionicons
              name="chevron-back"
              size={27}
              color="#FFFFFF"
            />
          </Pressable>

          <View style={styles.counterBox}>
            <Text style={styles.counterText}>
              {activeIndex + 1} / {photos.length}
            </Text>
          </View>

          <Pressable
            style={[
              styles.arrowButton,
              activeIndex === photos.length - 1 &&
                styles.disabledArrow,
            ]}
            onPress={showNext}
            disabled={
              activeIndex === photos.length - 1
            }
            accessibilityLabel="Next photo"
          >
            <Ionicons
              name="chevron-forward"
              size={27}
              color="#FFFFFF"
            />
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101820',
  },

  header: {
    height: 66,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 17,
    backgroundColor: '#101820',
  },

  headerInfo: {
    flex: 1,
    gap: 5,
  },

  senderName: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },

  photoDate: {
    color: '#AEBBC5',
    fontSize: 13,
  },

  gallery: {
    flex: 1,
    backgroundColor: '#000000',
  },

  imagePage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#000000',
  },

  fullImage: {
    height: '100%',
  },

  infoSection: {
    backgroundColor: '#101820',
    paddingHorizontal: 22,
    paddingTop: 17,
    paddingBottom: 20,
  },

  captionLabel: {
    color: '#879BAA',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
  },

  caption: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 7,
  },

  senderDetail: {
    color: '#97A9B5',
    fontSize: 12,
    marginTop: 9,
  },

  navigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 22,
  },

  arrowButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#273747',
    alignItems: 'center',
    justifyContent: 'center',
  },

  disabledArrow: {
    opacity: 0.3,
  },

  counterBox: {
    backgroundColor: '#253545',
    paddingHorizontal: 23,
    paddingVertical: 12,
    borderRadius: 22,
  },

  counterText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },

  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    margin: 20,
  },

  backText: {
    color: '#FFFFFF',
    fontSize: 17,
  },

  errorText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontSize: 17,
    marginTop: 80,
  },
});
