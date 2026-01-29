import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  ActivityIndicator,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Entypo from '@expo/vector-icons/Entypo';
import { useFavorites } from '../../context/favoritesContext';

const Recipes = () => {
  const [recipes, setRecipes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { favorites, addToFavorites, removeFromFavorites } = useFavorites();

  useEffect(() => {
    fetchRecipes();
  }, []);

  const fetchRecipes = async () => {
    try {
      const response = await fetch('http://localhost:5001/api/recipes');
      const json = await response.json();
      setRecipes(json.data.recipes);
    } catch (error) {
      console.log('Error fetching recipes', error);
    } finally {
      setLoading(false);
    }
  };

  // ❤️ ADD / REMOVE FAVORITE (Via Context)
  const toggleFavorite = (recipe: any) => {
    const isFavorite = favorites.some((item) => item._id === recipe._id);
    if (isFavorite) {
      removeFromFavorites(recipe._id);
    } else {
      addToFavorites(recipe);
    }
  };

  const renderItem = ({ item }: any) => {
    const isFavorite = favorites.some((fav) => fav._id === item._id);

    return (
      <View style={styles.card}>
        <Image source={{ uri: item.image }} style={styles.image} />

        {/* ❤️ HEART */}
        <TouchableOpacity
          style={styles.heart}
          onPress={() => toggleFavorite(item)}
        >
          <Entypo
            name={isFavorite ? 'heart' : 'heart-outlined'}
            size={24}
            color={isFavorite ? 'red' : 'black'}
          />
        </TouchableOpacity>

        <View style={styles.info}>
          <Text style={styles.name}>{item.name}</Text>

          <View style={styles.row}>
            <Text style={styles.cuisine}>{item.cuisine}</Text>
            <Text style={styles.rating}>⭐ {item.rating}</Text>
          </View>
        </View>
      </View>
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator size="large" color="#f49b33" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2b2b2b" />

      <Text style={styles.heading}>All Dishes 🍽️</Text>

      <FlatList
        data={recipes}
        keyExtractor={(item) => item._id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

export default Recipes;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2b2b2b',
    padding: 16,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
  },

  /* 🔥 LIGHT CARD */
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  image: {
    width: '100%',
    height: 180,
  },
  info: {
    padding: 14,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#222',
    marginBottom: 6,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cuisine: {
    fontSize: 14,
    color: '#666',
  },
  rating: {
    fontSize: 14,
    color: '#f49b33',
    fontWeight: '700',
  },
  heart: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: '#fff',
    padding: 6,
    borderRadius: 20,
    elevation: 4,
  }
});

