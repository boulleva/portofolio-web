import { ThemedView } from '@/components/ThemedView';
import { ThemedText } from '@/components/ThemedText';

export default function ProjectsScreen() {
  return (
    <ThemedView style={{ padding: 20, gap: 12 }}>
      <ThemedText type="title">My Projects</ThemedText>
      <ThemedText>
        • 🌐 Portfolio Website – Built with React Native Web, deployed on Vercel{'\n'}
        • 📱 E-Commerce Mobile App – Expo, Firebase, Stripe integration{'\n'}
        • 📊 Dashboard UI – Built with Next.js + Tailwind + Recharts
      </ThemedText>
    </ThemedView>
  );
}
