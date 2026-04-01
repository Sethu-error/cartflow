import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/RootNavigator';
import { MapPin, Package, Truck, CheckCircle2, Phone, MessageCircle, ArrowLeft } from 'lucide-react-native';
import { theme } from '../theme';

const OrderTrackingScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const trackingSteps = [
    { id: 1, title: 'Order Placed', time: '10:00 AM', completed: true, icon: Package },
    { id: 2, title: 'Order Processed', time: '10:05 AM', completed: true, icon: CheckCircle2 },
    { id: 3, title: 'Out for Delivery', time: '10:15 AM', completed: true, icon: Truck },
    { id: 4, title: 'Delivered', time: 'Pending', completed: false, icon: MapPin },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <ArrowLeft color={theme.colors.text.primary} size={24} strokeWidth={2.5} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Track Order</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Map Area */}
        <View style={styles.mapArea}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1000' }} 
            style={styles.mapImage}
          />
          <View style={styles.mapOverlay}>
            <View style={styles.driverMarker}>
              <Truck color="#fff" size={20} strokeWidth={2.5} />
            </View>
            <View style={styles.destinationMarker}>
              <MapPin color={theme.colors.error} size={30} fill={theme.colors.error} />
            </View>
          </View>
        </View>

        <View style={styles.content}>
          {/* Driver Card */}
          <View style={styles.driverCard}>
            <View style={styles.driverHeader}>
              <View style={styles.driverAvatar}>
                <Text style={styles.driverInitials}>RK</Text>
              </View>
              <View style={styles.driverInfo}>
                <Text style={styles.driverName}>Rahul Kumar</Text>
                <Text style={styles.driverRole}>Your Delivery Partner</Text>
              </View>
              <View style={styles.driverActions}>
                <TouchableOpacity style={styles.actionBtn}>
                  <Phone color={theme.colors.primary} size={20} strokeWidth={2.5} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionBtn}>
                  <MessageCircle color={theme.colors.primary} size={20} strokeWidth={2.5} />
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.arrivalBadge}>
              <Clock size={16} color={theme.colors.primary} strokeWidth={3} />
              <Text style={styles.arrivalText}>Arriving in 8 mins</Text>
            </View>
          </View>

          {/* Tracking Timeline */}
          <View style={styles.timelineCard}>
            <Text style={styles.timelineTitle}>Tracking Details</Text>
            {trackingSteps.map((step, index) => {
              const Icon = step.icon;
              const isLast = index === trackingSteps.length - 1;
              
              return (
                <View key={step.id} style={styles.stepRow}>
                  <View style={styles.stepIconCol}>
                    <View style={[
                      styles.stepIcon,
                      step.completed ? styles.stepIconActive : styles.stepIconPending
                    ]}>
                      <Icon 
                        color={step.completed ? '#fff' : theme.colors.text.muted} 
                        size={18} 
                        strokeWidth={2.5}
                      />
                    </View>
                    {!isLast && (
                      <View style={[
                        styles.stepLine,
                        step.completed ? styles.stepLineActive : styles.stepLinePending
                      ]} />
                    )}
                  </View>
                  <View style={styles.stepContent}>
                    <Text style={[
                      styles.stepTitle,
                      !step.completed && styles.stepTitlePending
                    ]}>
                      {step.title}
                    </Text>
                    <Text style={styles.stepTime}>{step.time}</Text>
                  </View>
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.homeBtn}
          onPress={() => navigation.reset({
            index: 0,
            routes: [{ name: 'ProductList' }],
          })}
        >
          <Text style={styles.homeBtnText}>Go to Home</Text>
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
  mapArea: {
    height: 300,
    width: '100%',
    position: 'relative',
  },
  mapImage: {
    width: '100%',
    height: '100%',
    opacity: 0.8,
  },
  mapOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  driverMarker: {
    backgroundColor: theme.colors.primary,
    padding: 10,
    borderRadius: 20,
    position: 'absolute',
    top: '40%',
    left: '30%',
    ...theme.shadows.medium,
  },
  destinationMarker: {
    position: 'absolute',
    top: '60%',
    right: '25%',
  },
  content: {
    padding: 16,
    marginTop: -40,
  },
  driverCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    ...theme.shadows.medium,
    marginBottom: 16,
  },
  driverHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  driverAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F1F2F4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  driverInitials: {
    fontSize: 16,
    fontWeight: '800',
    color: theme.colors.primary,
  },
  driverInfo: {
    flex: 1,
    marginLeft: 12,
  },
  driverName: {
    fontSize: 16,
    fontWeight: '800',
    color: theme.colors.text.primary,
  },
  driverRole: {
    fontSize: 12,
    color: theme.colors.text.secondary,
    fontWeight: '500',
  },
  driverActions: {
    flexDirection: 'row',
  },
  actionBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F7FFF8',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
    borderWidth: 1,
    borderColor: '#E8F5E9',
  },
  arrivalBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7FFF8',
    padding: 12,
    borderRadius: 12,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#E8F5E9',
  },
  arrivalText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '800',
    color: theme.colors.primary,
  },
  timelineCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    ...theme.shadows.small,
  },
  timelineTitle: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 20,
    color: theme.colors.text.primary,
  },
  stepRow: {
    flexDirection: 'row',
  },
  stepIconCol: {
    alignItems: 'center',
    marginRight: 16,
  },
  stepIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  stepIconActive: {
    backgroundColor: theme.colors.primary,
  },
  stepIconPending: {
    backgroundColor: '#F1F2F4',
    borderWidth: 1,
    borderColor: '#eee',
  },
  stepLine: {
    width: 2,
    height: 40,
    marginVertical: -2,
  },
  stepLineActive: {
    backgroundColor: theme.colors.primary,
  },
  stepLinePending: {
    backgroundColor: '#eee',
  },
  stepContent: {
    flex: 1,
    paddingTop: 6,
    paddingBottom: 24,
  },
  stepTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: theme.colors.text.primary,
  },
  stepTitlePending: {
    color: theme.colors.text.muted,
  },
  stepTime: {
    fontSize: 12,
    color: theme.colors.text.secondary,
    marginTop: 2,
    fontWeight: '500',
  },
  footer: {
    padding: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingBottom: 34,
  },
  homeBtn: {
    backgroundColor: '#fff',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.primary,
  },
  homeBtnText: {
    color: theme.colors.primary,
    fontWeight: '800',
    fontSize: 16,
  },
});

export default OrderTrackingScreen;
