import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ActivityIndicator,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getToken, removeToken } from '../../utils/storage';
import { useRouter } from 'expo-router';
import { useFavorites } from '../../context/favoritesContext';

const mockProfile = {
  firstName: 'Emily',
  lastName: 'Johnson',
  username: 'emilyRecipe',
  bio: 'Food lover | Home Cook 🥘',
  image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
  createdRecipes: [],
};

const Profile = () => {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { favorites } = useFavorites();

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = await getToken('token');

      // If no token, or API fails, we fall back to mock data for demo purposes
      if (!token) {
        console.log('❌ No token found, checking API...');
      }

      const response = await fetch(
        'http://localhost:5001/api/users/profile',
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const json = await response.json();
      console.log('PROFILE RESPONSE 👉', json);

      if (json.success) {
        setProfile(json.data);
      } else {
        console.log('API ERROR:', json.message, 'Using Mock Data');
        setProfile(mockProfile);
      }
    } catch (error) {
      console.log('Profile fetch error ❌', error, 'Using Mock Data');
      setProfile(mockProfile);
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    await removeToken('token');
    router.replace('/signin');
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator size="large" color="#f49b33" />
      </SafeAreaView>
    );
  }

  if (!profile) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.error}>Unable to load profile</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2b2b2b" />

      <View style={styles.card}>
        <Image source={{ uri: profile.image }} style={styles.avatar} />

        <Text style={styles.name}>
          {profile.firstName} {profile.lastName}
        </Text>
        <Text style={styles.username}>@{profile.username}</Text>

        <Text style={styles.bio}>
          {profile.bio || 'No bio available'}
        </Text>

        <TouchableOpacity style={styles.editBtn}>
          <Text style={styles.editText}>Edit Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.stats}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>
            {favorites.length}
          </Text>
          <Text style={styles.statLabel}>Favorites</Text>
        </View>

        <View style={styles.statBox}>
          <Text style={styles.statNumber}>
            {profile.createdRecipes?.length || 0}
          </Text>
          <Text style={styles.statLabel}>Recipes</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Profile;


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2b2b2b',
    padding: 16,
  },
  error: {
    color: '#fff',
    textAlign: 'center',
    marginTop: 50,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    elevation: 6,
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    marginBottom: 12,
    borderWidth: 3,
    borderColor: '#f49b33',
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    color: '#222',
  },
  username: {
    fontSize: 14,
    color: '#777',
    marginBottom: 8,
  },
  bio: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
    marginVertical: 10,
  },
  editBtn: {
    marginTop: 12,
    backgroundColor: '#f49b33',
    paddingVertical: 10,
    paddingHorizontal: 22,
    borderRadius: 20,
  },
  editText: {
    fontWeight: '700',
    color: '#000',
  },
  logoutBtn: {
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#f49b33',
    paddingVertical: 8,
    paddingHorizontal: 22,
    borderRadius: 20,
  },
  logoutText: {
    fontWeight: '700',
    color: '#f49b33',
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  statBox: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    paddingVertical: 16,
    width: '40%',
    alignItems: 'center',
    elevation: 4,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: '#222',
  },
  statLabel: {
    fontSize: 14,
    color: '#777',
  },
});
