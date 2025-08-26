import React from 'react';
import { View, Linking } from 'react-native';
import { ImageProfile } from '../../components/ImageProfile';
import { ButtonComponent } from '../../components/ButtonComponent'
import { TextComponent } from '../../components/TextComponent';

import { styles } from './styles';

export function MainScreen() {

  return (
    <View style={styles.container}>
        <ImageProfile />
        <TextComponent
          textLabel='Willian Silva Amorim'
        />
        <View style={styles.buttons}>
          <ButtonComponent 
            label="Linkedin"
            url='https://github.com/WillianAmorim'
          />
          <ButtonComponent 
            label="Linkedin"
            url='https://github.com/WillianAmorim'
          />
          <ButtonComponent 
            label="Linkedin"
            url='https://github.com/WillianAmorim'
          />
          <ButtonComponent 
            label="Linkedin"
            url='https://github.com/WillianAmorim'
          />
        </View>
    </View>
  );
}