
export type Chat = {
  id: string;
  name: string;
  username: string;
  avatarColor: string;
  preview: string;
  time: string;
  unread: number;
  pinned: boolean;
  muted: boolean;
};

export type Message = {
  id: string;
  chatId: string;
  text: string;
  time: string;
  outgoing: boolean;
};

export const chats: Chat[] = [
  {
    id: 'c1',
    name: 'Lina Hassan',
    username: '@lina_h',
    avatarColor: '#EF798A',
    preview: 'See you at university!',
    time: '10:30',
    unread: 2,
    pinned: true,
    muted: false,
  },
  {
    id: 'c2',
    name: 'Omar Khaled',
    username: '@omar_k',
    avatarColor: '#6495ED',
    preview: 'Did you finish the project?',
    time: '09:15',
    unread: 0,
    pinned: false,
    muted: false,
  },
  {
    id: 'c3',
    name: 'Maya Saleh',
    username: '@maya_s',
    avatarColor: '#8E80D6',
    preview: 'Thank you for the notes!',
    time: 'Yesterday',
    unread: 0,
    pinned: false,
    muted: true,
  },
  {
    id: 'c4',
    name: 'Rami Nasser',
    username: '@rami_n',
    avatarColor: '#E7A34E',
    preview: 'Let us review React Native.',
    time: 'Monday',
    unread: 1,
    pinned: false,
    muted: false,
  },
];

export const messages: Message[] = [
  {
    id: 'm1',
    chatId: 'c1',
    text: 'Are you coming to university?',
    time: '10:20',
    outgoing: false,
  },
  {
    id: 'm2',
    chatId: 'c1',
    text: 'Yes, see you soon!',
    time: '10:25',
    outgoing: true,
  },
  {
    id: 'm3',
    chatId: 'c1',
    text: 'See you at university!',
    time: '10:30',
    outgoing: false,
  },
  {
    id: 'm4',
    chatId: 'c2',
    text: 'Did you finish the project?',
    time: '09:15',
    outgoing: false,
  },
  {
    id: 'm5',
    chatId: 'c3',
    text: 'Thank you for the notes!',
    time: '18:40',
    outgoing: false,
  },
  {
    id: 'm6',
    chatId: 'c4',
    text: 'Let us review React Native.',
    time: '14:10',
    outgoing: false,
  },
];
