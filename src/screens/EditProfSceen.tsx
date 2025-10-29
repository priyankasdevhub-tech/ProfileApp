import React, { useState } from 'react';
import { View, Image, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText as Text, AppInput as TextInput, AppButton as Button } from '../components';
import { openImagePicker } from '../utils/ImagePicker';
import { Picker } from '@react-native-picker/picker';
import Colors from '../theme/colors';
export default function EditProfSceen({ route, navigation }: any) {
    const { profileData, onSave } = route.params;
    const [name, setName] = useState(profileData.name);
    const [email, setEmail] = useState(profileData.email);
    const [phone, setPhone] = useState(profileData.phone);
    const [gender, setGender] = useState(profileData.gender);
    const [photo, setPhoto] = useState(profileData.photo);

  const handleImagePicker = async () => {
    const uri = await openImagePicker();
    if (uri) setPhoto(uri);
  };

  const validateForm = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name.trim()) {
      Alert.alert('Validation Error', 'Please enter your full name.');
      return false;
    }
    if (!emailRegex.test(email)) {
      Alert.alert('Validation Error', 'Please enter a valid email address.');
      return false;
    }
    if (!phone.trim() || phone.length < 10) {
      Alert.alert('Validation Error', 'Please enter a valid phone number.');
      return false;
    }
    if (!gender) {
      Alert.alert('Validation Error', 'Please select your gender.');
      return false;
    }
    return true;
  };

  const handleSave = () => {
    if (!validateForm()) return;
    const updatedData = { name, email, phone, gender, photo };
    onSave(updatedData); //  Call back to Profile screen
    Alert.alert('Profile Updated', `Changes saved successfully!`);
    navigation.goBack(); // Return to Profile
  };

  return (
    <SafeAreaView style={styles.SafeAreaContainer}>
      <View style={styles.container}>
  
        <TouchableOpacity onPress={handleImagePicker}>
          <Image
            source={
              photo
                ? { uri: photo }
                : { uri: 'https://cdn-icons-png.flaticon.com/512/847/847969.png' }
            }
            style={styles.avatar}
          />
        </TouchableOpacity>

        <TextInput value={name} onChangeText={setName} placeholder="Full Name" />
        <TextInput value={email} onChangeText={setEmail} placeholder="Email" keyboardType="email-address" />
        <TextInput value={phone} onChangeText={setPhone} placeholder="Phone Number" keyboardType="phone-pad" />
        <TextInput value={gender} onChangeText={setGender} placeholder="Gender" />

        <View style={styles.dropdownContainer}>
          <Text style={styles.label}>Gender</Text>
          <Picker
            selectedValue={gender}
            onValueChange={(itemValue) => setGender(itemValue)}
            style={styles.picker}
          >
            <Picker.Item label="Select Gender" value="" />
            <Picker.Item label="Female" value="Female" />
            <Picker.Item label="Male" value="Male" />
            <Picker.Item label="Other" value="Other" />
          </Picker>
        </View>
        <Button title="Save Changes" onPress={handleSave} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  SafeAreaContainer: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
  },
  dropdownContainer: {
    width: '90%',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    marginVertical: 8,
    backgroundColor: Colors.background,
  },
  picker: {
    width: '100%',
    height: 50,
  },
    label: {
    fontSize: 14,
    color: '#555',
    marginLeft: 10,
    marginTop: 5,
  },
});
