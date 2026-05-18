import React, { useState } from 'react';
import { Button, Image, StyleSheet, Text, TextInput, View } from 'react-native';

export default function HomeScreen() {
  const [name, setName] = useState('');
  const [count, setCount] = useState(0);

  const message =
    count > 0
      ? `${name || 'Guest'}, you tapped ${count} times!`
      : 'Tap the + button to start!';

  return (
    <View style={styles.screen}>
      <Image
        source={require('../../assets/images/492491592_10213480768329073_5398894683562622652_n.jpg')}
        style={styles.photo}
      />

      <TextInput
        placeholder="Enter your name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <Text style={styles.name}>
        {name === '' ? 'Please enter your name' : `Hello, ${name}!`}
      </Text>

      <Text style={styles.bio}>{message}</Text>

      {count >= 5 && (
        <Text style={styles.dynamicMessage}>
          Wow, you tapped many times!
        </Text>
      )}

      <View style={styles.buttonBox}>
        <Button title="+" onPress={() => setCount(count + 1)} />
        <Button title="-" onPress={() => setCount(count - 1)} />
        <Button title="RESET" onPress={() => setCount(0)} />
      </View>
    </View>
  );
}

// I updated my profile card by adding name input, greeting message, counter buttons, dynamic messages, and useState. 05/18/2026

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f2f2f2',
    padding: 20,
  },

  photo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    width: '80%',
    padding: 10,
    marginBottom: 15,
    backgroundColor: 'white',
  },

  name: {
    fontSize: 18,
    marginBottom: 10,
  },

  bio: {
    fontSize: 16,
    marginBottom: 10,
    textAlign: 'center',
  },

  dynamicMessage: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  buttonBox: {
    width: '60%',
    gap: 10,
  },
});