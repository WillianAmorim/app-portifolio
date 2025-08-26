import { View } from 'react-native';
import { MainScreen } from './src/screens/MainScreen'

export default function App() {
  return (
    <View style={{ flex: 1, backgroundColor: 'red', padding: 25 }}>
      <MainScreen />
    </View>
  );
}
