import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image, ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCart } from '../context/CartContext';
import { getProductById } from '../services/api';
import styles, { ORANGE } from '../styles/ProductDetailScreen.styles';

const COLORS = ['#F5ECD7', '#1A1A1A', '#2B4C8C', '#2D6A4F'];
const SIZES  = ['P', 'M', 'G', 'GG'];

export default function ProductDetailScreen({ route, navigation }) {
  const { productId } = route.params;
  const { addToCart, cartCount, toggleFavorite, isFavorite } = useCart();

  const [product, setProduct]             = useState(null);
  const [loading, setLoading]             = useState(true);
  const [error, setError]                 = useState('');
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize]   = useState('M');
  const [addedFeedback, setAddedFeedback] = useState(false);

  const favorited = product ? isFavorite(product.id) : false;

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductById(productId);
        setProduct(data);
      } catch {
        setError('Erro ao carregar produto.');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [productId]);

  const handleAddToCart = () => {
    addToCart(product);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1500);
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <StatusBar backgroundColor="#F5F0EB" barStyle="dark-content" />
        <ActivityIndicator size="large" color={ORANGE} />
      </SafeAreaView>
    );
  }

  if (error || !product) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <StatusBar backgroundColor="#F5F0EB" barStyle="dark-content" />
        <Ionicons name="alert-circle-outline" size={48} color="#E53E3E" />
        <Text style={styles.errorText}>{error || 'Produto não encontrado.'}</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backLink}>← Voltar</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const discountedPrice = (product.price * (1 - product.discountPercentage / 100)).toFixed(2);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar backgroundColor="#F5F0EB" barStyle="dark-content" />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={20} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>MODA</Text>
        <TouchableOpacity style={styles.cartBtn} onPress={() => navigation.navigate('Cart')}>
          <MaterialCommunityIcons name="shopping-outline" size={24} color="#1A1A1A" />
          {cartCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{cartCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.imageContainer}>
          <Image source={{ uri: product.thumbnail }} style={styles.image} resizeMode="contain" />
        </View>

        <View style={styles.infoCard}>
          <View style={styles.titleRow}>
            <Text style={styles.title}>{product.title}</Text>
            <TouchableOpacity onPress={() => toggleFavorite(product.id)}>
              <Ionicons
                name={favorited ? 'heart' : 'heart-outline'}
                size={24}
                color={favorited ? '#E53E3E' : '#aaa'}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.priceRow}>
            <Text style={styles.price}>R$ {discountedPrice}</Text>
            {product.discountPercentage > 0 && (
              <Text style={styles.originalPrice}>R$ {product.price.toFixed(2)}</Text>
            )}
          </View>

          <Text style={styles.description}>{product.description}</Text>

          <Text style={styles.sectionLabel}>Cores disponíveis</Text>
          <View style={styles.colorsRow}>
            {COLORS.map((color, i) => (
              <TouchableOpacity
                key={i}
                style={[styles.colorDot, { backgroundColor: color }, selectedColor === i && styles.colorDotSelected]}
                onPress={() => setSelectedColor(i)}
              />
            ))}
          </View>

          <View style={styles.sizeHeaderRow}>
            <Text style={styles.sectionLabel}>Escolha o tamanho</Text>
            <TouchableOpacity><Text style={styles.guideText}>Guia de medidas</Text></TouchableOpacity>
          </View>
          <View style={styles.sizesRow}>
            {SIZES.map((size) => (
              <TouchableOpacity
                key={size}
                style={[styles.sizeBtn, selectedSize === size && styles.sizeBtnActive]}
                onPress={() => setSelectedSize(size)}
              >
                <Text style={[styles.sizeBtnText, selectedSize === size && styles.sizeBtnTextActive]}>
                  {size}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.metaRow}>
            <View style={styles.metaBadge}>
              <Ionicons name="star" size={12} color="#F6AD55" />
              <Text style={styles.metaText}> {product.rating?.toFixed(1)}</Text>
            </View>
            <View style={styles.metaBadge}>
              <MaterialCommunityIcons name="package-variant" size={12} color="#666" />
              <Text style={styles.metaText}> {product.stock} em estoque</Text>
            </View>
            {product.discountPercentage > 0 && (
              <View style={[styles.metaBadge, styles.discountBadge]}>
                <MaterialCommunityIcons name="tag-outline" size={12} color={ORANGE} />
                <Text style={[styles.metaText, { color: ORANGE }]}>
                  {' '}-{Math.round(product.discountPercentage)}% OFF
                </Text>
              </View>
            )}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.cartButton, addedFeedback && styles.cartButtonAdded]}
          onPress={handleAddToCart}
        >
          <Ionicons
            name={addedFeedback ? 'checkmark-circle-outline' : 'cart-outline'}
            size={20}
            color="#fff"
            style={{ marginRight: 8 }}
          />
          <Text style={styles.cartButtonText}>
            {addedFeedback ? 'Adicionado!' : 'Adicionar ao Carrinho'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}