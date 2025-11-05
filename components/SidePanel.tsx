import React, { useState } from 'react';
import { View, TouchableOpacity, Text, StyleSheet, ScrollView } from 'react-native';
import { Video, Vote, Comment } from '../types';

interface SidePanelProps {
  video: Video;
  onVote: (vote: Vote) => void;
  userVote?: Vote;
}

const SidePanel: React.FC<SidePanelProps> = ({ video, onVote, userVote }) => {
  const [showComments, setShowComments] = useState(false);

  const handleNichePress = () => {
    onVote('niche');
  };

  const handleMainstreamPress = () => {
    onVote('mainstream');
  };

  const handleCommentsPress = () => {
    setShowComments(!showComments);
  };

  const formatCount = (count: number): string => {
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  return (
    <>
      <View style={styles.container}>
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleNichePress}
            accessibilityLabel="Vote Niche"
            accessibilityRole="button"
          >
            <View style={[styles.voteButton, styles.nicheButton, userVote === 'niche' && styles.activeVote]}>
              <Text style={styles.voteButtonText}>NICHE</Text>
            </View>
            <Text style={styles.actionText}>{formatCount(video.nicheVotes)}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleMainstreamPress}
            accessibilityLabel="Vote Mainstream"
            accessibilityRole="button"
          >
            <View style={[styles.voteButton, styles.mainstreamButton, userVote === 'mainstream' && styles.activeVote]}>
              <Text style={styles.voteButtonText}>MAINSTREAM</Text>
            </View>
            <Text style={styles.actionText}>{formatCount(video.mainstreamVotes)}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleCommentsPress}
            accessibilityLabel="View Comments"
            accessibilityRole="button"
          >
            <View style={styles.commentIcon}>
              <Text style={styles.commentIconText}>💬</Text>
            </View>
            <Text style={styles.actionText}>{video.comments.length}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {showComments && (
        <View style={styles.commentsContainer}>
          <View style={styles.commentsHeader}>
            <Text style={styles.commentsTitle}>Comments</Text>
            <TouchableOpacity onPress={handleCommentsPress}>
              <Text style={styles.closeButton}>✕</Text>
            </TouchableOpacity>
          </View>
          <ScrollView style={styles.commentsList}>
            {video.comments.map((comment) => (
              <View key={comment.id} style={styles.commentItem}>
                <Text style={styles.commentUsername}>{comment.username}</Text>
                <Text style={styles.commentText}>{comment.text}</Text>
                <Text style={styles.commentTimestamp}>{comment.timestamp}</Text>
              </View>
            ))}
          </ScrollView>
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    right: 12,
    bottom: 100,
    zIndex: 10,
  },
  actions: {
    alignItems: 'center',
    gap: 20,
  },
  actionButton: {
    alignItems: 'center',
  },
  voteButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
    minWidth: 110,
  },
  nicheButton: {
    backgroundColor: '#00BFA6',
  },
  mainstreamButton: {
    backgroundColor: '#FF3366',
  },
  activeVote: {
    borderWidth: 3,
    borderColor: '#FFF',
  },
  voteButtonText: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  commentIcon: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  commentIconText: {
    fontSize: 32,
  },
  actionText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  commentsContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '50%',
    backgroundColor: '#1C1C1E',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    zIndex: 20,
  },
  commentsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  commentsTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '600',
  },
  closeButton: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: '300',
  },
  commentsList: {
    flex: 1,
    padding: 16,
  },
  commentItem: {
    marginBottom: 16,
  },
  commentUsername: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  commentText: {
    color: '#FFF',
    fontSize: 14,
    marginBottom: 4,
  },
  commentTimestamp: {
    color: '#999',
    fontSize: 12,
  },
});

export default SidePanel;

