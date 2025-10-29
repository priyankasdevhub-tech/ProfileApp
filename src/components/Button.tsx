import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

type SaveButtonProps = {
  onPress: () => void;
  title?: string;
};

export default function Button({ onPress, title = 'Save Profile' }: SaveButtonProps) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#007bff',
    borderRadius: 10,
    padding: 12,
    marginTop: 20,
    width: '90%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
