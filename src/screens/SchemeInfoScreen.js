import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SchemeInfoScreen({ navigation }) {
  const [selectedScheme, setSelectedScheme] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const schemes = [
    {
      id: 1,
      title: 'मुख्यमंत्री उच्च शिक्षण छात्रवृत्ती',
      titleEn: 'Chief Minister Higher Education Scholarship',
      category: 'छात्रवृत्ती',
      amount: '₹50,000 - ₹2,00,000',
      eligibility: 'आर्थिकदृष्ट्या कमकुवत विद्यार्थी',
      description: 'आर्थिकदृष्ट्या कमकुवत विद्यार्थ्यांसाठी उच्च शिक्षणाची छात्रवृत्ती',
      benefits: ['शिक्षण शुल्क माफी', 'मासिक स्टायपेंड', 'पुस्तक भत्ता'],
      documents: ['जातप्रमाणपत्र', 'उत्पन्न प्रमाणपत्र', 'शाळा प्रमाणपत्र'],
      status: 'सक्रिय',
    },
    {
      id: 2,
      title: 'कुशल युवा योजना',
      titleEn: 'Skilled Youth Scheme',
      category: 'कौशल्य विकास',
      amount: '₹25,000',
      eligibility: 'गैर-इंजिनिअरिंग पदवीधर',
      description: 'तंत्रज्ञान आणि कौशल्य विकासासाठी प्रशिक्षण योजना',
      benefits: ['6 महिने प्रशिक्षण', 'मासिक स्टायपेंड', 'नोकरीची हमी'],
      documents: ['पदवी प्रमाणपत्र', 'आधार कार्ड', 'रहिवासी प्रमाणपत्र'],
      status: 'सक्रिय',
    },
    {
      id: 3,
      title: 'महिला उद्योजक प्रोत्साहन योजना',
      titleEn: 'Women Entrepreneur Incentive Scheme',
      category: 'उद्योजकता',
      amount: '₹5,00,000',
      eligibility: 'महिला उद्योजक',
      description: 'महिला उद्योजकांना व्यवसाय सुरू करण्यासाठी आर्थिक मदत',
      benefits: ['व्याजमुक्त कर्ज', 'तांत्रिक मार्गदर्शन', 'मार्केटिंग सपोर्ट'],
      documents: ['व्यवसाय योजना', 'बँक स्टेटमेंट', 'प्रकल्प अहवाल'],
      status: 'सक्रिय',
    },
    {
      id: 4,
      title: 'डिजिटल महाराष्ट्र लर्निंग प्रोग्राम',
      titleEn: 'Digital Maharashtra Learning Program',
      category: 'डिजिटल साक्षरता',
      amount: 'मोफत',
      eligibility: 'सर्व विद्यार्थी',
      description: 'डिजिटल साक्षरता आणि तंत्रज्ञान कौशल्य विकासासाठी',
      benefits: ['ऑनलाइन कोर्स', 'प्रमाणपत्र', 'डिजिटल टूल्स'],
      documents: ['विद्यार्थी ओळखपत्र', 'ईमेल आयडी'],
      status: 'सक्रिय',
    },
    {
      id: 5,
      title: 'स्टार्टअप इन्क्यूबेशन सेंटर',
      titleEn: 'Startup Incubation Center',
      category: 'स्टार्टअप',
      amount: '₹10,00,000',
      eligibility: 'नवोन्मेष विद्यार्थी',
      description: 'नावीन्यपूर्ण कल्पनांना प्रोत्साहन देण्यासाठी इन्क्यूबेशन सपोर्ट',
      benefits: ['फंडिंग सपोर्ट', 'मेंटॉरशिप', 'ऑफिस स्पेस'],
      documents: ['बिझनेस प्लॅन', 'प्रोटोटाइप', 'टीम डिटेल्स'],
      status: 'सक्रिय',
    },
  ];

  const handleSchemePress = (scheme) => {
    setSelectedScheme(scheme);
    setModalVisible(true);
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'छात्रवृत्ती': return '#10B981';
      case 'कौशल्य विकास': return '#3B82F6';
      case 'उद्योजकता': return '#F59E0B';
      case 'डिजिटल साक्षरता': return '#8B5CF6';
      case 'स्टार्टअप': return '#EF4444';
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
        <Text style={styles.headerTitle}>योजनांची माहिती</Text>
      </View>

      {/* Statistics */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{schemes.length}</Text>
          <Text style={styles.statLabel}>एकूण योजना</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{schemes.filter(s => s.status === 'सक्रिय').length}</Text>
          <Text style={styles.statLabel}>सक्रिय योजना</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>15K+</Text>
          <Text style={styles.statLabel}>लाभार्थी</Text>
        </View>
      </View>

      {/* Schemes List */}
      <ScrollView style={styles.schemesList}>
        {schemes.map((scheme) => (
          <TouchableOpacity
            key={scheme.id}
            style={styles.schemeCard}
            onPress={() => handleSchemePress(scheme)}
          >
            <View style={styles.schemeHeader}>
              <View style={styles.schemeInfo}>
                <Text style={styles.schemeTitle}>{scheme.title}</Text>
                <Text style={styles.schemeTitleEn}>{scheme.titleEn}</Text>
              </View>
              <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(scheme.category) }]}>
                <Text style={styles.categoryText}>{scheme.category}</Text>
              </View>
            </View>

            <Text style={styles.schemeDescription}>{scheme.description}</Text>

            <View style={styles.schemeDetails}>
              <View style={styles.schemeDetailRow}>
                <Ionicons name="cash" size={16} color="#10B981" />
                <Text style={styles.schemeDetailText}>राशी: {scheme.amount}</Text>
              </View>
              <View style={styles.schemeDetailRow}>
                <Ionicons name="people" size={16} color="#3B82F6" />
                <Text style={styles.schemeDetailText}>पात्रता: {scheme.eligibility}</Text>
              </View>
            </View>

            <View style={styles.schemeFooter}>
              <View style={styles.statusContainer}>
                <View style={styles.statusDot} />
                <Text style={styles.statusText}>{scheme.status}</Text>
              </View>
              <Ionicons name="arrow-forward" size={16} color="#64748b" />
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Scheme Detail Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>योजना तपशील</Text>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setModalVisible(false)}
              >
                <Ionicons name="close" size={24} color="#64748b" />
              </TouchableOpacity>
            </View>

            {selectedScheme && (
              <ScrollView style={styles.modalBody}>
                <Text style={styles.modalSchemeTitle}>{selectedScheme.title}</Text>
                <Text style={styles.modalSchemeTitleEn}>{selectedScheme.titleEn}</Text>

                <View style={styles.modalSection}>
                  <Text style={styles.modalSectionTitle}>वर्णन</Text>
                  <Text style={styles.modalSectionText}>{selectedScheme.description}</Text>
                </View>

                <View style={styles.modalSection}>
                  <Text style={styles.modalSectionTitle}>फायदे</Text>
                  {selectedScheme.benefits.map((benefit, index) => (
                    <View key={index} style={styles.benefitItem}>
                      <Ionicons name="checkmark-circle" size={16} color="#10B981" />
                      <Text style={styles.benefitText}>{benefit}</Text>
                    </View>
                  ))}
                </View>

                <View style={styles.modalSection}>
                  <Text style={styles.modalSectionTitle}>आवश्यक कागदपत्रे</Text>
                  {selectedScheme.documents.map((doc, index) => (
                    <View key={index} style={styles.documentItem}>
                      <Ionicons name="document" size={16} color="#3B82F6" />
                      <Text style={styles.documentText}>{doc}</Text>
                    </View>
                  ))}
                </View>

                <TouchableOpacity style={styles.applyButton}>
                  <Ionicons name="send" size={20} color="white" />
                  <Text style={styles.applyButtonText}>अर्ज करा</Text>
                </TouchableOpacity>
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>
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
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    paddingVertical: 20,
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e3a8a',
  },
  statLabel: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 5,
    textAlign: 'center',
  },
  schemesList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  schemeCard: {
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
  schemeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  schemeInfo: {
    flex: 1,
    marginRight: 10,
  },
  schemeTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 2,
  },
  schemeTitleEn: {
    fontSize: 12,
    color: '#64748b',
  },
  categoryBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  categoryText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  schemeDescription: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 12,
    lineHeight: 20,
  },
  schemeDetails: {
    marginBottom: 12,
  },
  schemeDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  schemeDetailText: {
    fontSize: 12,
    color: '#64748b',
    marginLeft: 8,
  },
  schemeFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10B981',
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    color: '#10B981',
    fontWeight: '500',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    margin: 20,
    maxHeight: '80%',
    width: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  closeButton: {
    padding: 5,
  },
  modalBody: {
    flex: 1,
  },
  modalSchemeTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 5,
  },
  modalSchemeTitleEn: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 20,
  },
  modalSection: {
    marginBottom: 20,
  },
  modalSectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 10,
  },
  modalSectionText: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  benefitText: {
    fontSize: 14,
    color: '#374151',
    marginLeft: 8,
  },
  documentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  documentText: {
    fontSize: 14,
    color: '#374151',
    marginLeft: 8,
  },
  applyButton: {
    backgroundColor: '#1e3a8a',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  applyButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});
