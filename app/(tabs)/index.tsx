import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { useCallback, useState } from 'react';
import {
  Alert,
  Pressable,
  StyleSheet,
  useColorScheme,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';

export default function ImagePickerScreen() {
  const [image, setImage] = useState<string | null>(null);
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const isDark = colorScheme === 'dark';

  const pickImage = useCallback(async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(
        'Permission needed',
        'Allow access to your photo library to pick an image.'
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.9,
    });

    if (!result.canceled && result.assets[0]) {
      setImage(result.assets[0].uri);
    }
  }, []);

  const removeImage = useCallback(() => {
    setImage(null);
  }, []);

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.background, paddingTop: insets.top, paddingBottom: insets.bottom },
      ]}
    >
      <View style={styles.content}>
        {image ? (
          <View style={styles.imageContainer}>
            <View style={[styles.imageWrapper, { shadowColor: isDark ? '#000' : '#000' }]}>
              <Image source={{ uri: image }} style={styles.image} contentFit="cover" />
              <Pressable
                onPress={removeImage}
                style={({ pressed }) => [
                  styles.removeButton,
                  {
                    backgroundColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(0, 0, 0, 0.15)',
                    opacity: pressed ? 0.7 : 1,
                  },
                ]}
              >
                <Ionicons name="close" size={20} color={isDark ? '#fff' : '#000'} />
              </Pressable>
            </View>
            <View style={styles.buttonGroup}>
              <Pressable
                onPress={pickImage}
                style={({ pressed }) => [
                  styles.primaryButton,
                  {
                    backgroundColor: colors.tint,
                    opacity: pressed ? 0.8 : 1,
                  },
                ]}
              >
                <Ionicons name="image-outline" size={18} color={isDark ? '#111' : '#fff'} style={styles.buttonIcon} />
                <ThemedText style={[styles.primaryButtonText, { color: isDark ? '#111' : '#fff' }]}>
                  Change Photo
                </ThemedText>
              </Pressable>
            </View>
          </View>
        ) : (
          <View style={styles.emptyState}>
            <Pressable
              onPress={pickImage}
              style={({ pressed }) => [
                styles.placeholder,
                {
                  borderColor: colors.tabIconDefault + '30',
                  backgroundColor: isDark ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 0, 0, 0.02)',
                  opacity: pressed ? 0.8 : 1,
                },
              ]}
            >
              <View style={[styles.iconContainer, { backgroundColor: colors.tabIconDefault + '15' }]}>
                <Ionicons name="image-outline" size={48} color={colors.tabIconDefault} />
              </View>
              <ThemedText style={[styles.placeholderTitle, { color: colors.text }]} type="defaultSemiBold">
                Select an Image
              </ThemedText>
              <ThemedText style={[styles.placeholderSubtitle, { color: colors.tabIconDefault }]}>
                Tap to choose from your gallery
              </ThemedText>
            </Pressable>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  emptyState: {
    width: '100%',
    alignItems: 'center',
  },
  placeholder: {
    width: '100%',
    maxWidth: 320,
    aspectRatio: 1,
    borderRadius: 28,
    borderWidth: 2,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  iconContainer: {
    width: 96,
    height: 96,
    borderRadius: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  placeholderTitle: {
    fontSize: 18,
    marginBottom: 8,
    letterSpacing: 0.3,
  },
  placeholderSubtitle: {
    fontSize: 14,
    textAlign: 'center',
    letterSpacing: 0.2,
  },
  imageContainer: {
    width: '100%',
    maxWidth: 320,
    alignItems: 'center',
  },
  imageWrapper: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 28,
    overflow: 'hidden',
    marginBottom: 24,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 8,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  removeButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    backdropFilter: 'blur(10px)',
  },
  buttonGroup: {
    width: '100%',
    gap: 12,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 16,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonIcon: {
    marginRight: 8,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
});
