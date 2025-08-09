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

export default function PlacementInfoScreen({ navigation }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedInfo, setSelectedInfo] = useState(null);

  const categories = [
    { id: 'all', title: 'सर्व', titleEn: 'All' },
    { id: 'process', title: 'प्रक्रिया', titleEn: 'Process' },
    { id: 'preparation', title: 'तयारी', titleEn: 'Preparation' },
    { id: 'companies', title: 'कंपन्या', titleEn: 'Companies' },
    { id: 'success', title: 'यशगाथा', titleEn: 'Success Stories' },
  ];

  const placementInfo = [
    {
      id: 1,
      category: 'process',
      title: 'प्लेसमेंट प्रक्रिया',
      titleEn: 'Placement Process',
      icon: 'list',
      color: '#3B82F6',
      content: {
        description: 'विद्यापीठातील प्लेसमेंट प्रक्रियेची संपूर्ण माहिती',
        steps: [
          'कंपनी नोंदणी आणि JNF सबमिशन',
          'विद्यार्थ्यांची पात्रता तपासणी',
          'प्री-प्लेसमेंट टॉक',
          'ऑनलाइन/ऑफलाइन टेस्ट',
          'तांत्रिक मुलाखत',
          'HR मुलाखत',
          'अंतिम निवड',
        ],
        timeline: '3-4 आठवडे',
      },
    },
    {
      id: 2,
      category: 'preparation',
      title: 'मुलाखत तयारी',
      titleEn: 'Interview Preparation',
      icon: 'school',
      color: '#10B981',
      content: {
        description: 'यशस्वी मुलाखतीसाठी आवश्यक तयारी',
        tips: [
          'तांत्रिक कौशल्ये सुधारा',
          'कम्युनिकेशन स्किल डेव्हलप करा',
          'कंपनीची माहिती घ्या',
          'सामान्य प्रश्नांची तयारी करा',
          'प्रॉजेक्ट्सची स्पष्ट माहिती ठेवा',
        ],
        resources: ['ऑनलाइन कोर्सेस', 'मॉक इंटरव्यू', 'प्रैक्टिस सेशन्स'],
      },
    },
    {
      id: 3,
      category: 'companies',
      title: 'भागीदार कंपन्या',
      titleEn: 'Partner Companies',
      icon: 'business',
      color: '#F59E0B',
      content: {
        description: 'विद्यापीठाशी संबंधित प्रमुख कंपन्या',
        sectors: [
          'माहिती तंत्रज्ञान',
          'बँकिंग आणि वित्त',
          'सल्लामसलत सेवा',
          'उत्पादन',
          'आरोग्य सेवा',
        ],
        topRecruiters: ['TCS', 'Infosys', 'Wipro', 'Accenture', 'Cognizant'],
      },
    },
    {
      id: 4,
      category: 'success',
      title: 'यशस्वी विद्यार्थी',
      titleEn: 'Success Stories',
      icon: 'trophy',
      color: '#8B5CF6',
      content: {
        description: 'आमच्या विद्यार्थ्यांच्या यशगाथा',
        stories: [
          {
            name: 'राहुल शर्मा',
            company: 'गूगल',
            package: '₹25 LPA',
            position: 'सॉफ्टवेअर इंजिनिअर',
          },
          {
            name: 'प्रिया पटेल',
            company: 'मायक्रोसॉफ्ट',
            package: '₹22 LPA',
            position: 'प्रोडक्ट मॅनेजर',
          },
          {
            name: 'अमित देशमुख',
            company: 'Amazon',
            package: '₹20 LPA',
            position: 'डेव्हलपर',
          },
        ],
      },
    },
  ];

  const filteredInfo = selectedCategory === 'all' 
    ? placementInfo 
    : placementInfo.filter(item => item.category === selectedCategory);

  const handleInfoPress = (info) => {
    setSelectedInfo(info);
    setModalVisible(true);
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
        <Text style={styles.headerTitle}>प्लेसमेंट माहिती</Text>
      </View>

      {/* Categories */}
      <View style={styles.categoriesContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryChip,
                selectedCategory === category.id && styles.categoryChipSelected
              ]}
              onPress={() => setSelectedCategory(category.id)}
            >
              <Text style={[
                styles.categoryText,
                selectedCategory === category.id && styles.categoryTextSelected
              ]}>
                {category.title}
              </Text>
              <Text style={[
                styles.categoryTextEn,
                selectedCategory === category.id && styles.categoryTextSelected
              ]}>
                {category.titleEn}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Placement Statistics */}
      <View style={styles.statsCard}>
        <Text style={styles.statsTitle}>प्लेसमेंट रेकॉर्ड</Text>
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>95%</Text>
            <Text style={styles.statLabel}>प्लेसमेंट दर</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>₹6.5L</Text>
            <Text style={styles.statLabel}>सरासरी पॅकेज</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>150+</Text>
            <Text style={styles.statLabel}>कंपन्या</Text>
          </View>
        </View>
      </View>

      {/* Information Cards */}
      <ScrollView style={styles.infoList}>
        {filteredInfo.map((info) => (
          <TouchableOpacity
            key={info.id}
            style={styles.infoCard}
            onPress={() => handleInfoPress(info)}
          >
            <View style={styles.infoHeader}>
              <View style={[styles.infoIcon, { backgroundColor: info.color }]}>
                <Ionicons name={info.icon} size={24} color="white" />
              </View>
              <View style={styles.infoDetails}>
                <Text style={styles.infoTitle}>{info.title}</Text>
                <Text style={styles.infoTitleEn}>{info.titleEn}</Text>
              </View>
              <Ionicons name="arrow-forward" size={20} color="#64748b" />
            </View>
            <Text style={styles.infoDescription}>{info.content.description}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Information Detail Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>तपशीलवार माहिती</Text>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setModalVisible(false)}
              >
                <Ionicons name="close" size={24} color="#64748b" />
              </TouchableOpacity>
            </View>

            {selectedInfo && (
              <ScrollView style={styles.modalBody}>
                <View style={styles.modalInfoHeader}>
                  <View style={[styles.modalIcon, { backgroundColor: selectedInfo.color }]}>
                    <Ionicons name={selectedInfo.icon} size={30} color="white" />
                  </View>
                  <View style={styles.modalInfoDetails}>
                    <Text style={styles.modalInfoTitle}>{selectedInfo.title}</Text>
                    <Text style={styles.modalInfoTitleEn}>{selectedInfo.titleEn}</Text>
                  </View>
                </View>

                <Text style={styles.modalDescription}>{selectedInfo.content.description}</Text>

                {selectedInfo.content.steps && (
                  <View style={styles.modalSection}>
                    <Text style={styles.modalSectionTitle}>प्रक्रियेचे टप्पे:</Text>
                    {selectedInfo.content.steps.map((step, index) => (
                      <View key={index} style={styles.stepItem}>
                        <View style={styles.stepNumber}>
                          <Text style={styles.stepNumberText}>{index + 1}</Text>
                        </View>
                        <Text style={styles.stepText}>{step}</Text>
                      </View>
                    ))}
                    {selectedInfo.content.timeline && (
                      <Text style={styles.timelineText}>
                        एकूण वेळ: {selectedInfo.content.timeline}
                      </Text>
                    )}
                  </View>
                )}

                {selectedInfo.content.tips && (
                  <View style={styles.modalSection}>
                    <Text style={styles.modalSectionTitle}>उपयुक्त टिप्स:</Text>
                    {selectedInfo.content.tips.map((tip, index) => (
                      <View key={index} style={styles.tipItem}>
                        <Ionicons name="bulb" size={16} color="#F59E0B" />
                        <Text style={styles.tipText}>{tip}</Text>
                      </View>
                    ))}
                  </View>
                )}

                {selectedInfo.content.sectors && (
                  <View style={styles.modalSection}>
                    <Text style={styles.modalSectionTitle}>मुख्य क्षेत्रे:</Text>
                    <View style={styles.sectorsList}>
                      {selectedInfo.content.sectors.map((sector, index) => (
                        <View key={index} style={styles.sectorChip}>
                          <Text style={styles.sectorText}>{sector}</Text>
                        </View>
                      ))}
                    </View>
                  </View>
                )}

                {selectedInfo.content.stories && (
                  <View style={styles.modalSection}>
                    <Text style={styles.modalSectionTitle}>यशगाथा:</Text>
                    {selectedInfo.content.stories.map((story, index) => (
                      <View key={index} style={styles.storyCard}>
                        <Text style={styles.storyName}>{story.name}</Text>
                        <Text style={styles.storyCompany}>{story.company}</Text>
                        <Text style={styles.storyPosition}>{story.position}</Text>
                        <Text style={styles.storyPackage}>{story.package}</Text>
                      </View>
                    ))}
                  </View>
                )}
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
  categoriesContainer: {
    backgroundColor: 'white',
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  categoryChip: {
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    alignItems: 'center',
  },
  categoryChipSelected: {
    backgroundColor: '#1e3a8a',
    borderColor: '#1e3a8a',
  },
  categoryText: {
    color: '#64748b',
    fontSize: 14,
    fontWeight: '500',
  },
  categoryTextEn: {
    color: '#64748b',
    fontSize: 10,
  },
  categoryTextSelected: {
    color: 'white',
  },
  statsCard: {
    backgroundColor: 'white',
    margin: 20,
    padding: 20,
    borderRadius: 12,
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
    textAlign: 'center',
    marginBottom: 15,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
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
    marginTop: 4,
  },
  infoList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  infoCard: {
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
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  infoIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  infoDetails: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  infoTitleEn: {
    fontSize: 12,
    color: '#64748b',
  },
  infoDescription: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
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
  modalInfoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  modalInfoDetails: {
    flex: 1,
  },
  modalInfoTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  modalInfoTitleEn: {
    fontSize: 14,
    color: '#64748b',
  },
  modalDescription: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 24,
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
  stepItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  stepNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#1e3a8a',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  stepNumberText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  stepText: {
    fontSize: 14,
    color: '#374151',
    flex: 1,
  },
  timelineText: {
    fontSize: 14,
    color: '#10B981',
    fontWeight: 'bold',
    marginTop: 10,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  tipText: {
    fontSize: 14,
    color: '#374151',
    marginLeft: 8,
    flex: 1,
  },
  sectorsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  sectorChip: {
    backgroundColor: '#e2e8f0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    marginRight: 8,
    marginBottom: 8,
  },
  sectorText: {
    fontSize: 12,
    color: '#475569',
    fontWeight: '500',
  },
  storyCard: {
    backgroundColor: '#f8fafc',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  storyName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  storyCompany: {
    fontSize: 14,
    color: '#3B82F6',
    fontWeight: '600',
  },
  storyPosition: {
    fontSize: 12,
    color: '#64748b',
  },
  storyPackage: {
    fontSize: 14,
    color: '#10B981',
    fontWeight: 'bold',
  },
});
