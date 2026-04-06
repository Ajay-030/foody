import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, BORDER_RADIUS } from '../constants/theme';

const ProfileScreen = () => {
  const [activeTab, setActiveTab] = useState('details');
  const [isEditing, setIsEditing] = useState(false);

  // Mock user data
  const [userProfile, setUserProfile] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 234 567 8900',
    address: '123 Food Street, Restaurant City, RC 12345',
    memberSince: 'January 2024',
  });

  // Temporary edit state
  const [editProfile, setEditProfile] = useState(userProfile);

  const handleEditPress = () => {
    if (isEditing) {
      // Save changes
      setUserProfile(editProfile);
      setIsEditing(false);
      Alert.alert('Success', 'Profile updated successfully!');
    } else {
      // Start editing
      setEditProfile(userProfile);
      setIsEditing(true);
    }
  };

  const handleCancelEdit = () => {
    setEditProfile(userProfile);
    setIsEditing(false);
  };

  const updateEditProfile = (field, value) => {
    setEditProfile(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Mock order data
  const orders = [
    {
      id: 'ORD001',
      date: '2024-04-05',
      status: 'Delivered',
      total: '₹1,299',
      items: ['Burger', 'Fries', 'Coke'],
    },
    {
      id: 'ORD002',
      date: '2024-04-03',
      status: 'Delivered',
      total: '₹925',
      items: ['Pizza', 'Garlic Bread'],
    },
    {
      id: 'ORD003',
      date: '2024-04-01',
      status: 'In Progress',
      total: '₹1,637',
      items: ['Pasta', 'Salad', 'Juice'],
    },
  ];

  const renderProfileDetails = () => (
    <View style={styles.contentContainer}>
      <View style={styles.profileHeader}>
        <View style={styles.avatarContainer}>
          <Ionicons name="person" size={40} color={COLORS.primary} />
        </View>
        {isEditing ? (
          <TextInput
            style={styles.profileNameInput}
            value={editProfile.name}
            onChangeText={(value) => updateEditProfile('name', value)}
            placeholder="Name"
          />
        ) : (
          <Text style={styles.profileName}>{userProfile.name}</Text>
        )}
        <Text style={styles.memberSince}>Member since {userProfile.memberSince}</Text>
      </View>

      <View style={styles.detailsSection}>
        <View style={styles.detailItem}>
          <Ionicons name="mail" size={20} color={COLORS.muted} />
          {isEditing ? (
            <TextInput
              style={styles.detailInput}
              value={editProfile.email}
              onChangeText={(value) => updateEditProfile('email', value)}
              placeholder="Email"
              keyboardType="email-address"
            />
          ) : (
            <Text style={styles.detailText}>{userProfile.email}</Text>
          )}
        </View>
        <View style={styles.detailItem}>
          <Ionicons name="call" size={20} color={COLORS.muted} />
          {isEditing ? (
            <TextInput
              style={styles.detailInput}
              value={editProfile.phone}
              onChangeText={(value) => updateEditProfile('phone', value)}
              placeholder="Phone"
              keyboardType="phone-pad"
            />
          ) : (
            <Text style={styles.detailText}>{userProfile.phone}</Text>
          )}
        </View>
        <View style={styles.detailItem}>
          <Ionicons name="location" size={20} color={COLORS.muted} />
          {isEditing ? (
            <TextInput
              style={[styles.detailInput, styles.addressInput]}
              value={editProfile.address}
              onChangeText={(value) => updateEditProfile('address', value)}
              placeholder="Address"
              multiline
            />
          ) : (
            <Text style={styles.detailText}>{userProfile.address}</Text>
          )}
        </View>
      </View>

      <View style={styles.buttonContainer}>
        {isEditing ? (
          <>
            <TouchableOpacity style={styles.cancelButton} onPress={handleCancelEdit}>
              <Ionicons name="close-outline" size={20} color={COLORS.text} />
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.saveButton} onPress={handleEditPress}>
              <Ionicons name="checkmark-outline" size={20} color={COLORS.card} />
              <Text style={styles.saveButtonText}>Save</Text>
            </TouchableOpacity>
          </>
        ) : (
          <TouchableOpacity style={styles.editButton} onPress={handleEditPress}>
            <Ionicons name="create-outline" size={20} color={COLORS.card} />
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  const renderMyOrders = () => (
    <View style={styles.contentContainer}>
      <Text style={styles.sectionTitle}>Order History</Text>
      {orders.map((order) => (
        <View key={order.id} style={styles.orderCard}>
          <View style={styles.orderHeader}>
            <Text style={styles.orderId}>Order #{order.id}</Text>
            <Text style={[styles.orderStatus, { color: getStatusColor(order.status) }]}>
              {order.status}
            </Text>
          </View>
          <Text style={styles.orderDate}>{order.date}</Text>
          <Text style={styles.orderItems}>{order.items.join(', ')}</Text>
          <View style={styles.orderFooter}>
            <Text style={styles.orderTotal}>{order.total}</Text>
            <TouchableOpacity style={styles.reorderButton}>
              <Ionicons name="refresh" size={16} color={COLORS.primary} />
              <Text style={styles.reorderText}>Reorder</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </View>
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered':
        return COLORS.success;
      case 'In Progress':
        return COLORS.warning;
      case 'Cancelled':
        return COLORS.error;
      default:
        return COLORS.muted;
    }
  };

  return (
    <View style={styles.container}>
      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'details' && styles.activeTab]}
          onPress={() => setActiveTab('details')}
        >
          <Text style={[styles.tabText, activeTab === 'details' && styles.activeTabText]}>
            Profile Details
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'orders' && styles.activeTab]}
          onPress={() => setActiveTab('orders')}
        >
          <Text style={[styles.tabText, activeTab === 'orders' && styles.activeTabText]}>
            My Orders
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {activeTab === 'details' ? renderProfileDetails() : renderMyOrders()}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    marginHorizontal: 16,
    marginTop: 32,
    borderRadius: BORDER_RADIUS.medium,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: BORDER_RADIUS.small,
  },
  activeTab: {
    backgroundColor: COLORS.primary,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.muted,
  },
  activeTabText: {
    color: COLORS.card,
  },
  contentContainer: {
    padding: 16,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 32,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  profileName: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 4,
  },
  memberSince: {
    fontSize: 14,
    color: COLORS.muted,
  },
  detailsSection: {
    marginBottom: 32,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  detailText: {
    fontSize: 16,
    color: COLORS.text,
    marginLeft: 12,
    flex: 1,
  },
  profileNameInput: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.text,
    textAlign: 'center',
    borderBottomWidth: 2,
    borderBottomColor: COLORS.primary,
    paddingBottom: 4,
    minWidth: 200,
  },
  detailInput: {
    fontSize: 16,
    color: COLORS.text,
    marginLeft: 12,
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.primary,
    paddingBottom: 4,
  },
  addressInput: {
    height: 60,
    textAlignVertical: 'top',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
  },
  editButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: BORDER_RADIUS.medium,
  },
  editButtonText: {
    color: COLORS.card,
    fontSize: 16,
    fontWeight: '700',
    marginLeft: 8,
  },
  saveButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: BORDER_RADIUS.medium,
  },
  saveButtonText: {
    color: COLORS.card,
    fontSize: 16,
    fontWeight: '700',
    marginLeft: 8,
  },
  cancelButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.card,
    paddingVertical: 16,
    borderRadius: BORDER_RADIUS.medium,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cancelButtonText: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '700',
    marginLeft: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 16,
  },
  orderCard: {
    backgroundColor: COLORS.card,
    padding: 16,
    borderRadius: BORDER_RADIUS.medium,
    marginBottom: 12,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  orderId: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
  },
  orderStatus: {
    fontSize: 14,
    fontWeight: '600',
  },
  orderDate: {
    fontSize: 14,
    color: COLORS.muted,
    marginBottom: 8,
  },
  orderItems: {
    fontSize: 14,
    color: COLORS.text,
    marginBottom: 12,
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderTotal: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.primary,
  },
  reorderButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: BORDER_RADIUS.small,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  reorderText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
    marginLeft: 4,
  },
});

export default ProfileScreen;
