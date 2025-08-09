import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  const [studentData] = useState({
    name: 'Harsh Sharma',
    studentId: 'RTM2021CS001',
    email: 'harsh.sharma@student.rtmnu.ac.in',
    phone: '+91 9876543210',
    college: 'Government College of Engineering',
    department: 'Computer Science & Engineering',
    semester: 'VI',
    batch: '2021-2025',
    cgpa: '8.85',
    profileImage: 'https://via.placeholder.com/150x150/1e3a8a/ffffff?text=HS',
  });

  const profileSections = [
    {
      title: 'Academic Information',
      items: [
        { label: 'Student ID', value: studentData.studentId, icon: 'card' },
        { label: 'College', value: studentData.college, icon: 'school' },
        { label: 'Department', value: studentData.department, icon: 'library' },
        { label: 'Current Semester', value: studentData.semester, icon: 'calendar' },
        { label: 'Batch', value: studentData.batch, icon: 'people' },
        { label: 'CGPA', value: studentData.cgpa, icon: 'trophy' },
      ],
    },
    {
      title: 'Contact Information',
      items: [
        { label: 'Email', value: studentData.email, icon: 'mail' },
        { label: 'Phone', value: studentData.phone, icon: 'call' },
      ],
    },
  ];

  const actionItems = [
    { title: 'Edit Profile', icon: 'create', color: '#3B82F6', action: 'edit' },
    { title: 'Change Password', icon: 'lock-closed', color: '#F59E0B', action: 'password' },
    { title: 'Download ID Card', icon: 'card', color: '#10B981', action: 'idcard' },
    { title: 'Academic Records', icon: 'document-text', color: '#8B5CF6', action: 'records' },
    { title: 'Settings', icon: 'settings', color: '#64748b', action: 'settings' },
    { title: 'Help & Support', icon: 'help-circle', color: '#06B6D4', action: 'help' },
    { title: 'Logout', icon: 'log-out', color: '#EF4444', action: 'logout' },
  ];

  const handleActionPress = (action) => {
    switch (action) {
      case 'edit':
        Alert.alert('Edit Profile', 'Profile editing feature will be available soon.');
        break;
      case 'password':
        Alert.alert('Change Password', 'Password change feature will be available soon.');
        break;
      case 'idcard':
        Alert.alert('Download ID Card', 'ID card download will start shortly.');
        break;
      case 'records':
        Alert.alert('Academic Records', 'Academic records feature will be available soon.');
        break;
      case 'settings':
        Alert.alert('Settings', 'Settings feature will be available soon.');
        break;
      case 'help':
        Alert.alert('Help & Support', 'Help feature will be available soon.');
        break;
      case 'logout':
        Alert.alert(
          'Logout',
          'Are you sure you want to logout?',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Logout', style: 'destructive', onPress: () => console.log('Logout') },
          ]
        );
        break;
      default:
        break;
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Profile Header */}
      <View style={styles.profileHeader}>
        <View style={styles.profileImageContainer}>
          <Image source={{ uri: studentData.profileImage }} style={styles.profileImage} />
          <TouchableOpacity style={styles.editImageButton}>
            <Ionicons name="camera" size={16} color="white" />
          </TouchableOpacity>
        </View>
        <Text style={styles.profileName}>{studentData.name}</Text>
        <Text style={styles.profileEmail}>{studentData.email}</Text>
        
        <View style={styles.profileStats}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{studentData.semester}</Text>
            <Text style={styles.statLabel}>Semester</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{studentData.cgpa}</Text>
            <Text style={styles.statLabel}>CGPA</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>4</Text>
            <Text style={styles.statLabel}>Years</Text>
          </View>
        </View>
      </View>

      {/* Profile Information */}
      {profileSections.map((section, sectionIndex) => (
        <View key={sectionIndex} style={styles.section}>
          <Text style={styles.sectionTitle}>{section.title}</Text>
          <View style={styles.sectionCard}>
            {section.items.map((item, itemIndex) => (
              <View key={itemIndex} style={styles.infoItem}>
                <View style={styles.infoLeft}>
                  <Ionicons name={item.icon} size={20} color="#64748b" />
                  <Text style={styles.infoLabel}>{item.label}</Text>
                </View>
                <Text style={styles.infoValue}>{item.value}</Text>
              </View>
            ))}
          </View>
        </View>
      ))}

      {/* Action Items */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Actions</Text>
        <View style={styles.actionsContainer}>
          {actionItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.actionItem}
              onPress={() => handleActionPress(item.action)}
            >
              <View style={styles.actionLeft}>
                <View style={[styles.actionIcon, { backgroundColor: item.color }]}>
                  <Ionicons name={item.icon} size={20} color="white" />
                </View>
                <Text style={styles.actionTitle}>{item.title}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#64748b" />
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* App Information */}
      <View style={styles.section}>
        <View style={styles.appInfo}>
          <Text style={styles.appInfoText}>RTMNU Student App v1.0</Text>
          <Text style={styles.appInfoText}>© 2025 Rashtrasant Tukadoji Maharaj Nagpur University</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  profileHeader: {
    backgroundColor: '#1e3a8a',
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  profileImageContainer: {
    position: 'relative',
    marginBottom: 15,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: 'white',
  },
  editImageButton: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    backgroundColor: '#3B82F6',
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'white',
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  profileEmail: {
    fontSize: 14,
    color: '#cbd5e1',
    marginBottom: 20,
  },
  profileStats: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    paddingVertical: 15,
    paddingHorizontal: 30,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  statLabel: {
    fontSize: 12,
    color: '#cbd5e1',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    marginHorizontal: 20,
  },
  section: {
    margin: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 15,
  },
  sectionCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  infoLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  infoLabel: {
    fontSize: 16,
    color: '#64748b',
    marginLeft: 12,
    flex: 1,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1e293b',
    textAlign: 'right',
    flex: 1,
  },
  actionsContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  actionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  actionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  actionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1e293b',
  },
  appInfo: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  appInfoText: {
    fontSize: 12,
    color: '#64748b',
    textAlign: 'center',
    marginBottom: 4,
  },
});
