import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useCallback, useEffect, useState } from 'react';
import {
  FlatList,
  RefreshControl, StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LoadingSpinner from '../components/LoadingSpinner';
import ProductCard from '../components/ProductCard';
import { useAuth } from '../context/AuthContext';
import { getProductsByCategory } from '../services/api';
import styles from '../styles/ProductListScreen.styles';

const MALE_CATEGORIES   = ['mens-shirts', 'mens-shoes', 'mens-watches'];
const FEMALE_CATEGORIES = ['womens-bags', 'womens-dresses', 'womens-jewellery', 'womens-shoes', 'womens-watches'];

const CATEGORY_LABELS = {
  'mens-shirts': 'Camisas', 'mens-shoes': 'Sapatos', 'mens-watches': 'Relógios',
  'womens-bags': 'Bolsas', 'womens-dresses': 'Vestidos',
  'womens-jewellery': 'Joias', 'womens-shoes': 'Sapatos', 'womens-watches': 'Relógios',
};

export default function ProductListScreen({ navigation }) {
  const { logout } = useAuth();
  const [activeTab, setActiveTab]               = useState('Feminino');
  const [products, setProducts]                 = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading]                   = useState(true);
  const [error, setError]                       = useState('');
  const [refreshing, setRefreshing]             = useState(false);
  const [search, setSearch]                     = useState('');
  const [activeCategory, setActiveCategory]     = useState('All Items');

  const categories = activeTab === 'Feminino' ? FEMALE_CATEGORIES : MALE_CATEGORIES;

  const fetchAllProducts = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const cats = activeTab === 'Feminino' ? FEMALE_CATEGORIES : MALE_CATEGORIES;
      const results = await Promise.all(cats.map((c) => getProductsByCategory(c)));
      const all = results.flat();
      setProducts(all);
      setFilteredProducts(all);
      setActiveCategory('All Items');
    } catch {
      setError('Erro ao carregar produtos. Verifique sua conexão.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [activeTab]);

  useEffect(() => { fetchAllProducts(); }, [fetchAllProducts]);

  const handleCategoryFilter = (cat) => {
    setActiveCategory(cat);
    const base = cat === 'All Items' ? products : products.filter((p) => p.category === cat);
    setFilteredProducts(search ? base.filter((p) => p.title.toLowerCase().includes(search.toLowerCase())) : base);
  };

  const handleSearch = (text) => {
    setSearch(text);
    const base = activeCategory === 'All Items' ? products : products.filter((p) => p.category === activeCategory);
    setFilteredProducts(text ? base.filter((p) => p.title.toLowerCase().includes(text.toLowerCase())) : base);
  };

  const onRefresh = () => { setRefreshing(true); fetchAllProducts(); };

  if (loading) return <LoadingSpinner message="Buscando produtos..." />;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar backgroundColor="#F5F0EB" barStyle="dark-content" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Fashion Store</Text>
        <TouchableOpacity onPress={logout} style={styles.logoutBtn}>
          <Ionicons name="log-out-outline" size={18} color="#1A1A1A" />
          <Text style={styles.logoutText}> Sair</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={18} color="#aaa" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar marcas, roupas..."
          placeholderTextColor="#aaa"
          value={search}
          onChangeText={handleSearch}
        />
        <TouchableOpacity style={styles.filterBtn}>
          <Ionicons name="options-outline" size={18} color="#fff" />
        </TouchableOpacity>
      </View>

      <View style={styles.tabRow}>
        {['Feminino', 'Masculino'].map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => { setActiveTab(tab); setSearch(''); }}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.chipsWrapper}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={['All Items', ...categories]}
          keyExtractor={(item) => item}
          contentContainerStyle={styles.chips}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.chip, activeCategory === item && styles.chipActive]}
              onPress={() => handleCategoryFilter(item)}
            >
              <Text style={[styles.chipText, activeCategory === item && styles.chipTextActive]}>
                {item === 'All Items' ? 'All Items' : CATEGORY_LABELS[item]}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {error ? (
        <View style={styles.errorBox}>
          <Ionicons name="cloud-offline-outline" size={40} color="#E53E3E" style={{ marginBottom: 8 }} />
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity onPress={fetchAllProducts}>
            <Text style={styles.retryText}>Tentar novamente</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={filteredProducts}
          keyExtractor={(item) => String(item.id)}
          numColumns={2}
          contentContainerStyle={styles.list}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#E8722A" />}
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}
            />
          )}
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <MaterialCommunityIcons name="hanger" size={48} color="#ccc" />
              <Text style={styles.emptyText}>Nenhum produto encontrado.</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}