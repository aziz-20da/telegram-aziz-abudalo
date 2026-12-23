
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import {
    ActivityIndicator,
    Image,
    Modal,
    Pressable,
    ScrollView,
    StatusBar,
    StyleSheet,
    Switch,
    Text,
    View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useChatData } from '../../state/ChatContext';
import { useGroupData } from '../../state/GroupContext';

export default function GroupInfoScreen() {
  const { id } = useLocalSearchParams<{
    id: string;
  }>();

  const { chats } = useChatData();

  const {
    groups,
    groupReady,
    toggleGroupMute,
  } = useGroupData();

  const [selectedPhoto, setSelectedPhoto] =
    useState<number | null>(null);

  const group = groups.find(item => item.id === id);

  // Sample group media (not actual message attachments)
  const samplePhotos =
    group?.id === 'g1' ? [10, 11, 12] : [];

  if (!groupReady) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator
          size="large"
          color="#229ED9"
        />
      </View>
    );
  }

  if (!group) {
    return (
      <SafeAreaView style={styles.container}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backText}>Back</Text>
        </Pressable>
        <Text>Group not found.</Text>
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

      <View style={styles.header}>
        <Pressable
          onPress={() => router.back()}
          accessibilityLabel="Back to group chat"
        >
          <Ionicons
            name="arrow-back"
            size={25}
            color="#FFFFFF"
          />
        </Pressable>

        <Text style={styles.headerTitle}>
          Group Info
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Group identity */}
        <View style={styles.hero}>
          <View
            style={[
              styles.bigAvatar,
              {
                backgroundColor: group.avatarColor,
              },
            ]}
          >
            <Text style={styles.bigEmoji}>
              {group.avatarEmoji}
            </Text>
          </View>

          <Text style={styles.groupName}>
            {group.name}
          </Text>

          <Text style={styles.memberCount}>
            {group.memberIds.length + 1} members
          </Text>
        </View>

        {/* Description */}
        <Text style={styles.sectionLabel}>
          DESCRIPTION
        </Text>

        <View style={styles.card}>
          <Text style={styles.description}>
            {group.description ||
              'No description added.'}
          </Text>
        </View>

        {/* Notifications */}
        <Text style={styles.sectionLabel}>
          NOTIFICATIONS
        </Text>

        <View style={styles.notificationRow}>
          <Ionicons
            name={
              group.muted
                ? 'notifications-off-outline'
                : 'notifications-outline'
            }
            size={25}
            color="#229ED9"
          />

          <View style={styles.notificationText}>
            <Text style={styles.rowTitle}>
              Notifications
            </Text>

            <Text style={styles.rowSubtitle}>
              {group.muted ? 'Muted' : 'Enabled'}
            </Text>
          </View>

          <Switch
            value={!group.muted}
            onValueChange={() =>
              toggleGroupMute(group.id)
            }
            trackColor={{
              false: '#CFD8DC',
              true: '#A2D8EF',
            }}
            thumbColor={
              group.muted
                ? '#F5F5F5'
                : '#229ED9'
            }
          />
        </View>

        {/* Members */}
        <Text style={styles.sectionLabel}>
          MEMBERS · {group.memberIds.length + 1}
        </Text>

        <View style={styles.card}>
          {/* Group admin */}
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

              <Text style={styles.rowSubtitle}>
                online
              </Text>
            </View>

            <Text style={styles.adminBadge}>
              admin
            </Text>
          </View>

          {/* Selected members */}
          {group.memberIds.map(memberId => {
            const member = chats.find(
              item => item.id === memberId
            );

            if (!member) return null;

            return (
              <Pressable
                key={memberId}
                style={styles.memberRow}
                onPress={() =>
                  router.push({
                    pathname: '/profile/[id]',
                    params: { id: memberId },
                  })
                }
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

                  <Text style={styles.rowSubtitle}>
                    {member.username}
                  </Text>
                </View>

                <Ionicons
                  name="chevron-forward"
                  size={17}
                  color="#B1BEC7"
                />
              </Pressable>
            );
          })}
        </View>

        {/* Shared media */}
        <Text style={styles.sectionLabel}>
          SHARED MEDIA
        </Text>

        <View style={styles.card}>
          {samplePhotos.length === 0 ? (
            <Text style={styles.emptyMedia}>
              No shared photos yet.
            </Text>
          ) : (
            <>
              <Text style={styles.mediaHint}>
                Sample photos
              </Text>

              <View style={styles.mediaRow}>
                {samplePhotos.map(photoId => (
                  <Pressable
                    key={photoId}
                    style={styles.mediaTile}
                    onPress={() =>
                      setSelectedPhoto(photoId)
                    }
                  >
                    <Image
                      source={{
                        uri:
                          `https://picsum.photos/id/${photoId}/300/300`,
                      }}
                      style={styles.mediaImage}
                    />
                  </Pressable>
                ))}
              </View>
            </>
          )}
        </View>
      </ScrollView>

      {/* Preview selected sample photo */}
      <Modal
        visible={selectedPhoto !== null}
        transparent
        animationType="fade"
        onRequestClose={() =>
          setSelectedPhoto(null)
        }
      >
        <View style={styles.modalBackground}>
          <Pressable
            style={styles.modalClose}
            onPress={() =>
              setSelectedPhoto(null)
            }
          >
            <Ionicons
              name="close"
              size={30}
              color="#FFFFFF"
            />
          </Pressable>

          {selectedPhoto !== null && (
            <Image
              source={{
                uri:
                  `https://picsum.photos/id/${selectedPhoto}/900/900`,
              }}
              style={styles.modalImage}
              resizeMode="contain"
            />
          )}
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F5F7',
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    height: 62,
    backgroundColor: '#229ED9',
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 22,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '700',
  },
  scrollContent: {
    paddingBottom: 35,
  },
  hero: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 30,
    alignItems: 'center',
  },
  bigAvatar: {
    width: 116,
    height: 116,
    borderRadius: 58,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 17,
  },
  bigEmoji: {
    fontSize: 52,
  },
  groupName: {
    fontSize: 23,
    fontWeight: '700',
    color: '#222222',
    textAlign: 'center',
  },
  memberCount: {
    marginTop: 8,
    color: '#87949D',
    fontSize: 14,
  },
  sectionLabel: {
    marginHorizontal: 18,
    marginTop: 23,
    marginBottom: 9,
    color: '#718591',
    fontSize: 13,
    fontWeight: '700',
  },
  card: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  description: {
    fontSize: 15,
    lineHeight: 23,
    color: '#343C42',
  },
  notificationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 19,
    paddingVertical: 16,
    gap: 16,
  },
  notificationText: {
    flex: 1,
  },
  rowTitle: {
    fontSize: 16,
    color: '#222222',
    fontWeight: '600',
  },
  rowSubtitle: {
    color: '#98A4AE',
    fontSize: 13,
    marginTop: 4,
  },
  memberRow: {
    minHeight: 69,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    borderBottomWidth: 0.5,
    borderBottomColor: '#EDF0F2',
  },
  myAvatar: {
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: '#229ED9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  memberAvatar: {
    width: 45,
    height: 45,
    borderRadius: 23,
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
  },
  memberName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#242424',
  },
  adminBadge: {
    color: '#229ED9',
    fontSize: 13,
    fontWeight: '700',
  },
  emptyMedia: {
    color: '#99A6AF',
    paddingVertical: 12,
  },
  mediaHint: {
    color: '#95A4AE',
    fontSize: 12,
    marginBottom: 10,
  },
  mediaRow: {
    flexDirection: 'row',
    gap: 8,
  },
  mediaTile: {
    width: '31%',
    aspectRatio: 1,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#E0EBF2',
  },
  mediaImage: {
    width: '100%',
    height: '100%',
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.94)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalClose: {
    position: 'absolute',
    top: 50,
    right: 25,
    zIndex: 1,
  },
  modalImage: {
    width: '100%',
    height: '70%',
  },
  backText: {
    color: '#229ED9',
    fontSize: 17,
    margin: 20,
  },
});
