import React from 'react';
import { TextInput, TextInputProps, StyleSheet, StyleProp, TextStyle } from 'react-native';

// 🎯 Props Type
type InputFieldProps = TextInputProps & {
  value: string;
  placeholder: string;
  onChangeText: (text: string) => void;
  style?: StyleProp<TextStyle>; // ✅ Allow custom style override
};

// 🎯 Component
export default function InputField({
  value,
  placeholder,
  onChangeText,
  keyboardType = 'default',
  style,
  ...rest
}: InputFieldProps) {
  return (
    <TextInput
      {...rest}
      style={[styles.input, style]} // ✅ merge default + custom
      value={value}
      placeholder={placeholder}
      onChangeText={onChangeText}
      keyboardType={keyboardType}
      placeholderTextColor="#999"
    />
  );
}

// 🎨 Default Styles
const styles = StyleSheet.create({
  input: {
    width: '90%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginVertical: 8,
    fontSize: 16,
    color: '#000',
    backgroundColor: '#fff',
  },
});
