import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView,
  Image 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/RootNavigator';
import { useCartStore } from '../store/useCartStore';
import { 
  ArrowLeft, 
  MapPin, 
  ChevronRight, 
  CreditCard, 
  Check,
  Smartphone,
  Wallet
} from 'lucide-react-native';
import { theme } from '../theme';

const CheckoutScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { getTotal, clearCart } = useCartStore();
  const [paymentMethod, setPaymentMethod] = useState('UPI');

  const subtotal = getTotal();
  const deliveryFee = 25;
  const platformFee = 5;
  const total = subtotal + deliveryFee + platformFee;

  const handlePlaceOrder = () => {
    clearCart();
    navigation.navigate('OrderSuccess');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <ArrowLeft color={theme.colors.text.primary} size={24} strokeWidth={2.5} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.scroll}>
        {/* Delivery Address Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Delivery Address</Text>
          <TouchableOpacity style={styles.addressCard} activeOpacity={0.7}>
            <View style={styles.iconContainer}>
              <MapPin color={theme.colors.primary} size={20} strokeWidth={2.5} />
            </View>
            <View style={styles.addressInfo}>
              <Text style={styles.addressType}>Home</Text>
              <Text style={styles.addressText} numberOfLines={2}>
                Plot No. 1, Sector 1, Organic City, Near Green Park, 400001
              </Text>
            </View>
            <Text style={styles.changeText}>CHANGE</Text>
          </TouchableOpacity>
        </View>

        {/* Payment Methods Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Method</Text>
          
          <TouchableOpacity 
            style={[styles.paymentCard, paymentMethod === 'UPI' && styles.selectedPayment]} 
            onPress={() => setPaymentMethod('UPI')}
            activeOpacity={0.8}
          >
            <View style={[styles.paymentIcon, { backgroundColor: '#E1F5FE' }]}>
              <Smartphone color="#0288D1" size={20} strokeWidth={2.5} />
            </View>
            <Text style={styles.paymentName}>UPI (Google Pay / PhonePe)</Text>
            <View style={[styles.radio, paymentMethod === 'UPI' && styles.radioSelected]}>
              {paymentMethod === 'UPI' && <Check color="#fff" size={12} strokeWidth={4} />}
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.paymentCard, paymentMethod === 'Card' && styles.selectedPayment]} 
            onPress={() => setPaymentMethod('Card')}
            activeOpacity={0.8}
          >
            <View style={[styles.paymentIcon, { backgroundColor: '#FFF3E0' }]}>
              <CreditCard color="#FF9800" size={20} strokeWidth={2.5} />
            </View>
            <Text style={styles.paymentName}>Credit / Debit Card</Text>
            <View style={[styles.radio, paymentMethod === 'Card' && styles.radioSelected]}>
              {paymentMethod === 'Card' && <Check color="#fff" size={12} strokeWidth={4} />}
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.paymentCard, paymentMethod === 'Cash' && styles.selectedPayment]} 
            onPress={() => setPaymentMethod('Cash')}
            activeOpacity={0.8}
          >
            <View style={[styles.paymentIcon, { backgroundColor: '#E8F5E9' }]}>
              <Wallet color="#4CAF50" size={20} strokeWidth={2.5} />
            </View>
            <Text style={styles.paymentName}>Cash on Delivery</Text>
            <View style={[styles.radio, paymentMethod === 'Cash' && styles.radioSelected]}>
              {paymentMethod === 'Cash' && <Check color="#fff" size={12} strokeWidth={4} />}
            </View>
          </TouchableOpacity>
        </View>

        {/* Summary Bill Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Summary</Text>
          <View style={styles.billCard}>
            <View style={styles.billRow}>
              <Text style={styles.billLabel}>Item total</Text>
              <Text style={styles.billValue}>₹{subtotal}</Text>
            </View>
            <View style={styles.billRow}>
              <Text style={styles.billLabel}>Delivery fee</Text>
              <Text style={styles.billValue}>₹{deliveryFee}</Text>
            </View>
            <View style={styles.billRow}>
              <Text style={styles.billLabel}>Platform fee</Text>
              <Text style={styles.billValue}>₹{platformFee}</Text>
            </View>
            <View style={[styles.billRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>Amount to Pay</Text>
              <Text style={styles.totalValue}>₹{total}</Text>
            </View>
          </View>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Bottom Place Order Bar */}
      <View style={styles.bottomBar}>
        <View style={styles.bottomInfo}>
          <Text style={styles.bottomTotal}>₹{total}</Text>
          <Text style={styles.viewDetailedBill}>TOTAL PAYABLE</Text>
        </View>
        <TouchableOpacity 
          style={styles.payBtn}
          onPress={handlePlaceOrder}
        >
          <Text style={styles.payText}>Place Order</Text>
          <ChevronRight color="#fff" size={20} strokeWidth={3} />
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
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    marginLeft: 12,
    color: theme.colors.text.primary,
  },
  scroll: {
    flex: 1,
  },
  section: {
    marginTop: 12,
    padding: 16,
    backgroundColor: '#fff',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 16,
    color: theme.colors.text.primary,
  },
  addressCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9F9F9',
    padding: 12,
    borderRadius: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E8F5E9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addressInfo: {
    flex: 1,
    marginLeft: 12,
  },
  addressType: {
    fontSize: 14,
    fontWeight: '800',
    color: theme.colors.text.primary,
  },
  addressText: {
    fontSize: 12,
    color: theme.colors.text.secondary,
    marginTop: 2,
    fontWeight: '500',
  },
  changeText: {
    fontSize: 12,
    color: theme.colors.primary,
    fontWeight: '800',
  },
  paymentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#eee',
    marginBottom: 12,
    backgroundColor: '#fff',
  },
  selectedPayment: {
    borderColor: theme.colors.primary,
    backgroundColor: '#F7FFF8',
  },
  paymentIcon: {
    width: 36,
    height: 36,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  paymentName: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    color: theme.colors.text.primary,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioSelected: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  billCard: {
    backgroundColor: '#fff',
  },
  billRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  billLabel: {
    fontSize: 14,
    color: theme.colors.text.secondary,
    fontWeight: '500',
  },
  billValue: {
    fontSize: 14,
    color: theme.colors.text.primary,
    fontWeight: '700',
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 12,
    marginTop: 6,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '800',
    color: theme.colors.text.primary,
  },
  totalValue: {
    fontSize: 16,
    fontWeight: '800',
    color: theme.colors.text.primary,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingBottom: 34,
  },
  bottomInfo: {
    flex: 1,
  },
  bottomTotal: {
    fontSize: 18,
    fontWeight: '900',
    color: theme.colors.text.primary,
  },
  viewDetailedBill: {
    fontSize: 10,
    color: theme.colors.text.secondary,
    fontWeight: '800',
    marginTop: 2,
  },
  payBtn: {
    backgroundColor: theme.colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 10,
  },
  payText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 16,
    marginRight: 6,
  },
});

export default CheckoutScreen;
