import React, { useState } from 'react';
import { 
  View, 
  Text, 
  Image, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView,
  Dimensions
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/RootNavigator';
import { theme } from '../theme';
import { ShoppingCart, ArrowLeft, Share2, Clock, ShieldCheck, Plus, Minus } from 'lucide-react-native';
import { useCartStore } from '../store/useCartStore';
import { PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';

const { width } = Dimensions.get('window');

const ProductDetailScreen = () => {
  const route = useRoute<RouteProp<RootStackParamList, 'ProductDetail'>>();
  const navigation = useNavigation();
  const { product } = route.params;
  const { items, addItem, updateQuantity, getItemCount, getTotal } = useCartStore();
  const itemCount = getItemCount();
  const total = getTotal();

  const [selectedWeight, setSelectedWeight] = useState(product.weight || product.unit);

  const cartItem = items.find(item => item.id === product.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  const similarProducts = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id);
  const alsoBought = PRODUCTS.filter(p => p.id !== product.id).slice(0, 4);

  const weightOptions = [
    { label: '150g', price: 160 },
    { label: '300g', price: 300 },
    { label: '500g', price: 480 },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerButton}>
          <ArrowLeft color={theme.colors.text.primary} size={24} strokeWidth={2.5} />
        </TouchableOpacity>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.headerButton}>
            <Share2 color={theme.colors.text.primary} size={22} strokeWidth={2.5} />
          </TouchableOpacity>
          <TouchableOpacity 
            onPress={() => navigation.navigate('Cart' as never)} 
            style={[styles.headerButton, { marginLeft: 12 }]}
          >
            <ShoppingCart color={theme.colors.text.primary} size={22} strokeWidth={2.5} />
            {itemCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{itemCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.imageSection}>
          {product.discountLabel && (
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>{product.discountLabel}</Text>
            </View>
          )}
          <Image source={{ uri: product.image }} style={styles.productImage} resizeMode="contain" />
          <View style={styles.pagination}>
            <View style={[styles.dot, styles.activeDot]} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>
        </View>

        <View style={styles.contentSection}>
          <Text style={styles.productName}>{product.name}</Text>
          
          <View style={styles.weightSection}>
            <Text style={styles.sectionLabel}>Select Unit</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.weightScroll}>
              {weightOptions.map(opt => (
                <TouchableOpacity 
                  key={opt.label} 
                  style={[styles.weightOption, selectedWeight === opt.label && styles.activeWeightOption]}
                  onPress={() => setSelectedWeight(opt.label)}
                >
                  <Text style={[styles.weightLabel, selectedWeight === opt.label && styles.activeWeightLabel]}>{opt.label}</Text>
                  <Text style={[styles.weightPrice, selectedWeight === opt.label && styles.activeWeightPrice]}>₹{opt.price}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          <View style={styles.priceSection}>
            <View>
              <Text style={styles.currentPrice}>₹{product.price}</Text>
              <View style={styles.originalPriceRow}>
                <Text style={styles.oldPrice}>₹{product.originalPrice}</Text>
                <Text style={styles.inclusiveText}>(Inclusive of all taxes)</Text>
              </View>
            </View>
            
            {quantity > 0 ? (
              <View style={styles.quantityContainer}>
                <TouchableOpacity 
                  style={styles.qtyBtn} 
                  onPress={() => updateQuantity(product.id, quantity - 1)}
                >
                  <Minus size={18} color="#fff" strokeWidth={3} />
                </TouchableOpacity>
                <Text style={styles.qtyText}>{quantity}</Text>
                <TouchableOpacity 
                  style={styles.qtyBtn} 
                  onPress={() => updateQuantity(product.id, quantity + 1)}
                >
                  <Plus size={18} color="#fff" strokeWidth={3} />
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity 
                style={styles.addToCartBtn} 
                onPress={() => addItem(product)}
              >
                <Text style={styles.addToCartText}>ADD</Text>
              </TouchableOpacity>
            )}
          </View>

          <View style={styles.deliveryBanner}>
            <Clock size={18} color={theme.colors.text.primary} strokeWidth={2.5} />
            <Text style={styles.deliveryText}>Delivery in 8 mins</Text>
          </View>

          <View style={styles.divider} />

          {/* Similar Products Section */}
          <View style={styles.productsSection}>
            <Text style={styles.sectionTitle}>Similar products</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
              {similarProducts.map(item => (
                <View key={item.id} style={styles.miniCard}>
                  <ProductCard product={item} onAdd={addItem} />
                </View>
              ))}
            </ScrollView>
          </View>

          {/* Product details section */}
          <View style={styles.productsSection}>
            <Text style={styles.sectionTitle}>Product details</Text>
            <Text style={styles.descriptionText}>{product.description}</Text>
          </View>

          {/* Customers also bought Section */}
          <View style={styles.productsSection}>
            <Text style={styles.sectionTitle}>Customers also bought</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
              {alsoBought.map(item => (
                <View key={item.id} style={styles.miniCard}>
                  <ProductCard product={item} onAdd={addItem} />
                </View>
              ))}
            </ScrollView>
          </View>

          <View style={styles.guaranteeBox}>
            <ShieldCheck size={20} color={theme.colors.primary} strokeWidth={2.5} />
            <Text style={styles.guaranteeText}>100% genuine products</Text>
          </View>
          
          <View style={{ height: 120 }} />
        </View>
      </ScrollView>

      {itemCount > 0 && (
        <TouchableOpacity 
          style={styles.floatingCart}
          activeOpacity={0.9}
          onPress={() => navigation.navigate('Cart' as never)}
        >
          <View>
            <Text style={styles.cartItemsCount}>{itemCount} ITEM{itemCount > 1 ? 'S' : ''}</Text>
            <Text style={styles.cartItemsPrice}>₹{total}</Text>
          </View>
          <View style={styles.viewCartAction}>
            <Text style={styles.viewCartText}>View Cart</Text>
            <ShoppingCart color="#fff" size={18} strokeWidth={3} />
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
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: theme.colors.error,
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#fff',
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '800',
  },
  imageSection: {
    width: width,
    height: 320,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  discountBadge: {
    position: 'absolute',
    top: 20,
    left: 20,
    backgroundColor: theme.colors.badge,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  discountText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '800',
  },
  pagination: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: 20,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#ddd',
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: theme.colors.primary,
    width: 16,
  },
  contentSection: {
    padding: 16,
    backgroundColor: '#fff',
  },
  productName: {
    fontSize: 20,
    fontWeight: '800',
    color: theme.colors.text.primary,
    lineHeight: 28,
  },
  weightSection: {
    marginTop: 20,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: theme.colors.text.muted,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  weightScroll: {
    marginLeft: -4,
  },
  weightOption: {
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginHorizontal: 4,
    minWidth: 100,
    alignItems: 'center',
  },
  activeWeightOption: {
    borderColor: theme.colors.primary,
    backgroundColor: '#F7FFF8',
  },
  weightLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: theme.colors.text.primary,
  },
  activeWeightLabel: {
    color: theme.colors.primary,
  },
  weightPrice: {
    fontSize: 12,
    color: theme.colors.text.muted,
    marginTop: 4,
    fontWeight: '600',
  },
  activeWeightPrice: {
    color: theme.colors.primary,
  },
  priceSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 24,
    backgroundColor: '#F9F9F9',
    padding: 16,
    borderRadius: 16,
  },
  currentPrice: {
    fontSize: 24,
    fontWeight: '900',
    color: theme.colors.text.primary,
  },
  originalPriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  oldPrice: {
    fontSize: 14,
    color: theme.colors.text.muted,
    textDecorationLine: 'line-through',
    fontWeight: '500',
  },
  inclusiveText: {
    fontSize: 10,
    color: theme.colors.text.muted,
    marginLeft: 8,
    fontWeight: '500',
  },
  addToCartBtn: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 10,
  },
  addToCartText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '900',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.primary,
    borderRadius: 10,
    padding: 4,
  },
  qtyBtn: {
    padding: 8,
  },
  qtyText: {
    fontSize: 18,
    fontWeight: '900',
    color: '#fff',
    marginHorizontal: 12,
  },
  deliveryBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    paddingHorizontal: 4,
  },
  deliveryText: {
    marginLeft: 10,
    fontSize: 15,
    fontWeight: '800',
    color: theme.colors.text.primary,
  },
  divider: {
    height: 1,
    backgroundColor: '#f0f0f0',
    marginVertical: 24,
  },
  productsSection: {
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: theme.colors.text.primary,
    marginBottom: 16,
  },
  horizontalScroll: {
    marginLeft: -16,
    paddingLeft: 16,
  },
  miniCard: {
    width: 160,
    marginRight: 8,
  },
  descriptionText: {
    fontSize: 14,
    color: theme.colors.text.secondary,
    lineHeight: 22,
    fontWeight: '500',
  },
  guaranteeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9F9F9',
    padding: 16,
    borderRadius: 12,
    marginTop: 32,
  },
  guaranteeText: {
    marginLeft: 12,
    fontSize: 13,
    color: theme.colors.text.secondary,
    fontWeight: '700',
  },
  floatingCart: {
    position: 'absolute',
    bottom: 24,
    left: 12,
    right: 12,
    backgroundColor: theme.colors.primary,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
    ...theme.shadows.medium,
  },
  cartItemsCount: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 10,
    fontWeight: '800',
  },
  cartItemsPrice: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '900',
  },
  viewCartAction: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewCartText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '900',
    marginRight: 8,
  },
});

export default ProductDetailScreen;
