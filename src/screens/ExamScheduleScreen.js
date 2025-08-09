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

export default function ExamScheduleScreen() {
  const [selectedSemester, setSelectedSemester] = useState('Semester VI');
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedExam, setSelectedExam] = useState(null);

  const semesters = ['Semester V', 'Semester VI', 'Semester VII', 'Semester VIII'];

  const examSchedule = {
    'Semester VI': [
      {
        id: 1,
        subject: 'Software Engineering',
        code: 'CS601',
        date: '2025-07-25',
        time: '09:00 AM - 12:00 PM',
        venue: 'Examination Hall A',
        duration: '3 hours',
        type: 'Theory',
        instructor: 'Dr. Rajesh Kumar',
      },
      {
        id: 2,
        subject: 'Database Management System',
        code: 'CS602',
        date: '2025-07-27',
        time: '09:00 AM - 12:00 PM',
        venue: 'Examination Hall B',
        duration: '3 hours',
        type: 'Theory',
        instructor: 'Prof. Priya Sharma',
      },
      {
        id: 3,
        subject: 'Computer Networks',
        code: 'CS603',
        date: '2025-07-29',
        time: '02:00 PM - 05:00 PM',
        venue: 'Computer Lab 1',
        duration: '3 hours',
        type: 'Practical',
        instructor: 'Dr. Amit Patel',
      },
      {
        id: 4,
        subject: 'Web Technologies',
        code: 'CS604',
        date: '2025-08-01',
        time: '09:00 AM - 12:00 PM',
        venue: 'Examination Hall A',
        duration: '3 hours',
        type: 'Theory',
        instructor: 'Ms. Neha Singh',
      },
      {
        id: 5,
        subject: 'Mobile App Development',
        code: 'CS605',
        date: '2025-08-03',
        time: '02:00 PM - 05:00 PM',
        venue: 'Computer Lab 2',
        duration: '3 hours',
        type: 'Practical',
        instructor: 'Mr. Suresh Gupta',
      },
    ],
  };

  const currentSchedule = examSchedule[selectedSemester] || [];

  const getExamTypeColor = (type) => {
    return type === 'Theory' ? '#3B82F6' : '#10B981';
  };

  const getDaysUntilExam = (examDate) => {
    const today = new Date();
    const exam = new Date(examDate);
    const diffTime = exam - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const handleExamPress = (exam) => {
    setSelectedExam(exam);
    setModalVisible(true);
  };

  return (
    <View style={styles.container}>
      {/* Semester Selection */}
      <View style={styles.semesterContainer}>
        <Text style={styles.sectionTitle}>Select Semester</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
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

      {/* Exam Schedule */}
      <ScrollView style={styles.scheduleContainer}>
        <View style={styles.scheduleHeader}>
          <Text style={styles.scheduleTitle}>Examination Schedule</Text>
          <Text style={styles.scheduleSubtitle}>{selectedSemester}</Text>
        </View>

        {currentSchedule.length > 0 ? (
          currentSchedule.map((exam) => {
            const daysUntil = getDaysUntilExam(exam.date);
            return (
              <TouchableOpacity
                key={exam.id}
                style={styles.examCard}
                onPress={() => handleExamPress(exam)}
              >
                <View style={styles.examHeader}>
                  <View style={styles.examLeft}>
                    <Text style={styles.examSubject}>{exam.subject}</Text>
                    <Text style={styles.examCode}>{exam.code}</Text>
                  </View>
                  <View style={[styles.examTypeBadge, { backgroundColor: getExamTypeColor(exam.type) }]}>
                    <Text style={styles.examTypeText}>{exam.type}</Text>
                  </View>
                </View>

                <View style={styles.examDetails}>
                  <View style={styles.examDetailRow}>
                    <Ionicons name="calendar" size={16} color="#64748b" />
                    <Text style={styles.examDetailText}>{exam.date}</Text>
                  </View>
                  <View style={styles.examDetailRow}>
                    <Ionicons name="time" size={16} color="#64748b" />
                    <Text style={styles.examDetailText}>{exam.time}</Text>
                  </View>
                  <View style={styles.examDetailRow}>
                    <Ionicons name="location" size={16} color="#64748b" />
                    <Text style={styles.examDetailText}>{exam.venue}</Text>
                  </View>
                </View>

                <View style={styles.examFooter}>
                  <View style={styles.countdownContainer}>
                    {daysUntil > 0 ? (
                      <>
                        <Ionicons name="time" size={16} color="#F59E0B" />
                        <Text style={styles.countdownText}>
                          {daysUntil} day{daysUntil !== 1 ? 's' : ''} remaining
                        </Text>
                      </>
                    ) : daysUntil === 0 ? (
                      <>
                        <Ionicons name="alert-circle" size={16} color="#EF4444" />
                        <Text style={[styles.countdownText, { color: '#EF4444' }]}>Today</Text>
                      </>
                    ) : (
                      <>
                        <Ionicons name="checkmark-circle" size={16} color="#10B981" />
                        <Text style={[styles.countdownText, { color: '#10B981' }]}>Completed</Text>
                      </>
                    )}
                  </View>
                  <Ionicons name="arrow-forward" size={16} color="#64748b" />
                </View>
              </TouchableOpacity>
            );
          })
        ) : (
          <View style={styles.noDataContainer}>
            <Ionicons name="calendar-outline" size={64} color="#d1d5db" />
            <Text style={styles.noDataText}>No exams scheduled</Text>
            <Text style={styles.noDataSubtext}>Check back later for updates</Text>
          </View>
        )}
      </ScrollView>

      {/* Exam Detail Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Exam Details</Text>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setModalVisible(false)}
              >
                <Ionicons name="close" size={24} color="#64748b" />
              </TouchableOpacity>
            </View>

            {selectedExam && (
              <ScrollView style={styles.modalBody}>
                <View style={styles.modalExamHeader}>
                  <Text style={styles.modalExamSubject}>{selectedExam.subject}</Text>
                  <View style={[styles.examTypeBadge, { backgroundColor: getExamTypeColor(selectedExam.type) }]}>
                    <Text style={styles.examTypeText}>{selectedExam.type}</Text>
                  </View>
                </View>

                <Text style={styles.modalExamCode}>Course Code: {selectedExam.code}</Text>

                <View style={styles.modalDetailsContainer}>
                  <View style={styles.modalDetailItem}>
                    <Ionicons name="calendar" size={20} color="#3B82F6" />
                    <View style={styles.modalDetailInfo}>
                      <Text style={styles.modalDetailLabel}>Exam Date</Text>
                      <Text style={styles.modalDetailValue}>{selectedExam.date}</Text>
                    </View>
                  </View>

                  <View style={styles.modalDetailItem}>
                    <Ionicons name="time" size={20} color="#F59E0B" />
                    <View style={styles.modalDetailInfo}>
                      <Text style={styles.modalDetailLabel}>Time</Text>
                      <Text style={styles.modalDetailValue}>{selectedExam.time}</Text>
                    </View>
                  </View>

                  <View style={styles.modalDetailItem}>
                    <Ionicons name="hourglass" size={20} color="#8B5CF6" />
                    <View style={styles.modalDetailInfo}>
                      <Text style={styles.modalDetailLabel}>Duration</Text>
                      <Text style={styles.modalDetailValue}>{selectedExam.duration}</Text>
                    </View>
                  </View>

                  <View style={styles.modalDetailItem}>
                    <Ionicons name="location" size={20} color="#10B981" />
                    <View style={styles.modalDetailInfo}>
                      <Text style={styles.modalDetailLabel}>Venue</Text>
                      <Text style={styles.modalDetailValue}>{selectedExam.venue}</Text>
                    </View>
                  </View>

                  <View style={styles.modalDetailItem}>
                    <Ionicons name="person" size={20} color="#06B6D4" />
                    <View style={styles.modalDetailInfo}>
                      <Text style={styles.modalDetailLabel}>Instructor</Text>
                      <Text style={styles.modalDetailValue}>{selectedExam.instructor}</Text>
                    </View>
                  </View>
                </View>

                <TouchableOpacity style={styles.addToCalendarButton}>
                  <Ionicons name="calendar-outline" size={20} color="white" />
                  <Text style={styles.addToCalendarText}>Add to Calendar</Text>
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
  semesterContainer: {
    backgroundColor: 'white',
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 15,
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
  scheduleContainer: {
    flex: 1,
    padding: 20,
  },
  scheduleHeader: {
    marginBottom: 20,
  },
  scheduleTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  scheduleSubtitle: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 2,
  },
  examCard: {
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
  examHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  examLeft: {
    flex: 1,
  },
  examSubject: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 4,
  },
  examCode: {
    fontSize: 12,
    color: '#64748b',
  },
  examTypeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  examTypeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  examDetails: {
    marginBottom: 12,
  },
  examDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  examDetailText: {
    fontSize: 14,
    color: '#64748b',
    marginLeft: 8,
  },
  examFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  countdownContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  countdownText: {
    fontSize: 12,
    color: '#F59E0B',
    marginLeft: 5,
    fontWeight: '500',
  },
  noDataContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  noDataText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#64748b',
    marginTop: 15,
  },
  noDataSubtext: {
    fontSize: 14,
    color: '#9ca3af',
    marginTop: 5,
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
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  closeButton: {
    padding: 5,
  },
  modalBody: {
    flex: 1,
  },
  modalExamHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  modalExamSubject: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
    flex: 1,
    marginRight: 10,
  },
  modalExamCode: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 20,
  },
  modalDetailsContainer: {
    marginBottom: 20,
  },
  modalDetailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  modalDetailInfo: {
    marginLeft: 15,
    flex: 1,
  },
  modalDetailLabel: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 2,
  },
  modalDetailValue: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1e293b',
  },
  addToCalendarButton: {
    backgroundColor: '#1e3a8a',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    borderRadius: 10,
  },
  addToCalendarText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});
