import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/RootNavigator';
import { CheckCircle, ArrowRight } from 'lucide-react-native';
import { theme } from '../theme';

const OrderSuccessScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <View style={styles.iconBg}>
            <CheckCircle size={80} color={theme.colors.primary} strokeWidth={2.5} />
          </View>
        </View>
        
        <Text style={styles.title}>Order Placed Successfully!</Text>
        <Text style={styles.subtitle}>
          Your order will be delivered in 8 mins. You can track your order status in real-time.
        </Text>

        <View style={styles.orderDetailsCard}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Order ID</Text>
            <Text style={styles.detailValue}>#AF-7721094</Text>
          </View>
          <View style={[styles.detailRow, { marginBottom: 0 }]}>
            <Text style={styles.detailLabel}>Payment</Text>
            <Text style={styles.detailValue}>UPI (Success)</Text>
          </View>
        </View>

        <TouchableOpacity 
          style={styles.trackBtn}
          onPress={() => navigation.navigate('OrderTracking')}
          activeOpacity={0.8}
        >
          <Text style={styles.trackBtnText}>Track Order</Text>
          <ArrowRight color="#fff" size={20} strokeWidth={3} />
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.homeBtn}
          onPress={() => navigation.reset({
            index: 0,
            routes: [{ name: 'ProductList' }],
          })}
        >
          <Text style={styles.homeBtnText}>Back to Home</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  iconContainer: {
    marginBottom: 32,
  },
  iconBg: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#F7FFF8',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8F5E9',
  },
  title: {
    fontSize: 22,
    fontWeight: '900',
    textAlign: 'center',
    color: theme.colors.text.primary,
  },
  subtitle: {
    fontSize: 14,
    color: theme.colors.text.secondary,
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 22,
    fontWeight: '500',
  },
  orderDetailsCard: {
    width: '100%',
    backgroundColor: '#F9F9F9',
    borderRadius: 16,
    padding: 20,
    marginTop: 40,
    borderWidth: 1,
    borderColor: '#eee',
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  detailLabel: {
    fontSize: 13,
    color: theme.colors.text.muted,
    fontWeight: '600',
  },
  detailValue: {
    fontSize: 13,
    fontWeight: '800',
    color: theme.colors.text.primary,
  },
  trackBtn: {
    width: '100%',
    backgroundColor: theme.colors.primary,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    marginTop: 40,
    ...theme.shadows.medium,
  },
  trackBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '900',
    marginRight: 10,
  },
  homeBtn: {
    marginTop: 24,
    padding: 10,
  },
  homeBtnText: {
    color: theme.colors.primary,
    fontSize: 15,
    fontWeight: '800',
  },
});

export default OrderSuccessScreen;
