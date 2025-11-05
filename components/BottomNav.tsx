import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const BottomNav: React.FC = () => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const handleHomePress = () => {
    navigation.navigate('Feed' as never);
  };

  const handlePostPress = () => {
    navigation.navigate('PostDetails' as never);
  };

  const handleProfilePress = () => {
    navigation.navigate('Profile' as never);
  };

  return (
    <View style={[styles.container, { paddingBottom: Math.max(insets.bottom, 20) }]}>
      <TouchableOpacity
        style={styles.navItem}
        onPress={handleHomePress}
        accessibilityLabel="Home Feed"
        accessibilityRole="button"
      >
        <Text style={styles.navText}>Home</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.navItem}
        onPress={handlePostPress}
        accessibilityLabel="Post Details"
        accessibilityRole="button"
      >
        <Text style={styles.navText}>Post</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.navItem}
        onPress={handleProfilePress}
        accessibilityLabel="Profile"
        accessibilityRole="button"
      >
        <Text style={styles.navText}>Profile</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: '#000',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
  },
  navText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '500',
  },
});

export default BottomNav;

