
import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function ComingSoonScreen() {
  const { section } = useLocalSearchParams<{ section?: string }>();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {section || 'Next Screen'}
      </Text>

      <Text style={styles.subtitle}>
        This screen will be implemented in the next stage.
      </Text>

      <Pressable onPress={() => router.back()}>
        <Text style={styles.back}>Back to Chats</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#229ED9',
  },
  subtitle: {
    fontSize: 15,
    color: '#777777',
    textAlign: 'center',
    marginTop: 15,
  },
  back: {
    color: '#229ED9',
    fontSize: 17,
    marginTop: 30,
  },
});
