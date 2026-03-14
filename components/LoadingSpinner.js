import { ActivityIndicator, Text, View } from 'react-native';
import styles from '../styles/LoadingSpinner.styles';

export default function LoadingSpinner({ message = 'Carregando...' }) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#E8722A" />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}