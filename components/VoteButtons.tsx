import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Vote } from '../types';

interface VoteButtonsProps {
  onVote: (vote: Vote) => void;
}

const VoteButtons: React.FC<VoteButtonsProps> = ({ onVote }) => {
  const handleNichePress = () => {
    onVote('niche');
  };

  const handleMainstreamPress = () => {
    onVote('mainstream');
  };


  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.button, styles.nicheButton]}
        onPress={handleNichePress}
        activeOpacity={0.8}
        accessibilityLabel="Vote Niche"
        accessibilityRole="button"
      >
        <Text style={styles.buttonText}>NICHE</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.mainstreamButton]}
        onPress={handleMainstreamPress}
        activeOpacity={0.8}
        accessibilityLabel="Vote Mainstream"
        accessibilityRole="button"
      >
        <Text style={styles.buttonText}>MAINSTREAM</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 120,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    zIndex: 10,
  },
  button: {
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 30,
    minWidth: 140,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  nicheButton: {
    backgroundColor: '#00BFA6',
  },
  mainstreamButton: {
    backgroundColor: '#FF3366',
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
});

export default VoteButtons;

