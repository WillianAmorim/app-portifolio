import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 50
  },

  containerSkills: {
    gap: 10
  },

  skills: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    justifyContent: 'space-between',
  },

  stars: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },

  text: {
    fontWeight: '500',
    fontSize: 20,
  }
});