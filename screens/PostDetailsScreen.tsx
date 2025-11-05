import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import BottomNav from '../components/BottomNav';

const PostDetailsScreen: React.FC = () => {
  // Mock data for visualization
  const nicheVotes = 65;
  const mainstreamVotes = 35;
  const totalVotes = nicheVotes + mainstreamVotes;
  const nichePercentage = (nicheVotes / totalVotes) * 100;
  const mainstreamPercentage = (mainstreamVotes / totalVotes) * 100;

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Video Title Example</Text>
          <Text style={styles.uploader}>by UploaderName</Text>
        </View>

        <View style={styles.statsContainer}>
          <Text style={styles.statsLabel}>Vote Distribution</Text>
          <View style={styles.barContainer}>
            <View style={styles.barBackground}>
              <View style={[styles.barSegment, styles.nicheBar, { width: `${nichePercentage}%` }]} />
              <View style={[styles.barSegment, styles.mainstreamBar, { width: `${mainstreamPercentage}%` }]} />
            </View>
          </View>
          <View style={styles.legend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendColor, styles.nicheColor]} />
              <Text style={styles.legendText}>Niche: {nichePercentage.toFixed(0)}%</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendColor, styles.mainstreamColor]} />
              <Text style={styles.legendText}>Mainstream: {mainstreamPercentage.toFixed(0)}%</Text>
            </View>
          </View>
        </View>
      </View>
      <BottomNav />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  content: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
  },
  header: {
    marginBottom: 40,
  },
  title: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
  },
  uploader: {
    color: '#999',
    fontSize: 16,
  },
  statsContainer: {
    marginTop: 20,
  },
  statsLabel: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 20,
  },
  barContainer: {
    marginVertical: 20,
  },
  barBackground: {
    height: 40,
    flexDirection: 'row',
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#222',
  },
  barSegment: {
    height: '100%',
  },
  nicheBar: {
    backgroundColor: '#00BFA6',
  },
  mainstreamBar: {
    backgroundColor: '#FF3366',
  },
  legend: {
    marginTop: 20,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  legendColor: {
    width: 20,
    height: 20,
    borderRadius: 4,
    marginRight: 12,
  },
  nicheColor: {
    backgroundColor: '#00BFA6',
  },
  mainstreamColor: {
    backgroundColor: '#FF3366',
  },
  legendText: {
    color: '#FFF',
    fontSize: 16,
  },
});

export default PostDetailsScreen;

