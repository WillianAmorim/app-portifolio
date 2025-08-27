import React from 'react';
import { View, Pressable, Text } from 'react-native';
import { ImageProfile } from '../../components/ImageProfile';
import { ButtonComponent } from '../../components/ButtonComponent'
import { TextComponent } from '../../components/TextComponent';
import { MoveRight } from 'lucide-react-native';

import { styles } from './styles';


export function MainScreen({ navigation }: any) {

  const handleSkills = () => {
    navigation.navigate('Skills')
  }

  return (
    <View style={styles.container}>
      <ImageProfile />
      <TextComponent
        textLabel='Willian Silva Amorim'
      />
      <View style={styles.buttons}>
        <ButtonComponent
          label="Linkedin"
          url='https://www.linkedin.com/in/thiswillian/'
        />
        <ButtonComponent
          label="Github"
          url='https://github.com/WillianAmorim'
        />
        <ButtonComponent
          label="Email"
          url='https://github.com/WillianAmorim'
        />
        <ButtonComponent
          label="Whatsapp"
          url='https://github.com/WillianAmorim'
        />
      </View>
      <Pressable onPress={handleSkills} style={{ backgroundColor: 'white', borderRadius: 25, borderColor: 'black', borderWidth: 2 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 50, paddingVertical: 15, gap: 20 }}>
          <Text style={{ color: 'black', fontSize: 20 }}>Minhas habilidades</Text>
          <MoveRight
            color='black'
            size={48}
          />
        </View>
      </Pressable>
    </View>
  );
}