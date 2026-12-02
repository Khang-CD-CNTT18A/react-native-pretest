
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function App() {
  const [text, setText] = useState('');
  const [result, setResult] = useState('Chưa lưu nội dung');

  const save = () => {
    const value = text.trim();
    if (value) setResult('Nội dung đã lưu: ' + value);
  };

  const clear = () => {
    setText('');
    setResult('Chưa lưu nội dung');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ghi nhớ nhanh</Text>

      <TextInput
        style={styles.input}
        placeholder="Nhập nội dung..."
        value={text}
        onChangeText={setText}
      />

      <Button title="Lưu" onPress={save} />
      <Button title="Xóa" color="red" onPress={clear} />

      <Text style={styles.result}>{result}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#f2f2f2',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    marginBottom: 15,
  },
  result: {
    fontSize: 18,
    marginTop: 20,
  },
});
