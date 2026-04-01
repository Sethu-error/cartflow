import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Product } from '../types';
import { Plus, Minus } from 'lucide-react-native';
import { theme } from '../theme';
import { useCartStore } from '../store/useCartStore';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/RootNavigator';

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAdd }) => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { items, updateQuantity } = useCartStore();
  const cartItem = items.find(item => item.id === product.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  return (
    <TouchableOpacity 
      style={styles.card} 
      activeOpacity={0.9}
      onPress={() => navigation.navigate('ProductDetail', { product })}
    >
      <View style={styles.imageContainer}>
        {product.discountLabel && (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>{product.discountLabel}</Text>
          </View>
        )}
        <Image source={{ uri: product.image }} style={styles.image} resizeMode="contain" />
      </View>
      <View style={styles.content}>
        {product.brand && <Text style={styles.brand}>{product.brand}</Text>}
        <Text style={styles.name} numberOfLines={2}>{product.name}</Text>
        <Text style={styles.weight}>{product.weight}</Text>
        <View style={styles.footer}>
          <View>
            <View style={styles.priceRow}>
              <Text style={styles.price}>₹{product.price}</Text>
              {product.originalPrice && product.originalPrice > product.price && (
                <Text style={styles.originalPrice}>₹{product.originalPrice}</Text>
              )}
            </View>
          </View>
          
          {quantity > 0 ? (
            <View style={styles.quantityContainer}>
              <TouchableOpacity 
                style={styles.qtyButton}
                onPress={(e) => {
                  e.stopPropagation();
                  updateQuantity(product.id, quantity - 1);
                }}
              >
                <Minus color="#fff" size={14} strokeWidth={3} />
              </TouchableOpacity>
              <Text style={styles.quantityText}>{quantity}</Text>
              <TouchableOpacity 
                style={styles.qtyButton}
                onPress={(e) => {
                  e.stopPropagation();
                  updateQuantity(product.id, quantity + 1);
                }}
              >
                <Plus color="#fff" size={14} strokeWidth={3} />
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity 
              style={styles.addButton} 
              onPress={(e) => {
                e.stopPropagation();
                onAdd(product);
              }}
            >
              <Text style={styles.addButtonText}>ADD</Text>
              {product.options && (
                <View style={styles.optionsBadge}>
                  <Text style={styles.optionsText}>{product.options} options</Text>
                </View>
              )}
            </TouchableOpacity>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 12,
    margin: 8,
    flex: 1,
    borderWidth: 1,
    borderColor: '#eee',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  imageContainer: {
    width: '100%',
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    overflow: 'hidden',
  },
  image: {
    width: '85%',
    height: '85%',
  },
  discountBadge: {
    position: 'absolute',
    top: 0,
    left: 0,
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderBottomRightRadius: 12,
    zIndex: 2,
  },
  discountText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '800',
  },
  content: {
    flex: 1,
  },
  brand: {
    fontSize: 10,
    color: theme.colors.text.muted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
    fontWeight: '600',
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: theme.colors.text.primary,
    height: 40,
    lineHeight: 20,
  },
  weight: {
    fontSize: 12,
    color: theme.colors.text.muted,
    marginVertical: 4,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  priceRow: {
    flexDirection: 'column',
  },
  price: {
    fontSize: 15,
    fontWeight: '800',
    color: theme.colors.text.primary,
  },
  originalPrice: {
    fontSize: 12,
    color: theme.colors.text.muted,
    textDecorationLine: 'line-through',
    marginTop: -2,
  },
  addButton: {
    borderWidth: 1,
    borderColor: theme.colors.primary,
    borderRadius: 10,
    paddingHorizontal: 18,
    paddingVertical: 8,
    backgroundColor: '#fff',
    minWidth: 70,
    alignItems: 'center',
    position: 'relative',
  },
  addButtonText: {
    color: theme.colors.primary,
    fontSize: 13,
    fontWeight: '900',
  },
  optionsBadge: {
    position: 'absolute',
    bottom: -6,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 6,
    paddingHorizontal: 4,
    paddingVertical: 1,
  },
  optionsText: {
    fontSize: 8,
    color: theme.colors.text.muted,
    fontWeight: '600',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.primary,
    borderRadius: 10,
    minWidth: 80,
    justifyContent: 'space-between',
  },
  qtyButton: {
    padding: 8,
  },
  quantityText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '900',
  },
});

export default ProductCard;
