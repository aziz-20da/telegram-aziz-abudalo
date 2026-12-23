
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';

import {
    ActivityIndicator,
    FlatList,
    Image,
    Pressable,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import {
    useChannelData,
} from '../../state/ChannelContext';

import type {
    ChannelPost,
} from '../../state/ChannelContext';

function PostCard({
  post,
  onLike,
}: {
  post: ChannelPost;
  onLike: () => void;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <View style={styles.postCard}>
      <Text style={styles.postText}>
        {post.text}
      </Text>

      {post.imageUrl && (
        imageFailed ? (
          <View style={styles.imageFallback}>
            <Ionicons
              name="image-outline"
              size={42}
              color="#8CA6B6"
            />
            <Text style={styles.fallbackText}>
              Image unavailable
            </Text>
          </View>
        ) : (
          <Image
            source={{ uri: post.imageUrl }}
            style={styles.postImage}
            resizeMode="cover"
            onError={() => setImageFailed(true)}
          />
        )
      )}

      <View style={styles.postFooter}>
        <View style={styles.viewsRow}>
          <Ionicons
            name="eye-outline"
            size={17}
            color="#8B99A4"
          />
          <Text style={styles.metaText}>
            {post.views.toLocaleString()}
          </Text>
          <Text style={styles.metaText}>
            · {post.time}
          </Text>
        </View>

        <Pressable
          style={[
            styles.reactionButton,
            post.liked && styles.reactionActive,
          ]}
          onPress={onLike}
          accessibilityRole="button"
          accessibilityLabel={
            post.liked ? 'Remove reaction' : 'React to post'
          }
        >
          <Ionicons
            name={
              post.liked
                ? 'heart'
                : 'heart-outline'
            }
            size={19}
            color={
              post.liked
                ? '#E45A74'
                : '#788B98'
            }
          />

          <Text
            style={[
              styles.reactionCount,
              post.liked && styles.activeCount,
            ]}
          >
            {post.likes}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

export default function ChannelFeedScreen() {
  const { id } = useLocalSearchParams<{
    id: string;
  }>();

  const {
    channels,
    posts,
    channelReady,
    markChannelRead,
    togglePostLike,
  } = useChannelData();

  const channel = channels.find(
    item => item.id === id
  );

  const channelPosts = posts.filter(
    post => post.channelId === id
  );

  useEffect(() => {
    if (
      channelReady &&
      channel &&
      channel.unread > 0
    ) {
      markChannelRead(channel.id);
    }
  }, [
    channelReady,
    channel?.id,
    channel?.unread,
    markChannelRead,
  ]);

  if (!channelReady) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator
          size="large"
          color="#229ED9"
        />
      </View>
    );
  }

  if (!channel) {
    return (
      <SafeAreaView style={styles.container}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backText}>Back</Text>
        </Pressable>
        <Text>Channel not found.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={styles.container}
      edges={['top', 'bottom']}
    >
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <Pressable
          onPress={() => router.back()}
          accessibilityLabel="Back to chats"
        >
          <Ionicons
            name="arrow-back"
            size={26}
            color="#FFFFFF"
          />
        </Pressable>

        <Pressable
          style={styles.channelHeader}
          onPress={() =>
            router.push({
              pathname: '/channel-info/[id]',
              params: { id: channel.id },
            })
          }
          accessibilityRole="button"
        >
          <View
            style={[
              styles.avatar,
              {
                backgroundColor:
                  channel.avatarColor,
              },
            ]}
          >
            <Text style={styles.avatarEmoji}>
              {channel.avatarEmoji}
            </Text>
          </View>

          <View style={styles.headerDetails}>
            <Text
              style={styles.headerTitle}
              numberOfLines={1}
            >
              {channel.name}
            </Text>

            <Text style={styles.headerSubtitle}>
              {channel.subscribers.toLocaleString()}
              {' subscribers'}
            </Text>
          </View>

          <Ionicons
            name="chevron-forward"
            size={20}
            color="#EAF6FC"
          />
        </Pressable>
      </View>

      {/* Channel posts */}
      <FlatList
        data={channelPosts}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.postsList}
        renderItem={({ item }) => (
          <PostCard
            post={item}
            onLike={() => togglePostLike(item.id)}
          />
        )}
        ListHeaderComponent={
          <View style={styles.channelBanner}>
            <Ionicons
              name="megaphone-outline"
              size={20}
              color="#69899C"
            />
            <Text style={styles.bannerText}>
              Channel posts and announcements
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Ionicons
              name="megaphone-outline"
              size={48}
              color="#A9BCC8"
            />
            <Text style={styles.emptyTitle}>
              No posts yet
            </Text>
            <Text style={styles.emptySubtitle}>
              New announcements will appear here.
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
    backgroundColor: '#E7EDF3',
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    backgroundColor: '#229ED9',
    height: 66,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 13,
  },
  channelHeader: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarEmoji: {
    fontSize: 24,
  },
  headerDetails: {
    flex: 1,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
  headerSubtitle: {
    color: '#DCF2FB',
    fontSize: 12,
    marginTop: 4,
  },
  postsList: {
    padding: 13,
    paddingBottom: 30,
    flexGrow: 1,
  },
  channelBanner: {
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 15,
  },
  bannerText: {
    color: '#69899C',
    fontSize: 13,
  },
  postCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    marginBottom: 15,
    padding: 15,
    elevation: 1,
    overflow: 'hidden',
  },
  postText: {
    fontSize: 15,
    color: '#252B30',
    lineHeight: 23,
    marginBottom: 13,
  },
  postImage: {
    width: '100%',
    height: 205,
    borderRadius: 11,
    backgroundColor: '#E5EDF2',
    marginBottom: 14,
  },
  imageFallback: {
    height: 180,
    borderRadius: 11,
    backgroundColor: '#E5EDF2',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 9,
    marginBottom: 14,
  },
  fallbackText: {
    color: '#8CA6B6',
    fontSize: 13,
  },
  postFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  viewsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    color: '#8B99A4',
    fontSize: 12,
  },
  reactionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 7,
    paddingHorizontal: 13,
    borderRadius: 20,
    backgroundColor: '#F2F5F7',
  },
  reactionActive: {
    backgroundColor: '#FFF0F3',
  },
  reactionCount: {
    color: '#788B98',
    fontWeight: '600',
    fontSize: 13,
  },
  activeCount: {
    color: '#E45A74',
  },
  emptyBox: {
    alignItems: 'center',
    marginTop: 100,
    gap: 12,
  },
  emptyTitle: {
    color: '#647985',
    fontWeight: '700',
    fontSize: 18,
  },
  emptySubtitle: {
    color: '#93A5B0',
    fontSize: 14,
  },
  backText: {
    color: '#229ED9',
    fontSize: 17,
    margin: 20,
  },
});
