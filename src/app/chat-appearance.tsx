
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import {
    ActivityIndicator,
    Pressable,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import {
    ACCENT_COLORS,
    useAppearance,
} from '../state/AppearanceContext';

export default function ChatAppearanceScreen() {
  const {
    appearance,
    appearanceReady,
    setTheme,
    setAccent,
    setFontSize,
    resetAppearance,
  } = useAppearance();

  const { theme, accent, fontSize } = appearance;

  const dark = theme === 'dark';

  const background = dark ? '#101820' : '#F2F5F7';
  const card = dark ? '#1B2935' : '#FFFFFF';
  const primary = dark ? '#FFFFFF' : '#252525';
  const secondary = dark ? '#A3B1BB' : '#82939E';
  const border = dark ? '#30404C' : '#E3EAEE';

  const incoming = dark ? '#263745' : '#FFFFFF';
  const previewBackground =
    dark ? '#142330' : '#DFEAF0';

  if (!appearanceReady) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator
          color="#229ED9"
          size="large"
        />
      </View>
    );
  }

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: background },
      ]}
      edges={['top', 'bottom']}
    >
      <StatusBar
        barStyle={
          dark ? 'light-content' : 'dark-content'
        }
      />

      {/* Header */}
      <View
        style={[
          styles.header,
          { backgroundColor: accent },
        ]}
      >
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Back to settings"
        >
          <Ionicons
            name="arrow-back"
            size={26}
            color="#FFFFFF"
          />
        </Pressable>

        <Text style={styles.headerTitle}>
          Chat Appearance
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Theme */}
        <Text
          style={[
            styles.sectionTitle,
            { color: secondary },
          ]}
        >
          COLOR THEME
        </Text>

        <View style={styles.themeRow}>
          <Pressable
            style={[
              styles.themeChoice,
              {
                backgroundColor: card,
                borderColor:
                  !dark ? accent : border,
              },
            ]}
            onPress={() => setTheme('light')}
            accessibilityRole="radio"
            accessibilityState={{
              checked: !dark,
            }}
            accessibilityLabel="Light theme"
          >
            <Ionicons
              name="sunny-outline"
              size={28}
              color={!dark ? accent : secondary}
            />

            <Text
              style={[
                styles.themeText,
                { color: primary },
              ]}
            >
              Light
            </Text>

            {!dark && (
              <Ionicons
                name="checkmark-circle"
                size={20}
                color={accent}
              />
            )}
          </Pressable>

          <Pressable
            style={[
              styles.themeChoice,
              {
                backgroundColor: card,
                borderColor:
                  dark ? accent : border,
              },
            ]}
            onPress={() => setTheme('dark')}
            accessibilityRole="radio"
            accessibilityState={{
              checked: dark,
            }}
            accessibilityLabel="Dark theme"
          >
            <Ionicons
              name="moon-outline"
              size={28}
              color={dark ? accent : secondary}
            />

            <Text
              style={[
                styles.themeText,
                { color: primary },
              ]}
            >
              Dark
            </Text>

            {dark && (
              <Ionicons
                name="checkmark-circle"
                size={20}
                color={accent}
              />
            )}
          </Pressable>
        </View>

        {/* Accent colors */}
        <Text
          style={[
            styles.sectionTitle,
            { color: secondary },
          ]}
        >
          ACCENT COLOR
        </Text>

        <View
          style={[
            styles.colorsCard,
            { backgroundColor: card },
          ]}
        >
          <View style={styles.colorsRow}>
            {ACCENT_COLORS.map(option => {
              const selected =
                accent === option.color;

              return (
                <Pressable
                  key={option.color}
                  onPress={() =>
                    setAccent(option.color)
                  }
                  style={[
                    styles.colorOption,
                    {
                      backgroundColor: option.color,
                    },
                    selected && styles.selectedColor,
                  ]}
                  accessibilityRole="radio"
                  accessibilityState={{
                    checked: selected,
                  }}
                  accessibilityLabel={option.name}
                >
                  {selected && (
                    <Ionicons
                      name="checkmark"
                      size={25}
                      color="#FFFFFF"
                    />
                  )}
                </Pressable>
              );
            })}
          </View>

          <Text
            style={[
              styles.selectedColorText,
              { color: secondary },
            ]}
          >
            {
              ACCENT_COLORS.find(
                option => option.color === accent
              )?.name
            }
          </Text>
        </View>

        {/* Font size */}
        <Text
          style={[
            styles.sectionTitle,
            { color: secondary },
          ]}
        >
          MESSAGE TEXT SIZE
        </Text>

        <View
          style={[
            styles.fontCard,
            { backgroundColor: card },
          ]}
        >
          <Pressable
            style={[
              styles.fontButton,
              { borderColor: border },
              fontSize <= 13 && styles.disabled,
            ]}
            onPress={() =>
              setFontSize(fontSize - 1)
            }
            disabled={fontSize <= 13}
            accessibilityRole="button"
            accessibilityLabel="Decrease font size"
          >
            <Text
              style={[
                styles.smallA,
                { color: primary },
              ]}
            >
              A-
            </Text>
          </Pressable>

          <View style={styles.fontValue}>
            <Text
              style={[
                styles.fontNumber,
                { color: accent },
              ]}
            >
              {fontSize}
            </Text>

            <Text
              style={[
                styles.fontUnit,
                { color: secondary },
              ]}
            >
              px
            </Text>
          </View>

          <Pressable
            style={[
              styles.fontButton,
              { borderColor: border },
              fontSize >= 22 && styles.disabled,
            ]}
            onPress={() =>
              setFontSize(fontSize + 1)
            }
            disabled={fontSize >= 22}
            accessibilityRole="button"
            accessibilityLabel="Increase font size"
          >
            <Text
              style={[
                styles.largeA,
                { color: primary },
              ]}
            >
              A+
            </Text>
          </Pressable>
        </View>

        {/* Live chat preview */}
        <Text
          style={[
            styles.sectionTitle,
            { color: secondary },
          ]}
        >
          LIVE PREVIEW
        </Text>

        <View
          style={[
            styles.previewCard,
            { backgroundColor: previewBackground },
          ]}
        >
          {/* Mini chat header */}
          <View
            style={[
              styles.previewHeader,
              { backgroundColor: accent },
            ]}
          >
            <View style={styles.previewAvatar}>
              <Text style={styles.previewInitial}>
                L
              </Text>
            </View>

            <View>
              <Text style={styles.previewName}>
                Lina Hassan
              </Text>

              <Text style={styles.previewStatus}>
                online
              </Text>
            </View>
          </View>

          <Text
            style={[
              styles.previewDate,
              { color: secondary },
            ]}
          >
            Today
          </Text>

          {/* Received message */}
          <View
            style={[
              styles.incomingBubble,
              { backgroundColor: incoming },
            ]}
          >
            <Text
              style={[
                styles.messageText,
                {
                  color: primary,
                  fontSize,
                  lineHeight: fontSize + 6,
                },
              ]}
            >
              Hey! How is your project going?
            </Text>

            <Text
              style={[
                styles.messageTime,
                { color: secondary },
              ]}
            >
              10:20
            </Text>
          </View>

          {/* Sent message */}
          <View
            style={[
              styles.outgoingBubble,
              { backgroundColor: accent },
            ]}
          >
            <Text
              style={[
                styles.messageText,
                {
                  color: '#FFFFFF',
                  fontSize,
                  lineHeight: fontSize + 6,
                },
              ]}
            >
              It's going great! Almost finished.
            </Text>

            <View style={styles.outgoingFooter}>
              <Text style={styles.sentTime}>
                10:21
              </Text>

              <Ionicons
                name="checkmark-done"
                size={16}
                color="#FFFFFF"
              />
            </View>
          </View>

          {/* Fake composer for preview */}
          <View
            style={[
              styles.previewComposer,
              { backgroundColor: card },
            ]}
          >
            <Text
              style={[
                styles.composerPlaceholder,
                { color: secondary },
              ]}
            >
              Message
            </Text>

            <Ionicons
              name="send"
              size={22}
              color={accent}
            />
          </View>
        </View>

        <Text
          style={[
            styles.previewHint,
            { color: secondary },
          ]}
        >
          Changes appear instantly in this preview.
          Your preferences are saved on this device.
        </Text>

        {/* Reset */}
        <Pressable
          style={[
            styles.resetButton,
            { borderColor: accent },
          ]}
          onPress={resetAppearance}
          accessibilityRole="button"
        >
          <Ionicons
            name="refresh-outline"
            size={20}
            color={accent}
          />

          <Text
            style={[
              styles.resetText,
              { color: accent },
            ]}
          >
            Restore Default Appearance
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    height: 62,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    gap: 20,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '700',
  },
  content: {
    paddingBottom: 35,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    marginTop: 23,
    marginBottom: 12,
    marginHorizontal: 18,
  },
  themeRow: {
    flexDirection: 'row',
    paddingHorizontal: 17,
    gap: 12,
  },
  themeChoice: {
    flex: 1,
    borderWidth: 2,
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: 'center',
    gap: 8,
    minHeight: 120,
  },
  themeText: {
    fontSize: 16,
    fontWeight: '700',
  },
  colorsCard: {
    padding: 18,
  },
  colorsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  colorOption: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedColor: {
    borderWidth: 3,
    borderColor: '#FFFFFF',
    elevation: 3,
  },
  selectedColorText: {
    marginTop: 15,
    fontSize: 13,
    textAlign: 'center',
  },
  fontCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingVertical: 18,
  },
  fontButton: {
    width: 62,
    height: 50,
    borderWidth: 1,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  smallA: {
    fontSize: 18,
    fontWeight: '700',
  },
  largeA: {
    fontSize: 22,
    fontWeight: '700',
  },
  fontValue: {
    alignItems: 'center',
    gap: 3,
  },
  fontNumber: {
    fontSize: 25,
    fontWeight: '700',
  },
  fontUnit: {
    fontSize: 12,
  },
  disabled: {
    opacity: 0.35,
  },
  previewCard: {
    marginHorizontal: 15,
    borderRadius: 15,
    overflow: 'hidden',
    paddingBottom: 12,
  },
  previewHeader: {
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    gap: 11,
  },
  previewAvatar: {
    width: 41,
    height: 41,
    borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewInitial: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
  },
  previewName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  previewStatus: {
    color: '#E5F5FC',
    fontSize: 12,
    marginTop: 3,
  },
  previewDate: {
    textAlign: 'center',
    fontSize: 12,
    marginVertical: 15,
  },
  incomingBubble: {
    alignSelf: 'flex-start',
    maxWidth: '82%',
    padding: 12,
    marginLeft: 12,
    marginBottom: 13,
    borderRadius: 13,
    borderBottomLeftRadius: 3,
  },
  outgoingBubble: {
    alignSelf: 'flex-end',
    maxWidth: '82%',
    padding: 12,
    marginRight: 12,
    marginBottom: 18,
    borderRadius: 13,
    borderBottomRightRadius: 3,
  },
  messageText: {
    fontSize: 16,
  },
  messageTime: {
    fontSize: 11,
    textAlign: 'right',
    marginTop: 5,
  },
  outgoingFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 5,
    alignItems: 'center',
    marginTop: 6,
  },
  sentTime: {
    color: '#FFFFFF',
    fontSize: 11,
  },
  previewComposer: {
    marginHorizontal: 12,
    paddingHorizontal: 16,
    paddingVertical: 13,
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  composerPlaceholder: {
    fontSize: 15,
  },
  previewHint: {
    fontSize: 12,
    lineHeight: 19,
    textAlign: 'center',
    marginHorizontal: 23,
    marginTop: 12,
  },
  resetButton: {
    borderWidth: 1.5,
    marginHorizontal: 18,
    marginTop: 25,
    minHeight: 50,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  resetText: {
    fontSize: 14,
    fontWeight: '700',
  },
});
