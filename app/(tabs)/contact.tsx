import { useState } from 'react';
import { Button, StyleSheet, TextInput } from 'react-native';
import { ThemedView } from '@/components/ThemedView';
import { ThemedText } from '@/components/ThemedText';

export default function ContactScreen() {
  const [message, setMessage] = useState('');

  const handleSend = () => {
    alert('Message sent!');
    setMessage('');
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Contact Me</ThemedText>
      <TextInput
        style={styles.input}
        placeholder="Write your message..."
        value={message}
        onChangeText={setMessage}
        multiline
      />
      <Button title="Send Message" onPress={handleSend} />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 12,
  },
  input: {
    borderColor: '#ccc',
    borderWidth: 1,
    padding: 12,
    borderRadius: 8,
    minHeight: 100,
    textAlignVertical: 'top',
  },
});
