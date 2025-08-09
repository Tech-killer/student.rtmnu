import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function NoticesScreen() {
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedNotice, setSelectedNotice] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const categories = ['All', 'Exam', 'Academic', 'Fee', 'General', 'Admission'];

  const notices = [
    {
      id: 1,
      title: 'Winter Semester Examination Schedule 2025',
      category: 'Exam',
      date: '2025-07-14',
      priority: 'high',
      content: 'The examination schedule for Winter Semester 2025 has been released. Students are advised to check their exam dates and plan accordingly. The examinations will begin from July 25, 2025.',
      attachments: ['exam_schedule_2025.pdf'],
      department: 'Controller of Examinations',
    },
    {
      id: 2,
      title: 'Fee Payment Deadline Extended',
      category: 'Fee',
      date: '2025-07-12',
      priority: 'high',
      content: 'Due to technical issues with the payment gateway, the fee payment deadline has been extended till July 30, 2025. Students can pay their fees online or visit the fee counter.',
      attachments: ['fee_notice.pdf'],
      department: 'Finance Department',
    },
    {
      id: 3,
      title: 'New Library Books Available',
      category: 'Academic',
      date: '2025-07-10',
      priority: 'medium',
      content: 'The library has acquired new books in Computer Science, Management, and Engineering. Students can check the online catalog for availability.',
      attachments: [],
      department: 'Library Services',
    },
    {
      id: 4,
      title: 'Summer Placement Drive 2025',
      category: 'General',
      date: '2025-07-08',
      priority: 'medium',
      content: 'Companies like TCS, Infosys, and Wipro will be visiting the campus for placements. Eligible students should register through the placement portal.',
      attachments: ['placement_companies.pdf'],
      department: 'Training & Placement Cell',
    },
    {
      id: 5,
      title: 'PhD Admission Applications Open',
      category: 'Admission',
      date: '2025-07-05',
      priority: 'low',
      content: 'Applications for PhD programs in various departments are now open. Last date for submission is August 15, 2025.',
      attachments: ['phd_prospectus.pdf'],
      department: 'Admission Office',
    },
    {
      id: 6,
      title: 'University Sports Championship',
      category: 'General',
      date: '2025-07-03',
      priority: 'low',
      content: 'Inter-college sports championship will be held from August 1-10, 2025. Students interested in participating should contact the sports department.',
      attachments: [],
      department: 'Sports Department',
    },
  ];

  const filteredNotices = notices.filter(notice => {
    const matchesSearch = notice.title.toLowerCase().includes(searchText.toLowerCase()) ||
                         notice.content.toLowerCase().includes(searchText.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || notice.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#EF4444';
      case 'medium': return '#F59E0B';
      case 'low': return '#10B981';
      default: return '#64748b';
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high': return 'alert-circle';
      case 'medium': return 'warning';
      case 'low': return 'information-circle';
      default: return 'document';
    }
  };

  const handleNoticePress = (notice) => {
    setSelectedNotice(notice);
    setModalVisible(true);
  };

  return (
    <View style={styles.container}>
      {/* Search and Filter */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Ionicons name="search" size={20} color="#64748b" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search notices..."
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>
        
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesContainer}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryChip,
                selectedCategory === category && styles.categoryChipSelected
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text style={[
                styles.categoryChipText,
                selectedCategory === category && styles.categoryChipTextSelected
              ]}>
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Notices List */}
      <ScrollView style={styles.noticesList}>
        {filteredNotices.map((notice) => (
          <TouchableOpacity
            key={notice.id}
            style={styles.noticeCard}
            onPress={() => handleNoticePress(notice)}
          >
            <View style={styles.noticeHeader}>
              <View style={styles.priorityContainer}>
                <Ionicons
                  name={getPriorityIcon(notice.priority)}
                  size={20}
                  color={getPriorityColor(notice.priority)}
                />
                <Text style={[styles.priorityText, { color: getPriorityColor(notice.priority) }]}>
                  {notice.priority.toUpperCase()}
                </Text>
              </View>
              <Text style={styles.noticeDate}>{notice.date}</Text>
            </View>
            
            <Text style={styles.noticeTitle}>{notice.title}</Text>
            <Text style={styles.noticeCategory}>{notice.category}</Text>
            <Text style={styles.noticeDepartment}>From: {notice.department}</Text>
            
            <View style={styles.noticeFooter}>
              {notice.attachments.length > 0 && (
                <View style={styles.attachmentIndicator}>
                  <Ionicons name="attach" size={16} color="#64748b" />
                  <Text style={styles.attachmentText}>{notice.attachments.length} attachment(s)</Text>
                </View>
              )}
              <Ionicons name="arrow-forward" size={20} color="#64748b" />
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Notice Detail Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Notice Details</Text>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setModalVisible(false)}
              >
                <Ionicons name="close" size={24} color="#64748b" />
              </TouchableOpacity>
            </View>

            {selectedNotice && (
              <ScrollView style={styles.modalBody}>
                <View style={styles.modalNoticeHeader}>
                  <View style={styles.priorityContainer}>
                    <Ionicons
                      name={getPriorityIcon(selectedNotice.priority)}
                      size={20}
                      color={getPriorityColor(selectedNotice.priority)}
                    />
                    <Text style={[styles.priorityText, { color: getPriorityColor(selectedNotice.priority) }]}>
                      {selectedNotice.priority.toUpperCase()}
                    </Text>
                  </View>
                  <Text style={styles.modalDate}>{selectedNotice.date}</Text>
                </View>

                <Text style={styles.modalNoticeTitle}>{selectedNotice.title}</Text>
                <Text style={styles.modalCategory}>{selectedNotice.category}</Text>
                <Text style={styles.modalDepartment}>From: {selectedNotice.department}</Text>

                <View style={styles.contentContainer}>
                  <Text style={styles.contentTitle}>Details:</Text>
                  <Text style={styles.contentText}>{selectedNotice.content}</Text>
                </View>

                {selectedNotice.attachments.length > 0 && (
                  <View style={styles.attachmentsContainer}>
                    <Text style={styles.attachmentsTitle}>Attachments:</Text>
                    {selectedNotice.attachments.map((attachment, index) => (
                      <TouchableOpacity key={index} style={styles.attachmentItem}>
                        <Ionicons name="document" size={20} color="#3B82F6" />
                        <Text style={styles.attachmentName}>{attachment}</Text>
                        <Ionicons name="download" size={16} color="#3B82F6" />
                      </TouchableOpacity>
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
  searchContainer: {
    backgroundColor: 'white',
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f5f9',
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
  },
  categoriesContainer: {
    flexDirection: 'row',
  },
  categoryChip: {
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  categoryChipSelected: {
    backgroundColor: '#1e3a8a',
    borderColor: '#1e3a8a',
  },
  categoryChipText: {
    color: '#64748b',
    fontSize: 14,
    fontWeight: '500',
  },
  categoryChipTextSelected: {
    color: 'white',
  },
  noticesList: {
    flex: 1,
    padding: 20,
  },
  noticeCard: {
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
  noticeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  priorityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  priorityText: {
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 5,
  },
  noticeDate: {
    fontSize: 12,
    color: '#64748b',
  },
  noticeTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 5,
  },
  noticeCategory: {
    fontSize: 12,
    color: '#3B82F6',
    fontWeight: '500',
    marginBottom: 3,
  },
  noticeDepartment: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 10,
  },
  noticeFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  attachmentIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  attachmentText: {
    fontSize: 12,
    color: '#64748b',
    marginLeft: 5,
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
  modalNoticeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  modalDate: {
    fontSize: 14,
    color: '#64748b',
  },
  modalNoticeTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 8,
  },
  modalCategory: {
    fontSize: 14,
    color: '#3B82F6',
    fontWeight: '600',
    marginBottom: 5,
  },
  modalDepartment: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 20,
  },
  contentContainer: {
    marginBottom: 20,
  },
  contentTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 10,
  },
  contentText: {
    fontSize: 15,
    color: '#374151',
    lineHeight: 22,
  },
  attachmentsContainer: {
    marginTop: 10,
  },
  attachmentsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 10,
  },
  attachmentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  attachmentName: {
    flex: 1,
    fontSize: 14,
    color: '#3B82F6',
    marginLeft: 10,
  },
});
