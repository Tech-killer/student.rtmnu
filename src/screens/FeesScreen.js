import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function FeesScreen() {
  const [selectedSemester, setSelectedSemester] = useState('Current Semester');

  const semesters = ['Current Semester', 'Previous Semesters', 'All Semesters'];

  const feeData = {
    studentInfo: {
      name: 'Harsh Sharma',
      studentId: 'RTM2021CS001',
      course: 'B.E. Computer Science',
      semester: 'VI',
    },
    currentFees: {
      tuitionFee: 45000,
      examFee: 3000,
      libraryFee: 1500,
      labFee: 5000,
      developmentFee: 2000,
      total: 56500,
      dueDate: '2025-07-30',
      status: 'pending',
    },
    paymentHistory: [
      {
        id: 1,
        semester: 'Semester V',
        amount: 55000,
        date: '2025-01-15',
        status: 'paid',
        receiptNo: 'RCP2025001',
      },
      {
        id: 2,
        semester: 'Semester IV',
        amount: 52000,
        date: '2024-07-20',
        status: 'paid',
        receiptNo: 'RCP2024002',
      },
      {
        id: 3,
        semester: 'Semester III',
        amount: 50000,
        date: '2024-01-10',
        status: 'paid',
        receiptNo: 'RCP2024001',
      },
    ],
  };

  const paymentMethods = [
    { id: 1, name: 'Credit/Debit Card', icon: 'card', available: true },
    { id: 2, name: 'Net Banking', icon: 'globe', available: true },
    { id: 3, name: 'UPI Payment', icon: 'phone-portrait', available: true },
    { id: 4, name: 'Bank Challan', icon: 'document', available: true },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'paid': return '#10B981';
      case 'pending': return '#F59E0B';
      case 'overdue': return '#EF4444';
      default: return '#64748b';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'paid': return 'checkmark-circle';
      case 'pending': return 'time';
      case 'overdue': return 'warning';
      default: return 'help-circle';
    }
  };

  const handlePayment = (method) => {
    Alert.alert(
      'Payment',
      `Proceed with ${method.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Proceed', 
          onPress: () => Alert.alert('Success', 'Payment gateway will be implemented.') 
        },
      ]
    );
  };

  const handleDownloadReceipt = (receiptNo) => {
    Alert.alert('Download', `Receipt ${receiptNo} will be downloaded.`);
  };

  const getDaysUntilDue = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysUntilDue = getDaysUntilDue(feeData.currentFees.dueDate);

  return (
    <ScrollView style={styles.container}>
      {/* Student Info */}
      <View style={styles.studentInfoCard}>
        <View style={styles.studentHeader}>
          <Ionicons name="person-circle" size={40} color="#1e3a8a" />
          <View style={styles.studentDetails}>
            <Text style={styles.studentName}>{feeData.studentInfo.name}</Text>
            <Text style={styles.studentId}>ID: {feeData.studentInfo.studentId}</Text>
            <Text style={styles.studentCourse}>{feeData.studentInfo.course}</Text>
          </View>
        </View>
      </View>

      {/* Current Fees */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Current Semester Fees</Text>
        <View style={styles.feesCard}>
          <View style={styles.feesHeader}>
            <View style={styles.semesterInfo}>
              <Text style={styles.semesterTitle}>Semester {feeData.studentInfo.semester}</Text>
              <Text style={styles.academicYear}>Academic Year 2024-25</Text>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(feeData.currentFees.status) }]}>
              <Ionicons name={getStatusIcon(feeData.currentFees.status)} size={16} color="white" />
              <Text style={styles.statusText}>{feeData.currentFees.status.toUpperCase()}</Text>
            </View>
          </View>

          <View style={styles.feeBreakdown}>
            <Text style={styles.breakdownTitle}>Fee Breakdown</Text>
            <View style={styles.feeItem}>
              <Text style={styles.feeLabel}>Tuition Fee</Text>
              <Text style={styles.feeAmount}>₹{feeData.currentFees.tuitionFee.toLocaleString()}</Text>
            </View>
            <View style={styles.feeItem}>
              <Text style={styles.feeLabel}>Examination Fee</Text>
              <Text style={styles.feeAmount}>₹{feeData.currentFees.examFee.toLocaleString()}</Text>
            </View>
            <View style={styles.feeItem}>
              <Text style={styles.feeLabel}>Library Fee</Text>
              <Text style={styles.feeAmount}>₹{feeData.currentFees.libraryFee.toLocaleString()}</Text>
            </View>
            <View style={styles.feeItem}>
              <Text style={styles.feeLabel}>Laboratory Fee</Text>
              <Text style={styles.feeAmount}>₹{feeData.currentFees.labFee.toLocaleString()}</Text>
            </View>
            <View style={styles.feeItem}>
              <Text style={styles.feeLabel}>Development Fee</Text>
              <Text style={styles.feeAmount}>₹{feeData.currentFees.developmentFee.toLocaleString()}</Text>
            </View>
            <View style={[styles.feeItem, styles.totalFeeItem]}>
              <Text style={styles.totalFeeLabel}>Total Amount</Text>
              <Text style={styles.totalFeeAmount}>₹{feeData.currentFees.total.toLocaleString()}</Text>
            </View>
          </View>

          <View style={styles.dueDateContainer}>
            <Ionicons name="calendar" size={20} color="#F59E0B" />
            <Text style={styles.dueDateText}>
              Due Date: {feeData.currentFees.dueDate}
            </Text>
            {daysUntilDue > 0 && (
              <Text style={styles.daysRemaining}>
                ({daysUntilDue} days remaining)
              </Text>
            )}
          </View>

          {feeData.currentFees.status === 'pending' && (
            <TouchableOpacity style={styles.payNowButton}>
              <Ionicons name="card" size={20} color="white" />
              <Text style={styles.payNowText}>Pay Now</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Payment Methods */}
      {feeData.currentFees.status === 'pending' && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Methods</Text>
          <View style={styles.paymentMethodsContainer}>
            {paymentMethods.map((method) => (
              <TouchableOpacity
                key={method.id}
                style={[
                  styles.paymentMethodCard,
                  !method.available && styles.paymentMethodDisabled
                ]}
                onPress={() => method.available && handlePayment(method)}
                disabled={!method.available}
              >
                <Ionicons name={method.icon} size={24} color={method.available ? '#1e3a8a' : '#9ca3af'} />
                <Text style={[
                  styles.paymentMethodText,
                  !method.available && styles.paymentMethodTextDisabled
                ]}>
                  {method.name}
                </Text>
                {method.available && (
                  <Ionicons name="arrow-forward" size={16} color="#64748b" />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      {/* Payment History */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Payment History</Text>
        <View style={styles.historyContainer}>
          {feeData.paymentHistory.map((payment) => (
            <View key={payment.id} style={styles.historyItem}>
              <View style={styles.historyLeft}>
                <View style={[styles.historyStatusIcon, { backgroundColor: getStatusColor(payment.status) }]}>
                  <Ionicons name={getStatusIcon(payment.status)} size={16} color="white" />
                </View>
                <View style={styles.historyDetails}>
                  <Text style={styles.historySemester}>{payment.semester}</Text>
                  <Text style={styles.historyDate}>{payment.date}</Text>
                  <Text style={styles.historyReceipt}>Receipt: {payment.receiptNo}</Text>
                </View>
              </View>
              <View style={styles.historyRight}>
                <Text style={styles.historyAmount}>₹{payment.amount.toLocaleString()}</Text>
                <TouchableOpacity 
                  style={styles.downloadButton}
                  onPress={() => handleDownloadReceipt(payment.receiptNo)}
                >
                  <Ionicons name="download" size={16} color="#3B82F6" />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Important Notes */}
      <View style={styles.section}>
        <View style={styles.notesCard}>
          <View style={styles.notesHeader}>
            <Ionicons name="information-circle" size={20} color="#3B82F6" />
            <Text style={styles.notesTitle}>Important Notes</Text>
          </View>
          <Text style={styles.noteText}>• Late fee of ₹500 will be charged after due date</Text>
          <Text style={styles.noteText}>• Fee payment is mandatory for exam admission</Text>
          <Text style={styles.noteText}>• For payment issues, contact finance department</Text>
          <Text style={styles.noteText}>• Keep payment receipts for future reference</Text>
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
  studentInfoCard: {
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
  studentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  studentDetails: {
    marginLeft: 15,
    flex: 1,
  },
  studentName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  studentId: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 2,
  },
  studentCourse: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 2,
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
  feesCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  feesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  semesterInfo: {
    flex: 1,
  },
  semesterTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  academicYear: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 2,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  feeBreakdown: {
    marginBottom: 20,
  },
  breakdownTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 15,
  },
  feeItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  feeLabel: {
    fontSize: 14,
    color: '#64748b',
  },
  feeAmount: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1e293b',
  },
  totalFeeItem: {
    borderBottomWidth: 0,
    borderTopWidth: 2,
    borderTopColor: '#e2e8f0',
    paddingTop: 12,
    marginTop: 8,
  },
  totalFeeLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  totalFeeAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e3a8a',
  },
  dueDateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fef3c7',
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  dueDateText: {
    fontSize: 14,
    color: '#92400e',
    marginLeft: 8,
    fontWeight: '500',
  },
  daysRemaining: {
    fontSize: 12,
    color: '#92400e',
    marginLeft: 5,
  },
  payNowButton: {
    backgroundColor: '#1e3a8a',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    borderRadius: 10,
  },
  payNowText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  paymentMethodsContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  paymentMethodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  paymentMethodDisabled: {
    opacity: 0.5,
  },
  paymentMethodText: {
    fontSize: 16,
    color: '#1e293b',
    marginLeft: 15,
    flex: 1,
  },
  paymentMethodTextDisabled: {
    color: '#9ca3af',
  },
  historyContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  historyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  historyLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  historyStatusIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  historyDetails: {
    flex: 1,
  },
  historySemester: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
  },
  historyDate: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 2,
  },
  historyReceipt: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 2,
  },
  historyRight: {
    alignItems: 'flex-end',
  },
  historyAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#10B981',
    marginBottom: 5,
  },
  downloadButton: {
    padding: 5,
  },
  notesCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  notesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  notesTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginLeft: 8,
  },
  noteText: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 8,
    lineHeight: 20,
  },
});
