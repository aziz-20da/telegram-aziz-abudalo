
import AsyncStorage from '@react-native-async-storage/async-storage';

import React, {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useRef,
    useState,
} from 'react';

import {
    chats as initialChats,
    messages as initialMessages,
} from '../data/mockData';

import type { Chat, Message } from '../data/mockData';

// Unique storage key for Aziz's project
const STORAGE_KEY = '@telegram_aziz_abudalo_chats_v1';

type SavedData = {
  chats: Chat[];
  messages: Message[];
};

type ChatContextType = {
  chats: Chat[];
  messages: Message[];
  isLoaded: boolean;
  sendMessage: (chatId: string, text: string) => void;
  markChatRead: (chatId: string) => void;
  toggleChatMute: (chatId: string) => void;
};

const ChatContext = createContext<
  ChatContextType | undefined
>(undefined);

export function ChatProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [chats, setChats] = useState<Chat[]>(initialChats);

  const [messages, setMessages] =
    useState<Message[]>(initialMessages);

  const [isLoaded, setIsLoaded] = useState(false);

  // Keep storage writes in the correct order
  const saveQueue = useRef<Promise<void>>(Promise.resolve());

  // 1. Restore previously saved data
  useEffect(() => {
    let active = true;

    async function loadSavedData() {
      try {
        const stored = await AsyncStorage.getItem(
          STORAGE_KEY
        );

        if (stored !== null) {
          const parsed = JSON.parse(stored) as SavedData;

          if (
            Array.isArray(parsed.chats) &&
            Array.isArray(parsed.messages)
          ) {
            if (active) {
              setChats(parsed.chats);
              setMessages(parsed.messages);
            }
          } else {
            console.warn(
              'Saved chat data has an invalid format.'
            );
          }
        }
      } catch (error) {
        console.error(
          'Error loading saved chats:',
          error
        );
      } finally {
        if (active) {
          setIsLoaded(true);
        }
      }
    }

    loadSavedData();

    return () => {
      active = false;
    };
  }, []);

  // 2. Save every change after loading finishes
  useEffect(() => {
    if (!isLoaded) return;

    const data: SavedData = {
      chats,
      messages,
    };

    const jsonData = JSON.stringify(data);

    saveQueue.current = saveQueue.current
      .catch(() => {})
      .then(() =>
        AsyncStorage.setItem(STORAGE_KEY, jsonData)
      )
      .catch(error => {
        console.error(
          'Error saving chat data:',
          error
        );
      });
  }, [chats, messages, isLoaded]);

  // 3. Send a new message
  const sendMessage = useCallback(
    (chatId: string, text: string) => {
      if (!isLoaded) return;

      const cleanText = text.trim();

      if (!cleanText) return;

      const time = new Date().toLocaleTimeString(
        'en-GB',
        {
          hour: '2-digit',
          minute: '2-digit',
        }
      );

      const newMessage: Message = {
        id: `m-${Date.now()}-${Math.random()}`,
        chatId,
        text: cleanText,
        time,
        outgoing: true,
      };

      setMessages(previous => [
        ...previous,
        newMessage,
      ]);

      setChats(previous =>
        previous.map(chat =>
          chat.id === chatId
            ? {
                ...chat,
                preview: cleanText,
                time,
              }
            : chat
        )
      );
    },
    [isLoaded]
  );

  // 4. Mark the selected conversation as read
  const markChatRead = useCallback((chatId: string) => {
    setChats(previous => {
      const hasUnread = previous.some(
        chat =>
          chat.id === chatId &&
          chat.unread > 0
      );

      if (!hasUnread) return previous;

      return previous.map(chat =>
        chat.id === chatId
          ? {
              ...chat,
              unread: 0,
            }
          : chat
      );
    });
  }, []);

  // 5. Enable or disable chat notifications
  const toggleChatMute = useCallback((chatId: string) => {
    setChats(previous =>
      previous.map(chat =>
        chat.id === chatId
          ? {
              ...chat,
              muted: !chat.muted,
            }
          : chat
      )
    );
  }, []);

  return (
    <ChatContext.Provider
      value={{
        chats,
        messages,
        isLoaded,
        sendMessage,
        markChatRead,
        toggleChatMute,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChatData() {
  const context = useContext(ChatContext);

  if (!context) {
    throw new Error(
      'useChatData must be used inside ChatProvider'
    );
  }

  return context;
}
