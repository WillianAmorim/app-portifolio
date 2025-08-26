import React from 'react';
import { Image } from 'react-native';
import MyImageProfile from '../../../assets/image-profile.png'
import { styles } from './styles';

export function ImageProfile() {
    return (
        <>
            <Image
                style={styles.image}
                source={MyImageProfile}
            />
        </>
    );
}