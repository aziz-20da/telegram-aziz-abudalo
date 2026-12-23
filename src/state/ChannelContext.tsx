
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useRef,
    useState,
} from 'react';

const STORAGE_KEY = '@telegram_aziz_channels_v1';

export type Channel = {
  id: string;
  name: string;
  description: string;
  publicLink: string;
  subscribers: number;
  avatarColor: string;
  avatarEmoji: string;
  muted: boolean;
  unread: number;
  preview: string;
  time: string;
};

export type ChannelPost = {
  id: string;
  channelId: string;
  text: string;
  time: string;
  views: number;
  likes: number;
  liked: boolean;
  imageUrl?: string;
};

type ChannelContextType = {
  channels: Channel[];
  posts: ChannelPost[];
  channelReady: boolean;
  markChannelRead: (id: string) => void;
  toggleChannelMute: (id: string) => void;
  togglePostLike: (postId: string) => void;
  createChannel: (
    name: string,
    description: string,
    avatarColor: string,
    avatarEmoji: string
  ) => string;
};

type SavedChannels = {
  channels: Channel[];
  posts: ChannelPost[];
};

const initialChannels: Channel[] = [
  {
    id: 'ch1',
    name: 'Aziz Tech News',
    description:
      'Technology, programming and React Native updates.',
    publicLink: 't.me/aziz_tech_demo',
    subscribers: 1248,
    avatarColor: '#229ED9',
    avatarEmoji: '🚀',
    muted: false,
    unread: 2,
    preview: 'New React Native resources are available!',
    time: '10:45',
  },
];

const initialPosts: ChannelPost[] = [
  {
    id: 'post1',
    channelId: 'ch1',
    text:
      'Welcome to Aziz Tech News! 🚀\n\n' +
      'Here we share programming tips, resources ' +
      'and technology news.',
    time: '09:00',
    views: 380,
    likes: 24,
    liked: false,
  },
  {
    id: 'post2',
    channelId: 'ch1',
    text:
      'Build something amazing with React Native! 💙',
    imageUrl: 'https://picsum.photos/id/0/900/600',
    time: '10:15',
    views: 627,
    likes: 43,
    liked: false,
  },
  {
    id: 'post3',
    channelId: 'ch1',
    text:
      'New React Native resources are available!\n\n' +
      'Practice components, navigation and state.',
    time: '10:45',
    views: 812,
    likes: 56,
    liked: false,
  },
];

const ChannelContext = createContext<
  ChannelContextType | undefined
>(undefined);

export function ChannelProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [channels, setChannels] =
    useState<Channel[]>(initialChannels);

  const [posts, setPosts] =
    useState<ChannelPost[]>(initialPosts);

  const [channelReady, setChannelReady] =
    useState(false);

  const saveQueue =
    useRef<Promise<void>>(Promise.resolve());

  // Load saved channels
  useEffect(() => {
    let active = true;

    async function restoreChannels() {
      try {
        const stored = await AsyncStorage.getItem(
          STORAGE_KEY
        );

        if (stored) {
          const data = JSON.parse(
            stored
          ) as SavedChannels;

          if (
            Array.isArray(data.channels) &&
            Array.isArray(data.posts) &&
            active
          ) {
            setChannels(data.channels);
            setPosts(data.posts);
          }
        }
      } catch (error) {
        console.error(
          'Error loading channels:',
          error
        );
      } finally {
        if (active) {
          setChannelReady(true);
        }
      }
    }

    restoreChannels();

    return () => {
      active = false;
    };
  }, []);

  // Save changes
  useEffect(() => {
    if (!channelReady) return;

    const data = JSON.stringify({
      channels,
      posts,
    });

    saveQueue.current = saveQueue.current
      .catch(() => {})
      .then(() =>
        AsyncStorage.setItem(STORAGE_KEY, data)
      )
      .catch(error =>
        console.error(
          'Error saving channels:',
          error
        )
      );
  }, [channels, posts, channelReady]);

  const markChannelRead = useCallback(
    (id: string) => {
      setChannels(previous => {
        if (!previous.some(
          channel =>
            channel.id === id && channel.unread > 0
        )) {
          return previous;
        }

        return previous.map(channel =>
          channel.id === id
            ? { ...channel, unread: 0 }
            : channel
        );
      });
    },
    []
  );

  const toggleChannelMute = useCallback(
    (id: string) => {
      setChannels(previous =>
        previous.map(channel =>
          channel.id === id
            ? {
                ...channel,
                muted: !channel.muted,
              }
            : channel
        )
      );
    },
    []
  );

  const togglePostLike = useCallback(
    (postId: string) => {
      setPosts(previous =>
        previous.map(post => {
          if (post.id !== postId) return post;

          return {
            ...post,
            liked: !post.liked,
            likes: post.liked
              ? Math.max(0, post.likes - 1)
              : post.likes + 1,
          };
        })
      );
    },
    []
  );

  // Ready for screen 18: New Channel
  const createChannel = useCallback(
    (
      name: string,
      description: string,
      avatarColor: string,
      avatarEmoji: string
    ) => {
      if (!channelReady || !name.trim()) return '';

      const id =
        `ch-${Date.now()}-${Math.random()
          .toString(36)
          .slice(2, 7)}`;

      const newChannel: Channel = {
        id,
        name: name.trim(),
        description: description.trim(),
        publicLink: `demo.local/channel/${id}`,
        subscribers: 1,
        avatarColor,
        avatarEmoji,
        muted: false,
        unread: 0,
        preview: 'Channel created',
        time: new Date().toLocaleTimeString(
          'en-GB',
          {
            hour: '2-digit',
            minute: '2-digit',
          }
        ),
      };

      setChannels(previous => [
        newChannel,
        ...previous,
      ]);

      return id;
    },
    [channelReady]
  );

  return (
    <ChannelContext.Provider
      value={{
        channels,
        posts,
        channelReady,
        markChannelRead,
        toggleChannelMute,
        togglePostLike,
        createChannel,
      }}
    >
      {children}
    </ChannelContext.Provider>
  );
}

export function useChannelData() {
  const context = useContext(ChannelContext);

  if (!context) {
    throw new Error(
      'useChannelData must be used inside ChannelProvider'
    );
  }

  return context;
}
