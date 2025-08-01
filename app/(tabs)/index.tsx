import { ThemedView } from '@/components/ThemedView';
import { ThemedText } from '@/components/ThemedText';
import { HelloWave } from '@/components/HelloWave';
import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <Image
        source={require('@/assets/images/partial-react-logo.png')}
        style={styles.image}
      />
      <ThemedText className='text-red-400' type="title">Halo, Saya Noufal Zaidaan</ThemedText>
      <HelloWave />
      <ThemedText>
        A passionate software developer focused on building mobile and web experiences using React Native and modern web technologies.
      </ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    alignItems: 'center',
    gap: 12,
  },
  image: {
    width: 200,
    height: 120,
    resizeMode: 'contain',
  },
});
