import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function IntroductionScreen({ navigation }) {
  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>प्रस्तावना / Introduction</Text>
      </View>

      {/* University Logo */}
      <View style={styles.logoContainer}>
        <Image 
          source={{ uri: 'https://i.imgur.com/RTMNULogo.png' }}
          style={styles.universityLogo}
          defaultSource={{ uri: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxjaXJjbGUgY3g9IjUwIiBjeT0iNTAiIHI9IjUwIiBmaWxsPSIjRkY4REM3Ii8+CjxwYXRoIGQ9Ik02MCAzMEgzMFY3MEg2MFYzMFoiIGZpbGw9IiMxRjJBNDQiLz4KPHBhdGggZD0iTTU1IDQ1SDQ1VjU1SDU1VjQ1WiIgZmlsbD0iI0ZGOERDNyIvPgo8L3N2Zz4K' }}
        />
        <Text style={styles.universityName}>राष्ट्रसंत तुकडोजी महाराज नागपूर विद्यापीठ</Text>
        <Text style={styles.universityNameEn}>Rashtrasant Tukadoji Maharaj Nagpur University</Text>
      </View>

      {/* Introduction Content */}
      <View style={styles.contentContainer}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>विद्यापीठाचा परिचय</Text>
          <Text style={styles.contentText}>
            राष्ट्रसंत तुकडोजी महाराज नागपूर विद्यापीठ हे महाराष्ट्रातील एक प्रमुख विद्यापीठ आहे. 
            १९२३ मध्ये स्थापन झालेले हे विद्यापीठ उच्च शिक्षणाच्या क्षेत्रात अग्रणी आहे.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>University Introduction</Text>
          <Text style={styles.contentText}>
            Rashtrasant Tukadoji Maharaj Nagpur University is one of the premier universities in Maharashtra. 
            Established in 1923, this university is a leader in the field of higher education.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>विद्यार्थी विकास विभाग</Text>
          <Text style={styles.contentText}>
            विद्यार्थी विकास विभाग विद्यार्थ्यांच्या सर्वांगीण विकासासाठी विविध योजना राबवते. 
            या ॲपद्वारे सर्व योजनांची माहिती एकाच ठिकाणी उपलब्ध करून देण्यात येत आहे.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Student Development Department</Text>
          <Text style={styles.contentText}>
            The Student Development Department implements various schemes for the overall development of students. 
            Through this app, information about all schemes is being made available at one place.
          </Text>
        </View>

        {/* Key Features */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>मुख्य वैशिष्ट्ये / Key Features</Text>
          <View style={styles.featuresList}>
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color="#10B981" />
              <Text style={styles.featureText}>सर्व योजनांची संपूर्ण माहिती</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color="#10B981" />
              <Text style={styles.featureText}>ऑनलाइन अर्ज प्रक्रिया</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color="#10B981" />
              <Text style={styles.featureText}>अर्जाची स्थिती तपासणे</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color="#10B981" />
              <Text style={styles.featureText}>ट्रेनिंग आणि प्लेसमेंट माहिती</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color="#10B981" />
              <Text style={styles.featureText}>शैक्षणिक सेवा</Text>
            </View>
          </View>
        </View>

        {/* Contact Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>संपर्क माहिती / Contact Information</Text>
          <View style={styles.contactContainer}>
            <View style={styles.contactItem}>
              <Ionicons name="location" size={20} color="#3B82F6" />
              <Text style={styles.contactText}>नागपूर विद्यापीठ, नागपूर - ४४००३३</Text>
            </View>
            <View style={styles.contactItem}>
              <Ionicons name="call" size={20} color="#3B82F6" />
              <Text style={styles.contactText}>+91-712-2500644</Text>
            </View>
            <View style={styles.contactItem}>
              <Ionicons name="mail" size={20} color="#3B82F6" />
              <Text style={styles.contactText}>registrar@rtmnu.ac.in</Text>
            </View>
            <View style={styles.contactItem}>
              <Ionicons name="globe" size={20} color="#3B82F6" />
              <Text style={styles.contactText}>www.rtmnu.ac.in</Text>
            </View>
          </View>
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
  logoContainer: {
    backgroundColor: 'white',
    alignItems: 'center',
    paddingVertical: 30,
    marginBottom: 20,
  },
  universityLogo: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 15,
  },
  universityName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e293b',
    textAlign: 'center',
    marginBottom: 5,
  },
  universityNameEn: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
  },
  contentContainer: {
    paddingHorizontal: 20,
  },
  section: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 15,
  },
  contentText: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 22,
    textAlign: 'justify',
  },
  featuresList: {
    marginTop: 10,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureText: {
    fontSize: 14,
    color: '#374151',
    marginLeft: 10,
    flex: 1,
  },
  contactContainer: {
    marginTop: 10,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  contactText: {
    fontSize: 14,
    color: '#374151',
    marginLeft: 10,
  },
});
