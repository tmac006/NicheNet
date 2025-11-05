import React, { useState, useRef, useCallback } from 'react';
import { View, FlatList, StyleSheet, Dimensions } from 'react-native';
import { Video as VideoType, VoteRecord, Vote } from '../types';
import VideoCard from '../components/VideoCard';
import SidePanel from '../components/SidePanel';
import BottomNav from '../components/BottomNav';
import { mockVideos as initialVideos } from '../utils/mockData';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

const FeedScreen: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [votes, setVotes] = useState<VoteRecord[]>([]);
  const [videos, setVideos] = useState<VideoType[]>(initialVideos);
  const flatListRef = useRef<FlatList>(null);

  const handleVote = useCallback((vote: Vote) => {
    const currentVideo = videos[currentIndex];
    
    setVotes((prevVotes) => {
      const existingVote = prevVotes.find((v) => v.videoId === currentVideo.id);
      const filtered = prevVotes.filter((v) => v.videoId !== currentVideo.id);
      
      setVideos((prevVideos) => {
        const updatedVideos = [...prevVideos];
        const video = updatedVideos[currentIndex];
        
        if (existingVote) {
          if (existingVote.vote === 'niche') {
            video.nicheVotes = Math.max(0, video.nicheVotes - 1);
          } else {
            video.mainstreamVotes = Math.max(0, video.mainstreamVotes - 1);
          }
        }
        
        if (vote === 'niche') {
          video.nicheVotes += 1;
        } else {
          video.mainstreamVotes += 1;
        }
        
        return updatedVideos;
      });
      
      return [...filtered, { videoId: currentVideo.id, vote }];
    });
  }, [currentIndex, videos]);

  const handleViewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems.length > 0) {
      const visibleIndex = viewableItems[0].index;
      if (visibleIndex !== null && visibleIndex !== currentIndex) {
        setCurrentIndex(visibleIndex);
      }
    }
  }).current;

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 50,
  }).current;

  const getUserVote = useCallback((videoId: string) => {
    return votes.find((v) => v.videoId === videoId)?.vote;
  }, [votes]);

  const renderItem = useCallback(({ item, index }: { item: VideoType; index: number }) => {
    return <VideoCard video={item} isActive={index === currentIndex} />;
  }, [currentIndex]);

  const getItemLayout = useCallback((_: any, index: number) => ({
    length: SCREEN_HEIGHT,
    offset: SCREEN_HEIGHT * index,
    index,
  }), []);

  const handleScrollToIndexFailed = useCallback((info: any) => {
    const wait = new Promise(resolve => setTimeout(resolve, 500));
    wait.then(() => {
      flatListRef.current?.scrollToIndex({ index: info.index, animated: true });
    });
  }, []);

  const currentVideo = videos[currentIndex];
  const userVote = getUserVote(currentVideo?.id);

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={videos}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        snapToInterval={SCREEN_HEIGHT}
        snapToAlignment="start"
        decelerationRate="fast"
        onViewableItemsChanged={handleViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        getItemLayout={getItemLayout}
        initialScrollIndex={0}
        onScrollToIndexFailed={handleScrollToIndexFailed}
        removeClippedSubviews={true}
        maxToRenderPerBatch={2}
        windowSize={3}
      />
      {currentVideo && (
        <SidePanel 
          video={currentVideo} 
          onVote={handleVote}
          userVote={userVote}
        />
      )}
      <BottomNav />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
});

export default FeedScreen;

