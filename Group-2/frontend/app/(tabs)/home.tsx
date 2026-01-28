import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

const Home = () => {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2b2b2b" />

      {/* 🍽️ HERO SECTION */}
      <View style={styles.hero}>
        <Image
          source={{
            uri: 'https://cdn-icons-png.flaticon.com/512/706/706164.png',
          }}
          style={styles.image}
        />

        <Text style={styles.title}>Welcome to RecipeBook</Text>
        <Text style={styles.subtitle}>
          Discover delicious recipes{'\n'}from around the world
        </Text>
      </View>

      {/* 🔥 ACTION BUTTON */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push('/recipes')}
      >
        <Text style={styles.buttonText}>Explore Recipes</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default Home;


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2b2b2b',
    justifyContent: 'space-between',
    padding: 20,
  },
  hero: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 200,
    height: 200,
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: '#cccccc',
    textAlign: 'center',
    lineHeight: 22,
  },
  button: {
    backgroundColor: '#f49b33',
    paddingVertical: 16,
    borderRadius: 14,
    marginBottom: 30,
  },
  buttonText: {
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '700',
    color: '#000',
  },
});
