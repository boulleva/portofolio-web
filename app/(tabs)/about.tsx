import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

export default function AboutScreen() {
  return (
    <ThemedView style={{ padding: 20, gap: 12 }}>
      <ThemedText type="title">About Me</ThemedText>
      <ThemedText>
        I'm a React Native developer with 3+ years of experience building apps for Android, iOS, and Web. I enjoy learning new tech, writing clean code, and turning designs into functional user interfaces.
      </ThemedText>
      <ThemedText>
        Skills:{'\n'}
        - React Native{'\n'}
        - TypeScript & JavaScript{'\n'}
        - Firebase, Supabase, REST API{'\n'}
        - Expo Web & Deployment
      </ThemedText>
    </ThemedView>
  );
}
