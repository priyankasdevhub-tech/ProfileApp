import React, { useState, FC } from 'react';
import { View, Image, StyleSheet, Alert, TouchableOpacity } from 'react-native';

import {
  AppText as Text,
  AppInput as TextInput,
  AppButton as Button,
} from '../components';
import { openImagePicker } from '../utils/ImagePicker';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import Colors from '../theme/colors';

//  navigation types
type RootStackParamList = {
  Profile: undefined;
  EditProfile: undefined;
};

type Props = NativeStackNavigationProp<RootStackParamList, 'Profile'>;

const ProfileScreen: React.FC<Props> = ({ navigation }) => {
  console.log('navigation======', navigation);
  const [photo, setPhoto] = useState(
    'https://cdn-icons-png.flaticon.com/512/847/847969.png',
  );
  const [name, setName] = useState('Priyanka');
  const [email, setEmail] = useState('priyanka@example.com');
  const [phone, setPhone] = useState('9876543210');
  const [gender, setGender] = useState('other');

  const handleEdit = () => {
    const profileData = {
      name,
      email,
      phone,
      gender,
      photo,
    };

    //   Define what to do when the edit screen saves changes...
    const handleSave = (updatedData: typeof profileData) => {
      setName(updatedData.name);
      setEmail(updatedData.email);
      setPhone(updatedData.phone);
      setGender(updatedData.gender);
      setPhoto(updatedData.photo);
    };

    //  Navigate to EditProfile screen with data and callback.
    navigation.navigate('EditProfile', {
      profileData,
      onSave: handleSave,
    });
  };

  return (
    <SafeAreaView style={styles.SafeAreaContainer}>
      <View style={styles.container}>
        <View
          style={{
            justifyContent: 'center',
            alignContent: 'center',
            alignItems: 'center',
          }}
        >
          <Image
            source={
              photo && photo !== ''
                ? { uri: photo }
                : {
                    uri: 'https://cdn-icons-png.flaticon.com/512/847/847969.png',
                  }
            }
            style={styles.avatar}
          ></Image>

          <TouchableOpacity style={{ backgroundColor: '#000' }}>
            <Text
              style={{
                color: Colors.textLight,
                fontSize: 10,
                marginHorizontal: 10,
              }}
              onPress={() => handleEdit()}
            >
              Edit Profile
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.profinfoContainer}>
          <Text style={styles.infoText}>{name}</Text>
          <Text style={styles.infoText}>{email}</Text>
          <Text style={styles.infoText}>{phone}</Text>
          <Text style={styles.infoText}>{gender}</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};
export default ProfileScreen;
const styles = StyleSheet.create({
  SafeAreaContainer: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  profinfoContainer: {
    marginTop: 25,
    justifyContent: 'space-between',
    width: '90%',
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: 15,
    elevation: 3,
    shadowColor: Colors.secondary,
    shadowOpacity: 0.1,
    shadowRadius: 3,
    marginVertical: 10,
  },

  infoText: {
    fontSize: 16,
    color: Colors.textPrimary,
    marginBottom: 10,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
    backgroundColor: Colors.background,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
  },
  avatarPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  input: {
    width: '90%',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    padding: 10,
    marginVertical: 8,
    fontSize: 16,
  },
  button: {
    backgroundColor: Colors.background,
    borderRadius: 10,
    padding: 12,
    marginTop: 20,
    width: '90%',
    alignItems: 'center',
  },
  buttonText: {
    color: Colors.darkText,
    fontSize: 18,
    fontWeight: 'bold',
  },
});
