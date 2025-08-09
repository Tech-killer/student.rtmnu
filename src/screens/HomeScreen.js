import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  Modal,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

function HomeScreen({ navigation }) {
  const [profileMenuVisible, setProfileMenuVisible] = useState(false);
  const quickActions = [
    { 
      id: 1, 
      title: 'प्रस्तावना', 
      subtitle: 'Introduction',
      icon: 'document-text', 
      gradient: ['#667eea', '#764ba2'], 
      screen: 'Introduction' 
    },
    { 
      id: 2, 
      title: 'योजनांच्या माहिती', 
      subtitle: 'Scheme Information',
      icon: 'information-circle', 
      gradient: ['#4facfe', '#00f2fe'], 
      screen: 'SchemeInfo' 
    },
    { 
      id: 3, 
      title: 'ट्रेनिंग व प्लेसमेंट', 
      subtitle: 'Training & Placements',
      icon: 'briefcase', 
      gradient: ['#f093fb', '#f5576c'], 
      screen: 'Training' 
    },
    { 
      id: 4, 
      title: 'प्लेसमेंट माहिती', 
      subtitle: 'Placement Information',
      icon: 'school', 
      gradient: ['#43e97b', '#38f9d7'], 
      screen: 'PlacementInfo' 
    },
    { 
      id: 5, 
      title: 'शैक्षणिक माहिती', 
      subtitle: 'Academic Information',
      icon: 'library', 
      gradient: ['#fa709a', '#fee140'], 
      screen: 'Academics' 
    },
    { 
      id: 6, 
      title: 'सूचना फलक', 
      subtitle: 'Notice Board',
      icon: 'notifications', 
      gradient: ['#0f1010ff', '#74ccddff'], 
      screen: 'Notices' 
    },
    { 
      id: 7, 
      title: 'महाविद्यालय सूची', 
      subtitle: 'College Directory',
      icon: 'business', 
      gradient: ['#280f74ff', '#beb261ff'], 
      screen: 'CollegeList' 
    },
    { 
      id: 8, 
      title: 'संपर्क माहिती', 
      subtitle: 'Contact Information',
      icon: 'call', 
      gradient: ['#89f7fe', '#66a6ff'], 
      screen: 'Contact' 
    },
  ];

  const announcements = [
    {
      id: 1,
      title: 'Semester Exam Schedule Released',
      date: '2025-07-10',
      priority: 'high'
    },
    {
      id: 2,
      title: 'New Library Books Available',
      date: '2025-07-08',
      priority: 'medium'
    },
    {
      id: 3,
      title: 'Fee Payment Deadline Extended',
      date: '2025-07-05',
      priority: 'high'
    }
  ];

  const handleQuickAction = (action) => {
    switch (action.screen) {
      case 'Introduction':
        navigation.navigate('Introduction');
        break;
      case 'SchemeInfo':
        navigation.navigate('SchemeInfo');
        break;
      case 'Training':
        navigation.navigate('Training');
        break;
      case 'PlacementInfo':
        navigation.navigate('PlacementInfo');
        break;
      case 'Academics':
        navigation.navigate('Academics');
        break;
      case 'Notices':
        navigation.navigate('Notices');
        break;
      case 'CollegeList':
        // Navigate to college directory
        console.log('Opening college directory');
        break;
      case 'Contact':
        // Navigate to contact information
        console.log('Opening contact information');
        break;
      default:
        break;
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a202c" />
      
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Welcome Banner with Gradient */}
      <LinearGradient
        colors={['#1a202c', '#2d3748', '#4a5568']}
        style={styles.welcomeBanner}
      >
        <View style={styles.universityHeader}>
          <Image 
            source={{ uri: 'https://i.imgur.com/RTMNULogo.png' }}
            style={styles.universityLogo}
            defaultSource={{ uri: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMzAiIGZpbGw9IiNGRkY4REMiLz4KPHBhdGggZD0iTTQwIDIwSDIwVjQwSDQwVjIwWiIgZmlsbD0iIzFGMkE0NCIvPgo8cGF0aCBkPSJNMzIgMjhIMjhWMzJIMzJWMjhaIiBmaWxsPSIjRkZGOERDIi8+Cjwvc3ZnPgo=' }}
          />
          <View style={styles.universityInfo}>
            <Text style={styles.universityName}>RTMNU</Text>
            <Text style={styles.universityFullName}>राष्ट्रसंत तुकडोजी महाराज</Text>
            <Text style={styles.universityFullName}>नागपूर विद्यापीठ</Text>
            <Text style={styles.universitySubtitle}>विद्यार्थी विकास विभाग</Text>
          </View>
        </View>
        <Text style={styles.welcomeText}>सर्व योजनांची माहिती देणारी ॲप</Text>
        <Text style={styles.dateText}>आज: {new Date().toLocaleDateString('hi-IN')}</Text>
        
        {/* Profile Menu Button */}
        <TouchableOpacity 
          style={styles.profileMenuButton}
          onPress={() => setProfileMenuVisible(true)}
        >
          <Ionicons name="menu" size={24} color="white" />
          <Text style={styles.menuText}>Menu</Text>
        </TouchableOpacity>
      </LinearGradient>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>मुख्य सेवा / Main Services</Text>
        <View style={styles.quickActionsGrid}>
          {quickActions.map((action) => (
            <TouchableOpacity
              key={action.id}
              style={styles.quickActionCard}
              onPress={() => handleQuickAction(action)}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={action.gradient}
                style={styles.quickActionGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <View style={styles.quickActionIcon}>
                  <Ionicons name={action.icon} size={28} color="white" />
                </View>
                <Text style={styles.quickActionText}>{action.title}</Text>
                <Text style={styles.quickActionSubtitle}>{action.subtitle}</Text>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Recent Announcements */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Announcements</Text>
        {announcements.map((announcement) => (
          <TouchableOpacity key={announcement.id} style={styles.announcementCard}>
            <View style={styles.announcementHeader}>
              <Ionicons 
                name={announcement.priority === 'high' ? 'alert-circle' : 'information-circle'} 
                size={20} 
                color={announcement.priority === 'high' ? '#EF4444' : '#3B82F6'} 
              />
              <Text style={styles.announcementDate}>{announcement.date}</Text>
            </View>
            <Text style={styles.announcementTitle}>{announcement.title}</Text>
          </TouchableOpacity>
        ))}
        <TouchableOpacity 
          style={styles.viewAllButton}
          onPress={() => navigation.navigate('Notices')}
        >
          <Text style={styles.viewAllText}>View All Notices</Text>
          <Ionicons name="arrow-forward" size={16} color="#1e3a8a" />
        </TouchableOpacity>
      </View>

      {/* University Stats */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>University Stats</Text>
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>600+</Text>
            <Text style={styles.statLabel}>Affiliated Colleges</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>8L+</Text>
            <Text style={styles.statLabel}>Students</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>150+</Text>
            <Text style={styles.statLabel}>Courses</Text>
          </View>
        </View>
      </View>
      </ScrollView>
    
      {/* Profile Menu Modal */}
    <Modal
      animationType="fade"
      transparent={true}
      visible={profileMenuVisible}
      onRequestClose={() => setProfileMenuVisible(false)}
    >
      <TouchableOpacity 
        style={styles.modalOverlay}
        activeOpacity={1}
        onPress={() => setProfileMenuVisible(false)}
      >
        <View style={styles.profileMenu}>
          <View style={styles.profileHeader}>
            <Ionicons name="person-circle" size={40} color="#FF6600" />
            <Text style={styles.profileName}>छात्र पोर्टल</Text>
          </View>
          
          <TouchableOpacity 
            style={styles.menuItem}
            onPress={() => {
              setProfileMenuVisible(false);
              // Navigate to profile screen
            }}
          >
            <Ionicons name="person" size={20} color="#333" />
            <Text style={styles.menuItemText}>माझी प्रोफाइल / My Profile</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.menuItem}
            onPress={() => {
              setProfileMenuVisible(false);
              // Navigate to contact screen
            }}
          >
            <Ionicons name="call" size={20} color="#333" />
            <Text style={styles.menuItemText}>संपर्क करा / Contact Us</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.menuItem}
            onPress={() => {
              setProfileMenuVisible(false);
              // Logout functionality
            }}
          >
            <Ionicons name="log-out" size={20} color="#333" />
            <Text style={styles.menuItemText}>बाहेर पडा / Logout</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Modal>
  </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  welcomeBanner: {
    backgroundColor: '#1e3a8a',
    padding: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  universityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  universityLogo: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 15,
  },
  universityInfo: {
    flex: 1,
  },
  universityName: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  universityFullName: {
    color: '#cbd5e1',
    fontSize: 11,
  },
  universitySubtitle: {
    color: '#cbd5e1',
    fontSize: 10,
    fontStyle: 'italic',
  },
  welcomeText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 5,
  },
  dateText: {
    color: '#cbd5e1',
    fontSize: 14,
  },
  section: {
    margin: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 15,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionCard: {
    width: (width - 60) / 2,
    marginBottom: 20,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
  },
  quickActionGradient: {
    padding: 20,
    minHeight: 140,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  quickActionIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  quickActionText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 4,
  },
  quickActionSubtitle: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 11,
    textAlign: 'center',
    fontWeight: '500',
  },
  announcementCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    marginBottom: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#3B82F6',
  },
  announcementHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  announcementDate: {
    color: '#64748b',
    fontSize: 12,
  },
  announcementTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  viewAllText: {
    color: '#1e3a8a',
    fontSize: 16,
    fontWeight: '600',
    marginRight: 5,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: 'white',
    padding: 25,
    borderRadius: 15,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    borderTopWidth: 3,
    borderTopColor: '#FF6600',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e3a8a',
  },
  statLabel: {
    fontSize: 12,
    color: '#64748b',
    textAlign: 'center',
    marginTop: 5,
  },
  profileMenuButton: {
    position: 'absolute',
    top: 20,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  menuText: {
    color: 'white',
    marginLeft: 5,
    fontSize: 14,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileMenu: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    margin: 20,
    minWidth: 280,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  profileName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e3a8a',
    marginLeft: 12,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 10,
    borderRadius: 10,
    marginVertical: 2,
  },
  menuItemText: {
    fontSize: 16,
    color: '#333',
    marginLeft: 12,
    fontWeight: '500',
  },
});

export default HomeScreen;
