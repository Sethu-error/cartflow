import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView,
  Image,
  TextInput 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/RootNavigator';
import { useCartStore } from '../store/useCartStore';
import { 
  ArrowLeft, 
  ChevronRight, 
  Minus,
  Plus,
  AlertCircle,
  HelpCircle,
  Gift,
  Check
} from 'lucide-react-native';
import { theme } from '../theme';
import { PRODUCTS } from '../data/products';

const CartScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { items, updateQuantity, getTotal } = useCartStore();

  const subtotal = getTotal();
  const deliveryFee = 0; // FREE in screenshot
  const discount = 444; // Example from screenshot
  const platformFee = 444; // Example from screenshot
  const total = subtotal; // Matching payable amount in screenshot
  const savings = 99; // Example from screenshot

  const suggestions = PRODUCTS.filter(p => !items.find(i => i.id === p.id));

  if (items.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <ArrowLeft color={theme.colors.text.primary} size={24} strokeWidth={2.5} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Review Cart</Text>
        </View>
        <View style={styles.emptyContainer}>
          <Image 
            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/11329/11329060.png' }} 
            style={styles.emptyImage} 
          />
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <TouchableOpacity 
            style={styles.browseButton}
            onPress={() => navigation.navigate('ProductList')}
          >
            <Text style={styles.browseButtonText}>Browse Products</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <ArrowLeft color={theme.colors.text.primary} size={24} strokeWidth={2.5} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Review Cart</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.scroll}>
        {/* Savings Banner */}
        <View style={styles.savingsBanner}>
          <Text style={styles.savingsText}>You are saving ₹{savings} with this order!</Text>
        </View>

        {/* Delay Warning */}
        <View style={styles.delayWarning}>
          <AlertCircle size={20} color="#F59E0B" />
          <View style={styles.delayTextContainer}>
            <Text style={styles.delayTitle}>Your order might be delayed due to high demand</Text>
          </View>
        </View>

        {/* Items List */}
        <View style={styles.itemsSection}>
          {items.map(item => (
            <View key={item.id} style={styles.cartItem}>
              <View style={styles.itemImageContainer}>
                <Image source={{ uri: item.image }} style={styles.itemImage} resizeMode="contain" />
              </View>
              <View style={styles.itemDetails}>
                <Text style={styles.itemName} numberOfLines={2}>{item.name}</Text>
                <Text style={styles.itemWeight}>{item.weight}</Text>
              </View>
              <View style={styles.itemActions}>
                <View style={styles.quantityPill}>
                  <TouchableOpacity onPress={() => updateQuantity(item.id, item.quantity - 1)} style={styles.qtyAction}>
                    <Minus size={14} color={theme.colors.primary} strokeWidth={3} />
                  </TouchableOpacity>
                  <Text style={styles.qtyValue}>{item.quantity}</Text>
                  <TouchableOpacity onPress={() => updateQuantity(item.id, item.quantity + 1)} style={styles.qtyAction}>
                    <Plus size={14} color={theme.colors.primary} strokeWidth={3} />
                  </TouchableOpacity>
                </View>
                <View style={styles.itemPriceRow}>
                  <Text style={styles.itemPrice}>₹{item.price}</Text>
                  <Text style={styles.itemOldPrice}>₹{item.price}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Did you forget? */}
        <View style={styles.suggestionsSection}>
          <Text style={styles.sectionTitle}>Did you forget?</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalScroll}>
            {suggestions.map(item => (
              <View key={item.id} style={styles.suggestionCard}>
                {item.discountLabel && (
                  <View style={styles.suggDiscount}>
                    <Text style={styles.suggDiscountText}>{item.discountLabel.split(' ')[0]}</Text>
                    <Text style={styles.suggDiscountText}>OFF</Text>
                  </View>
                )}
                <Image source={{ uri: item.image }} style={styles.suggestionImage} resizeMode="contain" />
                <Text style={styles.brandName}>{item.brand}</Text>
                <Text style={styles.suggestionName} numberOfLines={2}>{item.name}</Text>
                <Text style={styles.suggestionWeight}>{item.weight || item.unit}</Text>
                <View style={styles.suggestionFooter}>
                  <View style={styles.suggPriceRow}>
                    <Text style={styles.suggPrice}>₹{item.price}</Text>
                    <Text style={styles.suggOldPrice}>₹{item.price}</Text>
                  </View>
                  <TouchableOpacity 
                    style={[styles.addBtn, item.options ? styles.optionsBtn : null]} 
                    onPress={() => useCartStore.getState().addItem(item)}
                  >
                    <Text style={[styles.addBtnText, item.options ? styles.optionsBtnText : null]}>
                      {item.options ? `${item.options} options` : 'Add'}
                    </Text>
                    {item.options && <ChevronRight size={12} color="#fff" />}
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Coupons Section */}
        <View style={styles.couponsSection}>
          <View style={styles.couponsHeader}>
            <Gift size={18} color={theme.colors.primary} strokeWidth={2.5} />
            <Text style={styles.couponsTitle}>Top coupons for you</Text>
            <Gift size={18} color={theme.colors.primary} strokeWidth={2.5} />
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.couponsList}>
            <View style={styles.couponCard}>
              <View style={styles.couponCircle}><Text style={styles.couponCircleText}>₹250 OFF</Text></View>
              <Text style={styles.couponSub}>Add items worth ₹20 to avail this offer</Text>
              <Text style={styles.couponCode}>ABCDEFGHI</Text>
              <TouchableOpacity><Text style={styles.applyText}>APPLY</Text></TouchableOpacity>
            </View>
            <View style={[styles.couponCard, styles.appliedCoupon]}>
              <View style={styles.couponCircle}><Text style={styles.couponCircleText}>₹250 OFF</Text></View>
              <Text style={styles.couponSub}>Upto ₹120 on orders above ₹1200</Text>
              <Text style={styles.couponCode}>ABCDEFGHI</Text>
              <TouchableOpacity style={styles.appliedBtn}><Check size={14} color="#fff" strokeWidth={4} /><Text style={styles.appliedText}>APPLIED</Text></TouchableOpacity>
            </View>
          </ScrollView>
          <View style={styles.couponSavings}>
            <Text>🎉 You are <Text style={styles.boldGreen}>saving ₹250</Text> with this coupon 🎉</Text>
          </View>
          <TouchableOpacity style={styles.viewMoreCoupons}>
            <Text style={styles.viewMoreText}>View more coupons and offers</Text>
            <ChevronRight size={16} color={theme.colors.text.muted} />
          </TouchableOpacity>
        </View>

        {/* Cashback Banner */}
        <View style={styles.cashbackBanner}>
          <View style={styles.cashbackIcon}><Image source={{ uri: 'https://cdn-icons-png.flaticon.com/512/639/639365.png' }} style={styles.cashIcon} /></View>
          <View>
            <Text style={styles.cashbackTitle}>Yay! You've received a cashback of ₹200</Text>
            <Text style={styles.cashbackSub}>The cashback will be added in your Aforro wallet</Text>
          </View>
        </View>

        {/* Delivery Instructions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Delivery instructions</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalScroll}>
            <TouchableOpacity style={styles.instructionPill}>
              <Image source={{ uri: 'https://cdn-icons-png.flaticon.com/512/1048/1048953.png' }} style={styles.instIcon} />
              <Text style={styles.instText}>Don't ring the bell</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.instructionPill}>
              <Image source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3059/3059502.png' }} style={styles.instIcon} />
              <Text style={styles.instText}>Don't call</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.instructionPill}>
              <Image source={{ uri: 'https://cdn-icons-png.flaticon.com/512/2554/2554042.png' }} style={styles.instIcon} />
              <Text style={styles.instText}>Leave order with guard</Text>
            </TouchableOpacity>
          </ScrollView>
          <TextInput placeholder="Type in any other instructions..." style={styles.instInput} />
        </View>

        {/* Detailed Bill Section */}
        <View style={styles.billSection}>
          <View style={styles.billItem}>
            <View style={styles.billLabelRow}>
              <HelpCircle size={14} color={theme.colors.text.muted} />
              <Text style={styles.billLabel}>Item total</Text>
              <View style={styles.savedBadge}><Text style={styles.savedBadgeText}>Saved ₹20</Text></View>
            </View>
            <Text style={styles.billValue}>₹444</Text>
          </View>
          <View style={styles.billItem}>
            <View style={styles.billLabelRow}>
              <HelpCircle size={14} color={theme.colors.text.muted} />
              <Text style={styles.billLabel}>Delivery fee</Text>
            </View>
            <Text style={styles.billValue}><Text style={styles.oldPriceBill}>₹444</Text> <Text style={styles.freeText}>FREE</Text></Text>
          </View>
          <View style={styles.deliverySubText}><Text style={styles.deliverySubTextInner}>Add items worth ₹20 to get free delivery</Text></View>
          <View style={styles.billItem}>
            <View style={styles.billLabelRow}>
              <Gift size={14} color={theme.colors.text.muted} />
              <Text style={styles.billLabel}>Discount</Text>
            </View>
            <Text style={styles.billValue}>-₹444</Text>
          </View>
          <View style={styles.billItem}>
            <View style={styles.billLabelRow}>
              <Gift size={14} color={theme.colors.text.muted} />
              <Text style={styles.billLabel}>Platform fee</Text>
            </View>
            <Text style={styles.billValue}>-₹444</Text>
          </View>
          <View style={styles.totalPayableRow}>
            <Text style={styles.totalPayableLabel}>Total payable amount</Text>
            <Text style={styles.totalPayableValue}>₹444</Text>
          </View>
        </View>

        {/* Repeat Savings Banner */}
        <View style={[styles.savingsBanner, styles.bottomSavings]}>
          <Text style={styles.savingsText}>You are saving ₹99 with this order!</Text>
        </View>

        {/* Cancellation Policy */}
        <View style={styles.policyCard}>
          <Text style={styles.policyTitle}>Cancellation policy</Text>
          <Text style={styles.policyText}>You can cancel your order for free within the first 90 seconds. After that, a cancellation fee will apply.</Text>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Sticky Checkout Bar */}
      <View style={styles.checkoutBar}>
        <View style={styles.checkoutBarLeft}>
          <Text style={styles.payableAmount}>₹{total}</Text>
          <View style={styles.totalItemsRow}>
            <Text style={styles.totalItemsText}>{items.length} ITEM{items.length > 1 ? 'S' : ''}</Text>
            <View style={styles.verticalDivider} />
            <Text style={styles.viewDetailedBill}>VIEW DETAILED BILL</Text>
          </View>
        </View>
        <TouchableOpacity 
          style={styles.proceedButton}
          onPress={() => navigation.navigate('Checkout')}
        >
          <Text style={styles.proceedText}>Proceed to Pay</Text>
          <ChevronRight size={20} color="#fff" strokeWidth={3} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F2F4',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '900',
    marginLeft: 12,
    color: theme.colors.text.primary,
    flex: 1,
    textAlign: 'center',
    marginRight: 40,
  },
  scroll: {
    flex: 1,
  },
  savingsBanner: {
    backgroundColor: '#E8F3FF',
    padding: 14,
    alignItems: 'center',
  },
  savingsText: {
    color: '#2563EB',
    fontWeight: '900',
    fontSize: 14,
  },
  delayWarning: {
    backgroundColor: '#FFFBEB',
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FEF3C7',
    marginHorizontal: 12,
    marginTop: 12,
    borderRadius: 12,
  },
  delayTextContainer: {
    marginLeft: 12,
    flex: 1,
  },
  delayTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#92400E',
    lineHeight: 18,
  },
  itemsSection: {
    backgroundColor: '#fff',
    padding: 16,
    marginTop: 12,
    borderRadius: 16,
    marginHorizontal: 12,
  },
  cartItem: {
    flexDirection: 'row',
    marginBottom: 20,
    alignItems: 'center',
  },
  itemImageContainer: {
    width: 60,
    height: 60,
    backgroundColor: '#F9F9F9',
    borderRadius: 12,
    padding: 6,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  itemImage: {
    width: '100%',
    height: '100%',
  },
  itemDetails: {
    flex: 1,
    marginLeft: 14,
  },
  itemName: {
    fontSize: 14,
    fontWeight: '800',
    color: theme.colors.text.primary,
    lineHeight: 20,
  },
  itemWeight: {
    fontSize: 12,
    color: theme.colors.text.muted,
    marginTop: 4,
    fontWeight: '600',
  },
  itemActions: {
    alignItems: 'flex-end',
    marginLeft: 12,
  },
  quantityPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: theme.colors.primary,
    padding: 2,
    width: 90,
    justifyContent: 'space-between',
  },
  qtyAction: {
    padding: 8,
  },
  qtyValue: {
    fontSize: 15,
    fontWeight: '900',
    color: theme.colors.primary,
  },
  itemPriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  itemPrice: {
    fontSize: 15,
    fontWeight: '900',
    color: theme.colors.text.primary,
  },
  itemOldPrice: {
    fontSize: 12,
    color: theme.colors.text.muted,
    textDecorationLine: 'line-through',
    marginLeft: 6,
    fontWeight: '500',
  },
  suggestionsSection: {
    backgroundColor: '#fff',
    marginTop: 12,
    padding: 16,
    borderRadius: 16,
    marginHorizontal: 12,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '900',
    marginBottom: 16,
    color: theme.colors.text.primary,
  },
  horizontalScroll: {
    paddingRight: 16,
  },
  suggestionCard: {
    width: 140,
    marginRight: 16,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 10,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  suggDiscount: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#0284C7',
    paddingHorizontal: 6,
    paddingVertical: 4,
    borderRadius: 6,
    zIndex: 1,
  },
  suggDiscountText: {
    color: '#fff',
    fontSize: 9,
    fontWeight: '900',
    textAlign: 'center',
  },
  suggestionImage: {
    width: 100,
    height: 100,
    alignSelf: 'center',
    marginTop: 10,
  },
  brandName: {
    fontSize: 11,
    color: theme.colors.text.muted,
    marginTop: 10,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  suggestionName: {
    fontSize: 13,
    fontWeight: '800',
    color: theme.colors.text.primary,
    height: 36,
    marginTop: 4,
    lineHeight: 18,
  },
  suggestionWeight: {
    fontSize: 11,
    color: theme.colors.text.muted,
    marginTop: 6,
    fontWeight: '500',
  },
  suggestionFooter: {
    marginTop: 10,
  },
  suggPriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  suggPrice: {
    fontSize: 14,
    fontWeight: '900',
    color: theme.colors.text.primary,
  },
  suggOldPrice: {
    fontSize: 12,
    color: theme.colors.text.muted,
    textDecorationLine: 'line-through',
    marginLeft: 6,
  },
  addBtn: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  optionsBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  addBtnText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '900',
  },
  optionsBtnText: {
    marginRight: 4,
  },
  couponsSection: {
    backgroundColor: '#fff',
    marginTop: 12,
    padding: 16,
    borderRadius: 16,
    marginHorizontal: 12,
  },
  couponsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  couponsTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: theme.colors.primary,
    marginHorizontal: 10,
  },
  couponsList: {
    paddingRight: 16,
  },
  couponCard: {
    width: 160,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    borderRadius: 20,
    padding: 16,
    marginRight: 14,
    alignItems: 'center',
    borderStyle: 'dashed',
    backgroundColor: '#F9FAFB',
  },
  couponCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#0284C7',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    elevation: 2,
  },
  couponCircleText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '900',
    textAlign: 'center',
  },
  couponSub: {
    fontSize: 10,
    textAlign: 'center',
    color: '#EF4444',
    height: 32,
    fontWeight: '600',
    lineHeight: 14,
  },
  couponCode: {
    fontSize: 13,
    fontWeight: '900',
    marginVertical: 10,
    color: theme.colors.text.primary,
  },
  applyText: {
    color: '#F59E0B',
    fontWeight: '900',
    fontSize: 13,
  },
  appliedCoupon: {
    borderColor: '#F59E0B',
    backgroundColor: '#FFFBEB',
  },
  appliedBtn: {
    backgroundColor: '#F59E0B',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  appliedText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '900',
    marginLeft: 6,
  },
  couponSavings: {
    alignItems: 'center',
    marginTop: 20,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  boldGreen: {
    fontWeight: '900',
    color: theme.colors.primary,
  },
  viewMoreCoupons: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 14,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  viewMoreText: {
    fontSize: 14,
    color: theme.colors.text.muted,
    fontWeight: '700',
  },
  cashbackBanner: {
    backgroundColor: '#fff',
    marginTop: 12,
    padding: 18,
    borderRadius: 16,
    marginHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8F3FF',
  },
  cashbackIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E8F3FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  cashIcon: {
    width: 26,
    height: 26,
  },
  cashbackTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: theme.colors.text.primary,
  },
  cashbackSub: {
    fontSize: 12,
    color: theme.colors.text.muted,
    marginTop: 4,
    fontWeight: '500',
  },
  section: {
    backgroundColor: '#fff',
    marginTop: 12,
    padding: 16,
    borderRadius: 16,
    marginHorizontal: 12,
  },
  instructionPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  instIcon: {
    width: 16,
    height: 16,
    marginRight: 8,
  },
  instText: {
    fontSize: 12,
    fontWeight: '800',
    color: theme.colors.text.secondary,
  },
  instInput: {
    marginTop: 16,
    fontSize: 14,
    color: theme.colors.text.primary,
    backgroundColor: '#F9FAFB',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    fontWeight: '500',
  },
  billSection: {
    backgroundColor: '#fff',
    marginTop: 12,
    padding: 20,
    borderRadius: 16,
    marginHorizontal: 12,
  },
  billItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  billLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  billLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: theme.colors.text.secondary,
    marginLeft: 10,
  },
  savedBadge: {
    backgroundColor: '#FFEDD5',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginLeft: 10,
  },
  savedBadgeText: {
    fontSize: 10,
    color: '#EA580C',
    fontWeight: '900',
  },
  billValue: {
    fontSize: 15,
    fontWeight: '800',
    color: theme.colors.text.primary,
  },
  oldPriceBill: {
    color: theme.colors.text.muted,
    textDecorationLine: 'line-through',
    fontWeight: '600',
    marginRight: 6,
  },
  freeText: {
    color: '#EA580C',
    fontWeight: '900',
  },
  deliverySubText: {
    marginBottom: 14,
    marginTop: -10,
    marginLeft: 32,
  },
  deliverySubTextInner: {
    fontSize: 11,
    color: '#EA580C',
    fontWeight: '700',
  },
  totalPayableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingTop: 20,
    marginTop: 6,
  },
  totalPayableLabel: {
    fontSize: 18,
    fontWeight: '900',
    color: theme.colors.text.primary,
  },
  totalPayableValue: {
    fontSize: 18,
    fontWeight: '1000',
    color: theme.colors.text.primary,
  },
  bottomSavings: {
    marginTop: 12,
    borderRadius: 16,
    marginHorizontal: 12,
    marginBottom: 12,
  },
  policyCard: {
    padding: 20,
    backgroundColor: '#fff',
    marginTop: 12,
    borderRadius: 16,
    marginHorizontal: 12,
  },
  policyTitle: {
    fontSize: 15,
    fontWeight: '900',
    color: theme.colors.text.primary,
    marginBottom: 8,
  },
  policyText: {
    fontSize: 12,
    color: theme.colors.text.muted,
    lineHeight: 18,
    fontWeight: '500',
  },
  checkoutBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    alignItems: 'center',
    ...theme.shadows.large,
  },
  checkoutBarLeft: {
    flex: 1,
  },
  payableAmount: {
    fontSize: 20,
    fontWeight: '1000',
    color: theme.colors.text.primary,
  },
  totalItemsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  totalItemsText: {
    fontSize: 12,
    fontWeight: '900',
    color: theme.colors.primary,
  },
  verticalDivider: {
    width: 1,
    height: 12,
    backgroundColor: '#ddd',
    marginHorizontal: 8,
  },
  viewDetailedBill: {
    fontSize: 11,
    fontWeight: '900',
    color: theme.colors.primary,
    letterSpacing: 0.5,
  },
  proceedButton: {
    backgroundColor: theme.colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 16,
    elevation: 4,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  proceedText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '900',
    marginRight: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
    backgroundColor: '#fff',
  },
  emptyImage: {
    width: 180,
    height: 180,
    marginBottom: 24,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: theme.colors.text.muted,
    marginBottom: 24,
  },
  browseButton: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 10,
  },
  browseButtonText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 15,
  },
});

export default CartScreen;
