import React, { useState } from 'react';
import { 
  View, 
  StyleSheet, 
  TouchableOpacity, 
  Text, 
  TextInput,
  ScrollView,
  Image,
  Dimensions
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/RootNavigator';
import { PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';
import { useCartStore } from '../store/useCartStore';
import { Search, Mic, User, ShoppingBag, ArrowRight, ChevronDown } from 'lucide-react-native';
import { theme } from '../theme';

const { width } = Dimensions.get('window');

const CATEGORIES = [
  { id: '1', name: 'Vegetables', icon: 'https://cdn-icons-png.flaticon.com/512/2329/2329846.png' },
  { id: '2', name: 'Fruits', icon: 'https://cdn-icons-png.flaticon.com/512/3081/3081887.png' },
  { id: '3', name: 'Dairy', icon: 'https://cdn-icons-png.flaticon.com/512/3050/3050158.png' },
  { id: '4', name: 'Bakery', icon: 'https://cdn-icons-png.flaticon.com/512/3014/3014534.png' },
  { id: '5', name: 'Snacks', icon: 'https://cdn-icons-png.flaticon.com/512/2553/2553691.png' },
];

const ProductListScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { addItem, getItemCount, getTotal } = useCartStore();
  const itemCount = getItemCount();
  const total = getTotal();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = PRODUCTS.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <SafeAreaView style={styles.container}>
      {/* Header V.1 style */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.deliveryTime}>Delivery in 8 mins</Text>
          <TouchableOpacity style={styles.addressRow}>
            <Text style={styles.addressText} numberOfLines={1}>Plot No. 1, Sector 1, Organic City...</Text>
            <ChevronDown size={14} color={theme.colors.text.primary} strokeWidth={3} />
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.profileBtn}>
          <User color={theme.colors.text.primary} size={22} strokeWidth={2.5} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} stickyHeaderIndices={[1]}>
        {/* Search Bar section */}
        <View style={styles.searchSection}>
          <View style={styles.searchBar}>
            <Search color={theme.colors.text.primary} size={20} strokeWidth={2.5} />
            <TextInput
              placeholder='Search "chocolate"'
              placeholderTextColor={theme.colors.text.muted}
              style={styles.searchInput}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            <Mic color={theme.colors.text.primary} size={20} strokeWidth={2.5} />
          </View>
        </View>

        {/* Categories Section - Sticky behavior in ScrollView if needed */}
        <View style={styles.categoriesSection}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesList}>
            <TouchableOpacity 
              style={[styles.categoryItem, selectedCategory === 'All' && styles.selectedCategory]}
              onPress={() => setSelectedCategory('All')}
            >
              <Text style={[styles.categoryText, selectedCategory === 'All' && styles.selectedCategoryText]}>All</Text>
            </TouchableOpacity>
            {CATEGORIES.map(cat => (
              <TouchableOpacity 
                key={cat.id} 
                style={[styles.categoryItem, selectedCategory === cat.name && styles.selectedCategory]}
                onPress={() => setSelectedCategory(cat.name)}
              >
                <Image source={{ uri: cat.icon }} style={styles.categoryIcon} />
                <Text style={[styles.categoryText, selectedCategory === cat.name && styles.selectedCategoryText]}>{cat.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Product Grid Container */}
        <View style={styles.gridContainer}>
          <View style={styles.grid}>
            {filteredProducts.map(item => (
              <View key={item.id} style={styles.gridItem}>
                <ProductCard product={item} onAdd={addItem} />
              </View>
            ))}
          </View>
        </View>
        
        <View style={{ height: itemCount > 0 ? 120 : 20 }} />
      </ScrollView>

      {/* Floating Cart Bar exactly like screenshot */}
      {itemCount > 0 && (
        <TouchableOpacity 
          style={styles.cartBar}
          activeOpacity={0.9}
          onPress={() => navigation.navigate('Cart')}
        >
          <View style={styles.cartBarLeft}>
            <View style={styles.cartIconContainer}>
              <ShoppingBag color="#fff" size={20} strokeWidth={2.5} />
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{itemCount}</Text>
              </View>
            </View>
            <View style={styles.cartPriceContainer}>
              <Text style={styles.cartBarItems}>{itemCount} ITEM{itemCount > 1 ? 'S' : ''}</Text>
              <Text style={styles.cartBarTotal}>₹{total}</Text>
            </View>
          </View>
          <View style={styles.cartBarRight}>
            <Text style={styles.viewCartText}>View Cart</Text>
            <ArrowRight color="#fff" size={18} strokeWidth={3} />
          </View>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#fff',
  },
  headerLeft: {
    flex: 1,
  },
  deliveryTime: {
    fontSize: 20,
    fontWeight: '900',
    color: theme.colors.text.primary,
    letterSpacing: -0.5,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  addressText: {
    fontSize: 13,
    color: theme.colors.text.secondary,
    marginRight: 4,
    fontWeight: '600',
  },
  profileBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#F1F2F4',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eee',
  },
  searchSection: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#fff',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F2F4',
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 54,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: theme.colors.text.primary,
    fontWeight: '500',
  },
  categoriesSection: {
    backgroundColor: '#fff',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  categoriesList: {
    paddingHorizontal: 16,
  },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  selectedCategory: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  categoryIcon: {
    width: 20,
    height: 20,
    marginRight: 8,
  },
  categoryText: {
    fontSize: 13,
    fontWeight: '800',
    color: theme.colors.text.secondary,
  },
  selectedCategoryText: {
    color: '#fff',
  },
  gridContainer: {
    paddingHorizontal: 8,
    paddingTop: 8,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  gridItem: {
    width: '50%',
  },
  cartBar: {
    position: 'absolute',
    bottom: 30,
    left: 16,
    right: 16,
    backgroundColor: theme.colors.primary,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 16,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  cartBarLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cartIconContainer: {
    marginRight: 14,
    backgroundColor: 'rgba(255,255,255,0.2)',
    padding: 10,
    borderRadius: 10,
  },
  cartBadge: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#fff',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: theme.colors.primary,
  },
  cartBadgeText: {
    color: theme.colors.primary,
    fontSize: 11,
    fontWeight: '900',
  },
  cartPriceContainer: {
    justifyContent: 'center',
  },
  cartBarItems: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  cartBarTotal: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '900',
  },
  cartBarRight: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  viewCartText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '900',
    marginRight: 6,
  },
});

export default ProductListScreen;
