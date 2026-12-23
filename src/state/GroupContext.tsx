
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useRef,
    useState,
} from 'react';

const STORAGE_KEY = '@telegram_aziz_groups_v1';

export type Group = {
  id: string;
  name: string;
  description: string;
  memberIds: string[];
  avatarColor: string;
  avatarEmoji: string;
  preview: string;
  time: string;
  unread: number;
  muted: boolean;
  createdAt: string;
};

export type GroupMessage = {
  id: string;
  groupId: string;
  senderId: string;
  text: string;
  time: string;
  day: string;
};

type SavedGroups = {
  groups: Group[];
  messages: GroupMessage[];
};

type GroupContextType = {
  groups: Group[];
  groupMessages: GroupMessage[];
  groupReady: boolean;
  sendGroupMessage: (id: string, text: string) => void;
  markGroupRead: (id: string) => void;
  toggleGroupMute: (id: string) => void;
  createGroup: (
    name: string,
    description: string,
    memberIds: string[],
    avatarColor: string,
    avatarEmoji: string
  ) => string;
};

function dayKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

function currentTime() {
  return new Date().toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

const yesterday = new Date();
yesterday.setDate(yesterday.getDate() - 1);

const initialGroups: Group[] = [
  {
    id: 'g1',
    name: 'React Native Study Group',
    description:
      'A study group for React Native assignments, projects and discussions.',
    memberIds: ['c1', 'c2', 'c3'],
    avatarColor: '#6474CC',
    avatarEmoji: '💻',
    preview: 'Maya: Let us review the assignment.',
    time: '10:30',
    unread: 3,
    muted: false,
    createdAt: dayKey(yesterday),
  },
];

const initialMessages: GroupMessage[] = [
  {
    id: 'gm1',
    groupId: 'g1',
    senderId: 'c1',
    text: 'Welcome to our study group!',
    time: '18:20',
    day: dayKey(yesterday),
  },
  {
    id: 'gm2',
    groupId: 'g1',
    senderId: 'c2',
    text: 'We can work on the React Native project together.',
    time: '18:25',
    day: dayKey(yesterday),
  },
  {
    id: 'gm3',
    groupId: 'g1',
    senderId: 'me',
    text: 'Great idea! I will prepare the screens.',
    time: '09:45',
    day: dayKey(new Date()),
  },
  {
    id: 'gm4',
    groupId: 'g1',
    senderId: 'c3',
    text: 'Let us review the assignment.',
    time: '10:30',
    day: dayKey(new Date()),
  },
];

const GroupContext = createContext<
  GroupContextType | undefined
>(undefined);

export function GroupProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [groups, setGroups] = useState(initialGroups);

  const [groupMessages, setGroupMessages] =
    useState(initialMessages);

  const [groupReady, setGroupReady] = useState(false);

  const saveQueue = useRef<Promise<void>>(
    Promise.resolve()
  );

  // Restore saved groups when the app loads
  useEffect(() => {
    let active = true;

    async function loadGroups() {
      try {
        const stored = await AsyncStorage.getItem(
          STORAGE_KEY
        );

        if (stored) {
          const saved = JSON.parse(stored) as SavedGroups;

          if (
            Array.isArray(saved.groups) &&
            Array.isArray(saved.messages) &&
            active
          ) {
            setGroups(saved.groups);
            setGroupMessages(saved.messages);
          }
        }
      } catch (error) {
        console.error('Error loading groups:', error);
      } finally {
        if (active) {
          setGroupReady(true);
        }
      }
    }

    loadGroups();

    return () => {
      active = false;
    };
  }, []);

  // Save groups and messages after loading
  useEffect(() => {
    if (!groupReady) return;

    const json = JSON.stringify({
      groups,
      messages: groupMessages,
    });

    saveQueue.current = saveQueue.current
      .catch(() => {})
      .then(() =>
        AsyncStorage.setItem(STORAGE_KEY, json)
      )
      .catch(error =>
        console.error('Error saving groups:', error)
      );
  }, [groups, groupMessages, groupReady]);

  const sendGroupMessage = useCallback(
    (groupId: string, text: string) => {
      if (!groupReady) return;

      const cleanText = text.trim();
      if (!cleanText) return;

      const time = currentTime();

      const newMessage: GroupMessage = {
        id: `gm-${Date.now()}-${Math.random()}`,
        groupId,
        senderId: 'me',
        text: cleanText,
        time,
        day: dayKey(new Date()),
      };

      setGroupMessages(previous => [
        ...previous,
        newMessage,
      ]);

      setGroups(previous =>
        previous.map(group =>
          group.id === groupId
            ? {
                ...group,
                preview: `You: ${cleanText}`,
                time,
              }
            : group
        )
      );
    },
    [groupReady]
  );

  const markGroupRead = useCallback(
    (groupId: string) => {
      setGroups(previous => {
        if (
          !previous.some(
            group =>
              group.id === groupId &&
              group.unread > 0
          )
        ) {
          return previous;
        }

        return previous.map(group =>
          group.id === groupId
            ? { ...group, unread: 0 }
            : group
        );
      });
    },
    []
  );

  const toggleGroupMute = useCallback(
    (groupId: string) => {
      setGroups(previous =>
        previous.map(group =>
          group.id === groupId
            ? { ...group, muted: !group.muted }
            : group
        )
      );
    },
    []
  );

  const createGroup = useCallback(
    (
      name: string,
      description: string,
      memberIds: string[],
      avatarColor: string,
      avatarEmoji: string
    ) => {
      if (!groupReady) return '';

      const id = `g-${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 8)}`;

      const newGroup: Group = {
        id,
        name: name.trim(),
        description: description.trim(),
        memberIds: [...new Set(memberIds)],
        avatarColor,
        avatarEmoji,
        preview: 'Group created',
        time: currentTime(),
        unread: 0,
        muted: false,
        createdAt: dayKey(new Date()),
      };

      setGroups(previous => [
        newGroup,
        ...previous,
      ]);

      return id;
    },
    [groupReady]
  );

  return (
    <GroupContext.Provider
      value={{
        groups,
        groupMessages,
        groupReady,
        sendGroupMessage,
        markGroupRead,
        toggleGroupMute,
        createGroup,
      }}
    >
      {children}
    </GroupContext.Provider>
  );
}

export function useGroupData() {
  const context = useContext(GroupContext);

  if (!context) {
    throw new Error(
      'useGroupData must be used inside GroupProvider'
    );
  }

  return context;
}
