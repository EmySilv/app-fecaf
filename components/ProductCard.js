import { Ionicons } from '@expo/vector-icons';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import styles from '../styles/ProductCard.styles';

export default function ProductCard({ product, onPress }) {
  const discountedPrice = (
    product.price * (1 - product.discountPercentage / 100)
  ).toFixed(2);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: product.thumbnail }} style={styles.image} resizeMode="cover" />
        {product.discountPercentage > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>-{Math.round(product.discountPercentage)}%</Text>
          </View>
        )}
      </View>
      <View style={styles.info}>
        <Text style={styles.brand} numberOfLines={1}>{product.brand || product.category}</Text>
        <Text style={styles.title} numberOfLines={2}>{product.title}</Text>
        <View style={styles.priceRow}>
          <Text style={styles.price}>R$ {discountedPrice}</Text>
          {product.discountPercentage > 0 && (
            <Text style={styles.originalPrice}>R$ {product.price.toFixed(2)}</Text>
          )}
        </View>
        {product.rating && (
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={11} color="#F6AD55" />
            <Text style={styles.rating}> {product.rating.toFixed(1)}</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}