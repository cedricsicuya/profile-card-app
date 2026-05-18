import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.screen}>
      
      <Image
        source={require('../../assets/images/492491592_10213480768329073_5398894683562622652_n.jpg')}
        style={styles.photo}
      />

      <Text style={styles.name}>Cedric Sicuya</Text>

      <Text style={styles.course}>MMA Student - CS126-1L</Text>

      <Text style={styles.bio}>
        I am a multimedia arts student who enjoys graphic design,
        creativity, and learning new skills.
      </Text>

    </View>
  );
}

// I changed the profile screen by adding my photo, name, course, bio, and styles. 05/18/2026

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
    padding: 20,
  },

  photo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
  },

  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 6,
  },

  course: {
    fontSize: 16,
    color: '#777',
    marginBottom: 12,
  },

  bio: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
    width: 260,
  },
});