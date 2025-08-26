import React from 'react';
import { View, Text } from 'react-native';

import { styles } from './style';

interface TextProps {
  textLabel: string
}

export function TextComponent({ textLabel }: TextProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{textLabel}</Text>
    </View>
  );
}