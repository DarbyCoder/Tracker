import { Ionicons } from '@expo/vector-icons';
import { useEvent } from 'expo';
import { useVideoPlayer, VideoView } from 'expo-video';
import { Pressable, StyleSheet, View } from 'react-native';

interface GifVideoProps {
    source: any; // e.g. require('./my-video.mp4') or { uri: '...' }
    onPress: () => void;
}


export default function GifVideo({ source, onPress: None }: GifVideoProps) {
    const player = useVideoPlayer(source, player => {
        player.loop = true;
        player.muted = true;
        player.play();
    });
    const playingChange = useEvent(player, 'playingChange');
    const isPlaying = playingChange?.isPlaying ?? false;
    return (
        <Pressable onPress={() => player.playing ? player.pause() : player.play()}>
            <View style={styles.container}>
                <VideoView style={styles.video} player={player} nativeControls={false}
                    allowsFullscreen={false} />
                <Ionicons
                    name={isPlaying ? 'pause-circle-outline' : 'play-circle-outline'}
                    size={32}
                    color="white"
                    style={styles.overlayIcon}
                />
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden', // Ensures video doesn't bleed out if rounded corners are used
    },
    video: {
        width: '100%',
        height: '100%',
    },
    overlayIcon: {
        position: 'absolute',
        top: '125%',
        left: '70%',
        transform: [{ translateX: -75 }, { translateY: -75 }],
    },
});