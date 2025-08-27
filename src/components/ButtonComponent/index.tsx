import React from 'react';
import { Pressable, Text, Linking } from 'react-native';
import { styles } from './style';

type ButtonProps = {
    label: string;
    url: string
};

export function ButtonComponent({ label, url }: ButtonProps) {

    const handlePress = () => {
        Linking.openURL(url);
    };

    return (
        <Pressable
            style={styles.container}
            onPress={handlePress}
        >
            <Text style={styles.text}>{label}</Text>
        </Pressable>
    );
}