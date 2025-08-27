import React from 'react';
import { View, Text } from 'react-native';

import { styles } from './styles';
import { ImageProfile } from '../../components/ImageProfile';
import { ButtonComponent } from '../../components/ButtonComponent';
import { TextComponent } from '../../components/TextComponent';
import { FontAwesome } from "@expo/vector-icons";

export function SkillScreen() {
  return (
    <View style={styles.container}>
      <ImageProfile />
      <TextComponent
        textLabel='Minhas Habilidades'
      />
      <View style={styles.containerSkills}>
        <View style={styles.skills}>
          <Text style={styles.text}>HTML</Text>
          <View style={styles.stars}>
            <FontAwesome name="star" size={25} color="#FFD700" />
            <FontAwesome name="star" size={25} color="#FFD700" />
            <FontAwesome name="star" size={25} color="#FFD700" />
            <FontAwesome name="star" size={25} color="#FFD700" />
            <FontAwesome name="star" size={25} color="#FFD700" />
          </View>
        </View>
        <View style={styles.skills}>
          <Text style={styles.text}>CSS</Text>
          <View style={styles.stars}>
            <FontAwesome name="star" size={25} color="#FFD700" />
            <FontAwesome name="star" size={25} color="#FFD700" />
            <FontAwesome name="star" size={25} color="#FFD700" />
            <FontAwesome name="star" size={25} color="#FFD700" />
            <FontAwesome name="star" size={25} color="#FFD700" />
          </View>
        </View>
        <View style={styles.skills}>
          <Text style={styles.text}>JavaScript</Text>
          <View style={styles.stars}>
            <FontAwesome name="star" size={25} color="#FFD700" />
            <FontAwesome name="star" size={25} color="#FFD700" />
            <FontAwesome name="star" size={25} color="#FFD700" />
            <FontAwesome name="star" size={25} color="#FFD700" />
            <FontAwesome name="star" size={25} color="#FFD700" />
          </View>
        </View>
        <View style={styles.skills}>
          <Text style={styles.text}>React</Text>
          <View style={styles.stars}>
            <FontAwesome name="star" size={25} color="#FFD700" />
            <FontAwesome name="star" size={25} color="#FFD700" />
            <FontAwesome name="star" size={25} color="#FFD700" />
          </View>
        </View>
        <View style={styles.skills}>
          <Text style={styles.text}>React Native</Text>
          <View style={styles.stars}>
            <FontAwesome name="star" size={25} color="#FFD700" />
            <FontAwesome name="star" size={25} color="#FFD700" />
          </View>
        </View>
        <View style={styles.skills}>
          <Text style={styles.text}>NodeJs</Text>
          <View style={styles.stars}>
            <FontAwesome name="star" size={25} color="#FFD700" />
            <FontAwesome name="star" size={25} color="#FFD700" />
            <FontAwesome name="star" size={25} color="#FFD700" />
          </View>
        </View>
        <View style={styles.skills}>
          <Text style={styles.text}>Git</Text>
          <View style={styles.stars}>
            <FontAwesome name="star" size={25} color="#FFD700" />
            <FontAwesome name="star" size={25} color="#FFD700" />
            <FontAwesome name="star" size={25} color="#FFD700" />
          </View>
        </View>
      </View>
      <View>
        <ButtonComponent
          label="Entre em contato comigo !"
          url='https://www.linkedin.com/in/thiswillian/'
        />
      </View>
    </View>
  );
}