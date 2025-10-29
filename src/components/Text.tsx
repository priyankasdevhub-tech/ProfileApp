import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';


interface AppTextProps extends TextProps {
  children: React.ReactNode;
  color?: string;
  size?: number;
  weight?: 'normal' | 'bold' | '500' | '600' | '700';
}

const AppText: React.FC<AppTextProps> = ({
  children,
  color = '#000',
  size = 16,
  weight = 'normal',
  style,
  ...rest
}) => {
  return (
    <Text
      {...rest}
      style={[styles.text, { color, fontSize: size, fontWeight: weight }, style]}
    >
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  text: {
    fontFamily: 'System', 
    lineHeight: 22,
  },
});

export default AppText;
