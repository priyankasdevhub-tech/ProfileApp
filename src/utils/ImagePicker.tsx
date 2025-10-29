import { launchImageLibrary, ImageLibraryOptions } from 'react-native-image-picker';

export const openImagePicker = async (): Promise<string | null> => {

  const result = await launchImageLibrary({ mediaType: 'photo' });
  if (result.assets && result.assets.length > 0 && result.assets[0].uri) {
    return result.assets[0].uri || null;
  }

};
 
