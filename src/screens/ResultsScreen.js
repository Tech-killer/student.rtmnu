import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ResultsScreen() {
  const [seatNumber, setSeatNumber] = useState('');
  const [selectedSemester, setSelectedSemester] = useState('');
  const [showResult, setShowResult] = useState(false);

  const semesters = [
    'Semester I',
    'Semester II', 
    'Semester III',
    'Semester IV',
    'Semester V',
    'Semester VI',
  ];

  // Sample result data
  const sampleResult = {
    studentName: 'John Doe',
    seatNumber: '123456',
    semester: 'Semester V',
    college: 'Government College of Engineering',
    program: 'Bachelor of Engineering - Computer Science',
    subjects: [
      { name: 'Software Engineering', credits: 4, grade: 'A+', points: 10, total: 40 },
      { name: 'Database Management', credits: 4, grade: 'A', points: 9, total: 36 },
      { name: 'Computer Networks', credits: 4, grade: 'A+', points: 10, total: 40 },
      { name: 'Web Technologies', credits: 3, grade: 'A', points: 9, total: 27 },
      { name: 'Mobile Development', credits: 3, grade: 'B+', points: 8, total: 24 },
    ],
    totalCredits: 18,
    totalPoints: 167,
    sgpa: 9.28,
    cgpa: 8.85,
    result: 'FIRST CLASS WITH DISTINCTION',
  };

  const handleSearchResult = () => {
    if (!seatNumber.trim()) {
      Alert.alert('Error', 'Please enter your seat number');
      return;
    }
    if (!selectedSemester) {
      Alert.alert('Error', 'Please select a semester');
      return;
    }
    setShowResult(true);
  };

  const getGradeColor = (grade) => {
    switch (grade) {
      case 'A+': return '#10B981';
      case 'A': return '#3B82F6';
      case 'B+': return '#F59E0B';
      case 'B': return '#EF4444';
      default: return '#64748b';
    }
  };

  return (
    <ScrollView style={styles.container}>
      {!showResult ? (
        // Search Form
        <View style={styles.searchContainer}>
          <View style={styles.searchCard}>
            <View style={styles.searchHeader}>
              <Ionicons name="search" size={24} color="#1e3a8a" />
              <Text style={styles.searchTitle}>Search Results</Text>
            </View>
            
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Seat Number</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your seat number"
                value={seatNumber}
                onChangeText={setSeatNumber}
                keyboardType="numeric"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Select Semester</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.semesterContainer}>
                {semesters.map((semester) => (
                  <TouchableOpacity
                    key={semester}
                    style={[
                      styles.semesterChip,
                      selectedSemester === semester && styles.semesterChipSelected
                    ]}
                    onPress={() => setSelectedSemester(semester)}
                  >
                    <Text style={[
                      styles.semesterChipText,
                      selectedSemester === semester && styles.semesterChipTextSelected
                    ]}>
                      {semester}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            <TouchableOpacity style={styles.searchButton} onPress={handleSearchResult}>
              <Ionicons name="search" size={20} color="white" />
              <Text style={styles.searchButtonText}>Search Result</Text>
            </TouchableOpacity>
          </View>

          {/* Quick Links */}
          <View style={styles.quickLinksContainer}>
            <Text style={styles.sectionTitle}>Quick Links</Text>
            <TouchableOpacity style={styles.linkCard}>
              <Ionicons name="document-text" size={24} color="#3B82F6" />
              <View style={styles.linkInfo}>
                <Text style={styles.linkTitle}>Result Statistics</Text>
                <Text style={styles.linkDescription}>View semester wise statistics</Text>
              </View>
              <Ionicons name="arrow-forward" size={20} color="#64748b" />
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.linkCard}>
              <Ionicons name="download" size={24} color="#10B981" />
              <View style={styles.linkInfo}>
                <Text style={styles.linkTitle}>Download Marksheet</Text>
                <Text style={styles.linkDescription}>Get official marksheet PDF</Text>
              </View>
              <Ionicons name="arrow-forward" size={20} color="#64748b" />
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        // Result Display
        <View style={styles.resultContainer}>
          <View style={styles.resultHeader}>
            <TouchableOpacity 
              style={styles.backButton}
              onPress={() => setShowResult(false)}
            >
              <Ionicons name="arrow-back" size={24} color="#1e3a8a" />
            </TouchableOpacity>
            <Text style={styles.resultTitle}>Examination Result</Text>
          </View>

          <View style={styles.resultCard}>
            <View style={styles.studentInfo}>
              <Text style={styles.studentName}>{sampleResult.studentName}</Text>
              <Text style={styles.studentDetails}>Seat No: {sampleResult.seatNumber}</Text>
              <Text style={styles.studentDetails}>{sampleResult.college}</Text>
              <Text style={styles.studentDetails}>{sampleResult.program}</Text>
              <Text style={styles.studentDetails}>{sampleResult.semester}</Text>
            </View>

            <View style={styles.gradesContainer}>
              <Text style={styles.gradesTitle}>Subject-wise Results</Text>
              {sampleResult.subjects.map((subject, index) => (
                <View key={index} style={styles.subjectRow}>
                  <View style={styles.subjectInfo}>
                    <Text style={styles.subjectName}>{subject.name}</Text>
                    <Text style={styles.subjectCredits}>Credits: {subject.credits}</Text>
                  </View>
                  <View style={styles.gradeInfo}>
                    <View style={[styles.gradeBadge, { backgroundColor: getGradeColor(subject.grade) }]}>
                      <Text style={styles.gradeText}>{subject.grade}</Text>
                    </View>
                    <Text style={styles.pointsText}>{subject.total} pts</Text>
                  </View>
                </View>
              ))}
            </View>

            <View style={styles.summaryContainer}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Total Credits:</Text>
                <Text style={styles.summaryValue}>{sampleResult.totalCredits}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Total Points:</Text>
                <Text style={styles.summaryValue}>{sampleResult.totalPoints}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>SGPA:</Text>
                <Text style={[styles.summaryValue, styles.sgpaValue]}>{sampleResult.sgpa}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>CGPA:</Text>
                <Text style={[styles.summaryValue, styles.cgpaValue]}>{sampleResult.cgpa}</Text>
              </View>
            </View>

            <View style={styles.resultStatus}>
              <Text style={styles.resultText}>{sampleResult.result}</Text>
            </View>

            <TouchableOpacity style={styles.downloadButton}>
              <Ionicons name="download" size={20} color="white" />
              <Text style={styles.downloadButtonText}>Download Marksheet</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  searchContainer: {
    padding: 20,
  },
  searchCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    marginBottom: 20,
  },
  searchHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  searchTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e3a8a',
    marginLeft: 10,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    backgroundColor: '#f9fafb',
  },
  semesterContainer: {
    marginTop: 10,
  },
  semesterChip: {
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  semesterChipSelected: {
    backgroundColor: '#1e3a8a',
    borderColor: '#1e3a8a',
  },
  semesterChipText: {
    color: '#64748b',
    fontSize: 14,
    fontWeight: '500',
  },
  semesterChipTextSelected: {
    color: 'white',
  },
  searchButton: {
    backgroundColor: '#1e3a8a',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  searchButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  quickLinksContainer: {
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 15,
  },
  linkCard: {
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  linkInfo: {
    flex: 1,
    marginLeft: 15,
  },
  linkTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
  },
  linkDescription: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 2,
  },
  resultContainer: {
    padding: 20,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  backButton: {
    marginRight: 15,
  },
  resultTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e3a8a',
  },
  resultCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  studentInfo: {
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    paddingBottom: 15,
    marginBottom: 20,
  },
  studentName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 8,
  },
  studentDetails: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 4,
  },
  gradesContainer: {
    marginBottom: 20,
  },
  gradesTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 15,
  },
  subjectRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  subjectInfo: {
    flex: 1,
  },
  subjectName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1e293b',
  },
  subjectCredits: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 2,
  },
  gradeInfo: {
    alignItems: 'center',
  },
  gradeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 4,
  },
  gradeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  pointsText: {
    fontSize: 12,
    color: '#64748b',
  },
  summaryContainer: {
    backgroundColor: '#f8fafc',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 16,
    color: '#64748b',
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
  },
  sgpaValue: {
    color: '#3B82F6',
  },
  cgpaValue: {
    color: '#10B981',
  },
  resultStatus: {
    backgroundColor: '#10B981',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  resultText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  downloadButton: {
    backgroundColor: '#1e3a8a',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    borderRadius: 10,
  },
  downloadButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});
