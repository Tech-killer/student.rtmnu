import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Animated,
  StatusBar,
  Image,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function AcademicsScreen({ navigation }) {
  const [fadeAnim] = useState(new Animated.Value(0));
  const [slideAnim] = useState(new Animated.Value(50));
  const [scaleAnims] = useState(
    Array(8).fill().map(() => new Animated.Value(0.8))
  );

  useEffect(() => {
    // Smooth entrance animations
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();

    // Staggered card animations
    scaleAnims.forEach((anim, index) => {
      Animated.timing(anim, {
        toValue: 1,
        duration: 600,
        delay: index * 150,
        useNativeDriver: true,
      }).start();
    });
  }, []);
  const academicServices = [
    {
      id: 1,
      title: 'डिजिटल पुस्तकालय',
      subtitle: 'Digital Library',
      description: 'Online books, journals & research papers',
      icon: 'library-outline',
      gradient: ['#667eea', '#764ba2'],
      bgColor: '#F8FAFF',
    },
    {
      id: 2,
      title: 'ऑनलाइन प्रवेश',
      subtitle: 'Online Admission',
      description: 'Apply for courses & track application',
      icon: 'school-outline',
      gradient: ['#f093fb', '#f5576c'],
      bgColor: '#FFF8FB',
    },
    {
      id: 3,
      title: 'परीक्षा पोर्टल',
      subtitle: 'Examination Portal',
      description: 'Exam forms, hall tickets & results',
      icon: 'document-text-outline',
      gradient: ['#4facfe', '#00f2fe'],
      bgColor: '#F0FFFE',
    },
    {
      id: 4,
      title: 'विद्यार्थी पोर्टल',
      subtitle: 'Student Portal',
      description: 'Academic records & certificates',
      icon: 'person-outline',
      gradient: ['#43e97b', '#38f9d7'],
      bgColor: '#F0FFF4',
    },
    {
      id: 5,
      title: 'शुल्क भुगतान',
      subtitle: 'Fee Payment',
      description: 'Online fee payment & receipts',
      icon: 'card-outline',
      gradient: ['#fa709a', '#fee140'],
      bgColor: '#FFFDF0',
    },
    {
      id: 6,
      title: 'अभ्यासक्रम',
      subtitle: 'Syllabus',
      description: 'Updated syllabus for all courses',
      icon: 'book-outline',
      gradient: ['#a8edea', '#fed6e3'],
      bgColor: '#F0FFFF',
    },
  ];

  const quickActions = [
    { title: 'निकाल', subtitle: 'Results', icon: 'trophy-outline', color: '#FF6B6B' },
    { title: 'शुल्क', subtitle: 'Fees', icon: 'wallet-outline', color: '#4ECDC4' },
    { title: 'संपर्क', subtitle: 'Contact', icon: 'call-outline', color: '#45B7D1' },
    { title: 'सूचना', subtitle: 'Notice', icon: 'notifications-outline', color: '#96CEB4' },
  ];

  const facultyStats = [
    { label: 'महाविद्यालये', value: '600+', icon: 'business-outline', color: '#667eea' },
    { label: 'विद्यार्थी', value: '8L+', icon: 'people-outline', color: '#f093fb' },
    { label: 'शाखा', value: '12+', icon: 'library-outline', color: '#4facfe' },
    { label: 'अभ्यासक्रम', value: '150+', icon: 'school-outline', color: '#43e97b' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#4F46E5" />
      
      {/* Professional Header */}
      <LinearGradient
        colors={['#4F46E5', '#7C3AED', '#EC4899']}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Animated.View 
          style={[
            styles.headerContent,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }]
            }
          ]}
        >
          {/* Header Top */}
          <View style={styles.headerTop}>
            <TouchableOpacity style={styles.menuButton}>
              <Ionicons name="menu" size={24} color="white" />
            </TouchableOpacity>
            <View style={styles.headerCenter}>
              <Text style={styles.headerTitle}>RTMNU Portal</Text>
              <Text style={styles.headerSubtitle}>Academic Excellence</Text>
            </View>
            <TouchableOpacity style={styles.notificationButton}>
              <Ionicons name="notifications" size={24} color="white" />
              <View style={styles.notificationBadge}>
                <Text style={styles.badgeText}>3</Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* Welcome Card */}
          <View style={styles.welcomeCard}>
            <View style={styles.welcomeContent}>
              <View style={styles.welcomeLeft}>
                <Text style={styles.welcomeTitle}>नमस्कार, विद्यार्थी!</Text>
                <Text style={styles.welcomeSubtitle}>Welcome to RTMNU Academic Portal</Text>
                <Text style={styles.welcomeDescription}>
                  Access all your academic services in one place
                </Text>
              </View>
              <View style={styles.welcomeRight}>
                <View style={styles.universityLogo}>
                  <Text style={styles.logoInitials}>RTMNU</Text>
                </View>
              </View>
            </View>
          </View>
        </Animated.View>
      </LinearGradient>

      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Quick Access Section */}
        <Animated.View 
          style={[
            styles.quickAccessSection,
            { opacity: fadeAnim }
          ]}
        >
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Quick Access</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.quickGrid}>
            {quickActions.map((action, index) => (
              <Animated.View
                key={index}
                style={[
                  styles.quickCard,
                  { transform: [{ scale: scaleAnims[index] }] }
                ]}
              >
                <TouchableOpacity style={styles.quickButton} activeOpacity={0.7}>
                  <LinearGradient
                    colors={[action.color + '20', action.color + '10']}
                    style={styles.quickIconContainer}
                  >
                    <Ionicons name={action.icon} size={28} color={action.color} />
                  </LinearGradient>
                  <Text style={styles.quickTitle}>{action.title}</Text>
                  <Text style={styles.quickSubtitle}>{action.subtitle}</Text>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </View>
        </Animated.View>

        {/* Main Services */}
        <Animated.View 
          style={[
            styles.servicesSection,
            { opacity: fadeAnim }
          ]}
        >
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Academic Services</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          
          {academicServices.map((service, index) => (
            <Animated.View
              key={service.id}
              style={[
                styles.serviceCard,
                { transform: [{ scale: scaleAnims[index] }] }
              ]}
            >
              <TouchableOpacity style={styles.serviceButton} activeOpacity={0.8}>
                <View style={styles.serviceLeft}>
                  <LinearGradient
                    colors={service.gradient}
                    style={styles.serviceIcon}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    <Ionicons name={service.icon} size={24} color="white" />
                  </LinearGradient>
                  <View style={styles.serviceInfo}>
                    <Text style={styles.serviceTitle}>{service.title}</Text>
                    <Text style={styles.serviceSubtitle}>{service.subtitle}</Text>
                    <Text style={styles.serviceDescription}>{service.description}</Text>
                  </View>
                </View>
                <View style={styles.serviceRight}>
                  <View style={styles.arrowContainer}>
                    <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
                  </View>
                </View>
              </TouchableOpacity>
            </Animated.View>
          ))}
        </Animated.View>

        {/* University Stats */}
        <Animated.View 
          style={[
            styles.statsSection,
            { opacity: fadeAnim }
          ]}
        >
          <Text style={styles.sectionTitle}>University at a Glance</Text>
          <View style={styles.statsGrid}>
            {facultyStats.map((stat, index) => (
              <Animated.View
                key={index}
                style={[
                  styles.statCard,
                  { transform: [{ scale: scaleAnims[index + 4] }] }
                ]}
              >
                <LinearGradient
                  colors={[stat.color + '15', stat.color + '05']}
                  style={styles.statGradient}
                >
                  <View style={[styles.statIconBg, { backgroundColor: stat.color + '20' }]}>
                    <Ionicons name={stat.icon} size={24} color={stat.color} />
                  </View>
                  <Text style={styles.statValue}>{stat.value}</Text>
                  <Text style={styles.statLabel}>{stat.label}</Text>
                </LinearGradient>
              </Animated.View>
            ))}
          </View>
        </Animated.View>

        {/* Recent Activity */}
        <Animated.View 
          style={[
            styles.activitySection,
            { opacity: fadeAnim }
          ]}
        >
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Activity</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.activityCard}>
            <View style={styles.activityItem}>
              <View style={styles.activityLeft}>
                <LinearGradient
                  colors={['#10B981', '#059669']}
                  style={styles.activityIcon}
                >
                  <Ionicons name="checkmark-circle" size={20} color="white" />
                </LinearGradient>
                <View style={styles.activityInfo}>
                  <Text style={styles.activityTitle}>Exam Form Submitted</Text>
                  <Text style={styles.activityTime}>2 hours ago</Text>
                </View>
              </View>
              <View style={styles.activityStatus}>
                <Text style={styles.statusText}>Success</Text>
              </View>
            </View>
            
            <View style={styles.activityDivider} />
            
            <View style={styles.activityItem}>
              <View style={styles.activityLeft}>
                <LinearGradient
                  colors={['#F59E0B', '#D97706']}
                  style={styles.activityIcon}
                >
                  <Ionicons name="document-text" size={20} color="white" />
                </LinearGradient>
                <View style={styles.activityInfo}>
                  <Text style={styles.activityTitle}>Hall Ticket Downloaded</Text>
                  <Text style={styles.activityTime}>1 day ago</Text>
                </View>
              </View>
              <View style={styles.activityStatus}>
                <Text style={styles.statusText}>Complete</Text>
              </View>
            </View>
            
            <View style={styles.activityDivider} />
            
            <View style={styles.activityItem}>
              <View style={styles.activityLeft}>
                <LinearGradient
                  colors={['#3B82F6', '#2563EB']}
                  style={styles.activityIcon}
                >
                  <Ionicons name="school" size={20} color="white" />
                </LinearGradient>
                <View style={styles.activityInfo}>
                  <Text style={styles.activityTitle}>Semester Result Published</Text>
                  <Text style={styles.activityTime}>3 days ago</Text>
                </View>
              </View>
              <View style={styles.activityStatus}>
                <TouchableOpacity style={styles.viewButton}>
                  <Text style={styles.viewButtonText}>View</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    paddingBottom: 25,
  },
  headerContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  menuButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: 'white',
    letterSpacing: 0.5,
  },
  headerSubtitle: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 2,
  },
  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#EF4444',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  welcomeCard: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 20,
    padding: 20,
    marginTop: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  welcomeContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  welcomeLeft: {
    flex: 1,
  },
  welcomeTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: 'white',
    marginBottom: 4,
  },
  welcomeSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 6,
  },
  welcomeDescription: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
    lineHeight: 18,
  },
  welcomeRight: {
    marginLeft: 15,
  },
  universityLogo: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  logoInitials: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#4F46E5',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 30,
  },
  quickAccessSection: {
    paddingHorizontal: 20,
    paddingTop: 25,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1F2937',
    letterSpacing: -0.3,
  },
  seeAllText: {
    fontSize: 14,
    color: '#4F46E5',
    fontWeight: '600',
  },
  quickGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickCard: {
    flex: 1,
    marginHorizontal: 4,
  },
  quickButton: {
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  quickIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  quickTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 2,
    textAlign: 'center',
  },
  quickSubtitle: {
    fontSize: 11,
    color: '#6B7280',
    textAlign: 'center',
  },
  servicesSection: {
    paddingHorizontal: 20,
    paddingTop: 35,
  },
  serviceCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  serviceButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  serviceLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  serviceIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  serviceInfo: {
    flex: 1,
  },
  serviceTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 2,
  },
  serviceSubtitle: {
    fontSize: 13,
    color: '#4F46E5',
    fontWeight: '600',
    marginBottom: 4,
  },
  serviceDescription: {
    fontSize: 12,
    color: '#6B7280',
    lineHeight: 16,
  },
  serviceRight: {
    marginLeft: 12,
  },
  arrowContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F9FAFB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsSection: {
    paddingHorizontal: 20,
    paddingTop: 35,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  statCard: {
    flex: 1,
    marginHorizontal: 4,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  statGradient: {
    padding: 16,
    alignItems: 'center',
  },
  statIconBg: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1F2937',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    color: '#6B7280',
    textAlign: 'center',
    fontWeight: '500',
  },
  activitySection: {
    paddingHorizontal: 20,
    paddingTop: 35,
  },
  activityCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  activityLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  activityIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  activityInfo: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  activityTime: {
    fontSize: 12,
    color: '#6B7280',
  },
  activityStatus: {
    marginLeft: 12,
  },
  statusText: {
    fontSize: 12,
    color: '#10B981',
    fontWeight: '600',
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  viewButton: {
    backgroundColor: '#4F46E5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  viewButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  activityDivider: {
    height: 1,
    backgroundColor: '#F3F4F6',
    marginVertical: 4,
  },
});
