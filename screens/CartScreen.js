import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import {
  FlatList,
  Image, StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCart } from '../context/CartContext';
import styles from '../styles/CartScreen.styles';

export default function CartScreen({ navigation }) {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart();

  if (cartItems.length === 0) {
    return (
      <SafeAreaView style={styles.safe}>
        <StatusBar backgroundColor="#F5F0EB" barStyle="dark-content" />
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={20} color="#1A1A1A" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Carrinho</Text>
          <View style={{ width: 38 }} />
        </View>
        <View style={styles.emptyBox}>
          <MaterialCommunityIcons name="cart-off" size={64} color="#ccc" />
          <Text style={styles.emptyText}>Seu carrinho está vazio</Text>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.shopBtn}>
            <Text style={styles.shopBtnText}>Continuar comprando</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar backgroundColor="#F5F0EB" barStyle="dark-content" />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={20} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Carrinho ({cartCount})</Text>
        <View style={{ width: 38 }} />
      </View>

      <FlatList
        data={cartItems}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          const price = (item.price * (1 - item.discountPercentage / 100)).toFixed(2);
          return (
            <View style={styles.card}>
              <Image source={{ uri: item.thumbnail }} style={styles.image} resizeMode="cover" />
              <View style={styles.info}>
                <Text style={styles.brand} numberOfLines={1}>{item.brand || item.category}</Text>
                <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
                <Text style={styles.price}>R$ {price}</Text>
                <View style={styles.qtyRow}>
                  <TouchableOpacity style={styles.qtyBtn} onPress={() => updateQuantity(item.id, -1)}>
                    <Ionicons name="remove" size={18} color="#1A1A1A" />
                  </TouchableOpacity>
                  <Text style={styles.qty}>{item.quantity}</Text>
                  <TouchableOpacity style={styles.qtyBtn} onPress={() => updateQuantity(item.id, +1)}>
                    <Ionicons name="add" size={18} color="#1A1A1A" />
                  </TouchableOpacity>
                </View>
              </View>
              <TouchableOpacity onPress={() => removeFromCart(item.id)} style={styles.removeBtn}>
                <MaterialCommunityIcons name="delete-outline" size={22} color="#E53E3E" />
              </TouchableOpacity>
            </View>
          );
        }}
      />

      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>R$ {cartTotal.toFixed(2)}</Text>
        </View>
        <TouchableOpacity style={styles.checkoutBtn}>
          <Ionicons name="bag-check-outline" size={20} color="#fff" style={{ marginRight: 8 }} />
          <Text style={styles.checkoutBtnText}>Finalizar Pedido</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}