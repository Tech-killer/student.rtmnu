import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function TrainingScreen({ navigation }) {
  const [selectedTab, setSelectedTab] = useState('training');

  const trainingPrograms = [
    {
      id: 1,
      title: 'सॉफ्टवेअर डेव्हलपमेंट प्रशिक्षण',
      titleEn: 'Software Development Training',
      duration: '6 महिने',
      mode: 'ऑनलाइन + ऑफलाइन',
      fee: 'मोफत',
      seats: '50',
      startDate: '2025-08-01',
      technologies: ['Java', 'Python', 'React', 'Node.js'],
      status: 'नोंदणी सुरू',
    },
    {
      id: 2,
      title: 'डिजिटल मार्केटिंग कोर्स',
      titleEn: 'Digital Marketing Course',
      duration: '3 महिने',
      mode: 'ऑनलाइन',
      fee: '₹5,000',
      seats: '100',
      startDate: '2025-07-25',
      technologies: ['SEO', 'SEM', 'Social Media', 'Analytics'],
      status: 'नोंदणी सुरू',
    },
    {
      id: 3,
      title: 'डेटा सायन्स आणि AI',
      titleEn: 'Data Science and AI',
      duration: '8 महिने',
      mode: 'हायब्रिड',
      fee: '₹15,000',
      seats: '30',
      startDate: '2025-09-01',
      technologies: ['Python', 'Machine Learning', 'Deep Learning', 'TensorFlow'],
      status: 'लवकरच',
    },
  ];

  const placementCompanies = [
    {
      id: 1,
      name: 'TCS',
      logo: 'https://via.placeholder.com/60x60/0052CC/ffffff?text=TCS',
      package: '₹3.5-7 LPA',
      positions: ['Software Engineer', 'System Engineer'],
      visitDate: '2025-08-15',
      requirements: ['B.E./B.Tech', '70% marks', 'No backlogs'],
    },
    {
      id: 2,
      name: 'Infosys',
      logo: 'https://via.placeholder.com/60x60/007CC3/ffffff?text=Infosys',
      package: '₹4-8 LPA',
      positions: ['Software Developer', 'Consultant'],
      visitDate: '2025-08-20',
      requirements: ['Any Graduate', '65% marks', 'Good Communication'],
    },
    {
      id: 3,
      name: 'Wipro',
      logo: 'https://via.placeholder.com/60x60/6B46C1/ffffff?text=Wipro',
      package: '₹3.8-6.5 LPA',
      positions: ['Developer', 'Analyst'],
      visitDate: '2025-08-25',
      requirements: ['Engineering Graduate', '60% marks'],
    },
  ];

  const placementStats = {
    totalStudents: 1250,
    placedStudents: 987,
    averagePackage: '₹4.2 LPA',
    highestPackage: '₹15 LPA',
    companiesVisited: 75,
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'नोंदणी सुरू': return '#10B981';
      case 'लवकरच': return '#F59E0B';
      default: return '#64748b';
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>ट्रेनिंग आणि प्लेसमेंट</Text>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, selectedTab === 'training' && styles.activeTab]}
          onPress={() => setSelectedTab('training')}
        >
          <Text style={[styles.tabText, selectedTab === 'training' && styles.activeTabText]}>
            प्रशिक्षण
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, selectedTab === 'placement' && styles.activeTab]}
          onPress={() => setSelectedTab('placement')}
        >
          <Text style={[styles.tabText, selectedTab === 'placement' && styles.activeTabText]}>
            प्लेसमेंट
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {selectedTab === 'training' ? (
          // Training Content
          <>
            {/* Training Programs */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>उपलब्ध प्रशिक्षण कार्यक्रम</Text>
              {trainingPrograms.map((program) => (
                <View key={program.id} style={styles.programCard}>
                  <View style={styles.programHeader}>
                    <View style={styles.programInfo}>
                      <Text style={styles.programTitle}>{program.title}</Text>
                      <Text style={styles.programTitleEn}>{program.titleEn}</Text>
                    </View>
                    <View style={[styles.statusBadge, { backgroundColor: getStatusColor(program.status) }]}>
                      <Text style={styles.statusText}>{program.status}</Text>
                    </View>
                  </View>

                  <View style={styles.programDetails}>
                    <View style={styles.detailRow}>
                      <Ionicons name="time" size={16} color="#64748b" />
                      <Text style={styles.detailText}>कालावधी: {program.duration}</Text>
                    </View>
                    <View style={styles.detailRow}>
                      <Ionicons name="laptop" size={16} color="#64748b" />
                      <Text style={styles.detailText}>माध्यम: {program.mode}</Text>
                    </View>
                    <View style={styles.detailRow}>
                      <Ionicons name="cash" size={16} color="#64748b" />
                      <Text style={styles.detailText}>फी: {program.fee}</Text>
                    </View>
                    <View style={styles.detailRow}>
                      <Ionicons name="people" size={16} color="#64748b" />
                      <Text style={styles.detailText}>जागा: {program.seats}</Text>
                    </View>
                  </View>

                  <View style={styles.technologiesContainer}>
                    <Text style={styles.technologiesTitle}>तंत्रज्ञान:</Text>
                    <View style={styles.technologiesList}>
                      {program.technologies.map((tech, index) => (
                        <View key={index} style={styles.techChip}>
                          <Text style={styles.techText}>{tech}</Text>
                        </View>
                      ))}
                    </View>
                  </View>

                  <TouchableOpacity style={styles.registerButton}>
                    <Ionicons name="person-add" size={20} color="white" />
                    <Text style={styles.registerButtonText}>नोंदणी करा</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </>
        ) : (
          // Placement Content
          <>
            {/* Placement Statistics */}
            <View style={styles.statsCard}>
              <Text style={styles.statsTitle}>प्लेसमेंट आकडेवारी 2024-25</Text>
              <View style={styles.statsGrid}>
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>{placementStats.totalStudents}</Text>
                  <Text style={styles.statLabel}>एकूण विद्यार्थी</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>{placementStats.placedStudents}</Text>
                  <Text style={styles.statLabel}>प्लेस झालेले</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>{placementStats.averagePackage}</Text>
                  <Text style={styles.statLabel}>सरासरी पॅकेज</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>{placementStats.highestPackage}</Text>
                  <Text style={styles.statLabel}>सर्वोच्च पॅकेज</Text>
                </View>
              </View>
            </View>

            {/* Upcoming Companies */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>येणाऱ्या कंपन्या</Text>
              {placementCompanies.map((company) => (
                <View key={company.id} style={styles.companyCard}>
                  <View style={styles.companyHeader}>
                    <Image source={{ uri: company.logo }} style={styles.companyLogo} />
                    <View style={styles.companyInfo}>
                      <Text style={styles.companyName}>{company.name}</Text>
                      <Text style={styles.companyPackage}>{company.package}</Text>
                      <Text style={styles.visitDate}>भेट तारीख: {company.visitDate}</Text>
                    </View>
                  </View>

                  <View style={styles.positionsContainer}>
                    <Text style={styles.positionsTitle}>पदे:</Text>
                    <View style={styles.positionsList}>
                      {company.positions.map((position, index) => (
                        <View key={index} style={styles.positionChip}>
                          <Text style={styles.positionText}>{position}</Text>
                        </View>
                      ))}
                    </View>
                  </View>

                  <View style={styles.requirementsContainer}>
                    <Text style={styles.requirementsTitle}>आवश्यकता:</Text>
                    {company.requirements.map((req, index) => (
                      <View key={index} style={styles.requirementItem}>
                        <Ionicons name="checkmark-circle" size={16} color="#10B981" />
                        <Text style={styles.requirementText}>{req}</Text>
                      </View>
                    ))}
                  </View>

                  <TouchableOpacity style={styles.applyButton}>
                    <Ionicons name="send" size={20} color="white" />
                    <Text style={styles.applyButtonText}>अर्ज करा</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    backgroundColor: '#1e3a8a',
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 40,
    paddingBottom: 15,
    paddingHorizontal: 20,
  },
  backButton: {
    marginRight: 15,
  },
  headerTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    paddingHorizontal: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 15,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#1e3a8a',
  },
  tabText: {
    fontSize: 16,
    color: '#64748b',
  },
  activeTabText: {
    color: '#1e3a8a',
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  section: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 15,
  },
  programCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  programHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  programInfo: {
    flex: 1,
    marginRight: 10,
  },
  programTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 2,
  },
  programTitleEn: {
    fontSize: 12,
    color: '#64748b',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  programDetails: {
    marginBottom: 15,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailText: {
    fontSize: 14,
    color: '#374151',
    marginLeft: 8,
  },
  technologiesContainer: {
    marginBottom: 15,
  },
  technologiesTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 8,
  },
  technologiesList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  techChip: {
    backgroundColor: '#e2e8f0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 8,
  },
  techText: {
    fontSize: 12,
    color: '#475569',
    fontWeight: '500',
  },
  registerButton: {
    backgroundColor: '#1e3a8a',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 8,
  },
  registerButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  statsCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginTop: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 15,
    textAlign: 'center',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statItem: {
    width: '48%',
    alignItems: 'center',
    marginBottom: 15,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e3a8a',
  },
  statLabel: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 4,
    textAlign: 'center',
  },
  companyCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  companyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  companyLogo: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 15,
  },
  companyInfo: {
    flex: 1,
  },
  companyName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 4,
  },
  companyPackage: {
    fontSize: 14,
    color: '#10B981',
    fontWeight: '600',
    marginBottom: 2,
  },
  visitDate: {
    fontSize: 12,
    color: '#64748b',
  },
  positionsContainer: {
    marginBottom: 15,
  },
  positionsTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 8,
  },
  positionsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  positionChip: {
    backgroundColor: '#dbeafe',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 8,
  },
  positionText: {
    fontSize: 12,
    color: '#1e40af',
    fontWeight: '500',
  },
  requirementsContainer: {
    marginBottom: 15,
  },
  requirementsTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 8,
  },
  requirementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  requirementText: {
    fontSize: 12,
    color: '#374151',
    marginLeft: 8,
  },
  applyButton: {
    backgroundColor: '#10B981',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 8,
  },
  applyButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});
