import { useState } from "react";
import { View, Text, TextInput, Button, FlatList, StyleSheet } from "react-native";

export default function ChatApp() {
  const [msg, setMsg] = useState("");
  const [messages, setMessages] = useState<{ id: string; text: string }[]>([]);

  const sendMsg = () => {
    if (!msg) return;
    setMessages([...messages, { id: Date.now().toString(), text: msg }]);
    setMsg("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>💬 Chat (UI Only)</Text>
      <FlatList
        style={{ flex: 1 }}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Text style={styles.message}>{item.text}</Text>}
      />
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Type a message..."
          value={msg}
          onChangeText={setMsg}
        />
        <Button title="Send" onPress={sendMsg} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: "#fff" },
  title: { fontSize: 22, textAlign: "center", marginBottom: 10 },
  message: {
    padding: 10,
    marginVertical: 4,
    backgroundColor: "#e0f7fa",
    borderRadius: 8,
  },
  inputRow: { flexDirection: "row", alignItems: "center" },
  input: {
    flex: 1,
    borderWidth: 1,
    padding: 10,
    marginRight: 10,
    borderRadius: 6,
  },
});
