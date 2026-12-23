
import { Stack } from 'expo-router';

import { AppearanceProvider } from '../state/AppearanceContext';
import { ChannelProvider } from '../state/ChannelContext';
import { ChatProvider } from '../state/ChatContext';
import { GroupProvider } from '../state/GroupContext';

export default function RootLayout() {
  return (
    <ChatProvider>
      <GroupProvider>
        <ChannelProvider>
          <AppearanceProvider>
            <Stack
              screenOptions={{
                headerShown: false,
              }}
            />
          </AppearanceProvider>
        </ChannelProvider>
      </GroupProvider>
    </ChatProvider>
  );
}
