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

export default function LibraryScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Computer Science', 'Engineering', 'Mathematics', 'Management', 'General'];

  const libraryServices = [
    {
      id: 1,
      title: 'Search Books',
      description: 'Find books in library catalog',
      icon: 'search',
      color: '#3B82F6',
      action: 'search',
    },
    {
      id: 2,
      title: 'My Account',
      description: 'View issued books and due dates',
      icon: 'person',
      color: '#10B981',
      action: 'account',
    },
    {
      id: 3,
      title: 'Renew Books',
      description: 'Extend return date',
      icon: 'refresh',
      color: '#F59E0B',
      action: 'renew',
    },
    {
      id: 4,
      title: 'Reserve Books',
      description: 'Reserve books for future issue',
      icon: 'bookmark',
      color: '#8B5CF6',
      action: 'reserve',
    },
    {
      id: 5,
      title: 'E-Resources',
      description: 'Access digital books and journals',
      icon: 'tablet-portrait',
      color: '#06B6D4',
      action: 'eresources',
    },
    {
      id: 6,
      title: 'Library Rules',
      description: 'View library guidelines',
      icon: 'document-text',
      color: '#EF4444',
      action: 'rules',
    },
  ];

  const issuedBooks = [
    {
      id: 1,
      title: 'Software Engineering: A Practitioner\'s Approach',
      author: 'Roger S. Pressman',
      isbn: '978-0-07-337597-7',
      issueDate: '2025-06-15',
      dueDate: '2025-07-15',
      status: 'active',
      renewCount: 1,
    },
    {
      id: 2,
      title: 'Database System Concepts',
      author: 'Abraham Silberschatz',
      isbn: '978-0-07-352332-3',
      issueDate: '2025-06-20',
      dueDate: '2025-07-20',
      status: 'active',
      renewCount: 0,
    },
    {
      id: 3,
      title: 'Computer Networks: A Top Down Approach',
      author: 'James F. Kurose',
      isbn: '978-0-13-359414-0',
      issueDate: '2025-06-10',
      dueDate: '2025-07-10',
      status: 'overdue',
      renewCount: 2,
    },
  ];

  const newArrivals = [
    {
      id: 1,
      title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
      author: 'Robert C. Martin',
      category: 'Computer Science',
      availability: 'Available',
    },
    {
      id: 2,
      title: 'Artificial Intelligence: A Modern Approach',
      author: 'Stuart Russell',
      category: 'Computer Science',
      availability: 'Available',
    },
    {
      id: 3,
      title: 'Introduction to Algorithms',
      author: 'Thomas H. Cormen',
      category: 'Computer Science',
      availability: 'Reserved',
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return '#10B981';
      case 'overdue': return '#EF4444';
      case 'renewed': return '#F59E0B';
      default: return '#64748b';
    }
  };

  const getDaysUntilDue = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const handleServicePress = (action) => {
    switch (action) {
      case 'search':
        Alert.alert('Search Books', 'Book search feature will be implemented.');
        break;
      case 'account':
        Alert.alert('My Account', 'Account details feature will be implemented.');
        break;
      case 'renew':
        Alert.alert('Renew Books', 'Book renewal feature will be implemented.');
        break;
      case 'reserve':
        Alert.alert('Reserve Books', 'Book reservation feature will be implemented.');
        break;
      case 'eresources':
        Alert.alert('E-Resources', 'Digital resources feature will be implemented.');
        break;
      case 'rules':
        Alert.alert('Library Rules', 'Library rules feature will be implemented.');
        break;
      default:
        break;
    }
  };

  const handleRenewBook = (bookId) => {
    Alert.alert(
      'Renew Book',
      'Do you want to renew this book for another 15 days?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Renew', onPress: () => Alert.alert('Success', 'Book renewed successfully!') },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* Search Section */}
      <View style={styles.searchSection}>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#64748b" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search books, authors, ISBN..."
            value={searchQuery}
            onChangeText={setSearchQuery}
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

      {/* Library Services */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Library Services</Text>
        <View style={styles.servicesGrid}>
          {libraryServices.map((service) => (
            <TouchableOpacity
              key={service.id}
              style={styles.serviceCard}
              onPress={() => handleServicePress(service.action)}
            >
              <View style={[styles.serviceIcon, { backgroundColor: service.color }]}>
                <Ionicons name={service.icon} size={24} color="white" />
              </View>
              <Text style={styles.serviceTitle}>{service.title}</Text>
              <Text style={styles.serviceDescription}>{service.description}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* My Issued Books */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>My Issued Books</Text>
        <View style={styles.booksContainer}>
          {issuedBooks.map((book) => {
            const daysUntilDue = getDaysUntilDue(book.dueDate);
            return (
              <View key={book.id} style={styles.bookCard}>
                <View style={styles.bookHeader}>
                  <View style={styles.bookInfo}>
                    <Text style={styles.bookTitle}>{book.title}</Text>
                    <Text style={styles.bookAuthor}>by {book.author}</Text>
                    <Text style={styles.bookIsbn}>ISBN: {book.isbn}</Text>
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: getStatusColor(book.status) }]}>
                    <Text style={styles.statusText}>{book.status.toUpperCase()}</Text>
                  </View>
                </View>

                <View style={styles.bookDetails}>
                  <View style={styles.dateInfo}>
                    <View style={styles.dateItem}>
                      <Text style={styles.dateLabel}>Issued:</Text>
                      <Text style={styles.dateValue}>{book.issueDate}</Text>
                    </View>
                    <View style={styles.dateItem}>
                      <Text style={styles.dateLabel}>Due:</Text>
                      <Text style={[
                        styles.dateValue,
                        book.status === 'overdue' && styles.overdueText
                      ]}>
                        {book.dueDate}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.bookFooter}>
                    <Text style={styles.renewInfo}>
                      Renewed: {book.renewCount}/3 times
                    </Text>
                    <TouchableOpacity
                      style={[
                        styles.renewButton,
                        book.renewCount >= 3 && styles.renewButtonDisabled
                      ]}
                      onPress={() => handleRenewBook(book.id)}
                      disabled={book.renewCount >= 3}
                    >
                      <Ionicons name="refresh" size={16} color={book.renewCount >= 3 ? '#9ca3af' : '#3B82F6'} />
                      <Text style={[
                        styles.renewButtonText,
                        book.renewCount >= 3 && styles.renewButtonTextDisabled
                      ]}>
                        Renew
                      </Text>
                    </TouchableOpacity>
                  </View>

                  {daysUntilDue <= 3 && daysUntilDue > 0 && (
                    <View style={styles.warningBanner}>
                      <Ionicons name="warning" size={16} color="#F59E0B" />
                      <Text style={styles.warningText}>
                        Due in {daysUntilDue} day{daysUntilDue !== 1 ? 's' : ''}
                      </Text>
                    </View>
                  )}

                  {book.status === 'overdue' && (
                    <View style={styles.overdueBanner}>
                      <Ionicons name="alert-circle" size={16} color="#EF4444" />
                      <Text style={styles.overdueText}>
                        Overdue by {Math.abs(daysUntilDue)} day{Math.abs(daysUntilDue) !== 1 ? 's' : ''}
                      </Text>
                    </View>
                  )}
                </View>
              </View>
            );
          })}
        </View>
      </View>

      {/* New Arrivals */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>New Arrivals</Text>
        <View style={styles.newArrivalsContainer}>
          {newArrivals.map((book) => (
            <TouchableOpacity key={book.id} style={styles.newArrivalCard}>
              <View style={styles.newArrivalInfo}>
                <Text style={styles.newArrivalTitle}>{book.title}</Text>
                <Text style={styles.newArrivalAuthor}>by {book.author}</Text>
                <Text style={styles.newArrivalCategory}>{book.category}</Text>
              </View>
              <View style={styles.newArrivalRight}>
                <Text style={[
                  styles.availabilityText,
                  { color: book.availability === 'Available' ? '#10B981' : '#F59E0B' }
                ]}>
                  {book.availability}
                </Text>
                <Ionicons name="arrow-forward" size={16} color="#64748b" />
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Library Info */}
      <View style={styles.section}>
        <View style={styles.infoCard}>
          <View style={styles.infoHeader}>
            <Ionicons name="information-circle" size={20} color="#3B82F6" />
            <Text style={styles.infoTitle}>Library Information</Text>
          </View>
          <Text style={styles.infoText}>• Library Hours: 8:00 AM - 8:00 PM (Mon-Sat)</Text>
          <Text style={styles.infoText}>• Maximum 3 books can be issued at a time</Text>
          <Text style={styles.infoText}>• Book return period: 15 days</Text>
          <Text style={styles.infoText}>• Fine for overdue books: ₹2 per day</Text>
          <Text style={styles.infoText}>• Contact: library@rtmnu.ac.in</Text>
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
  searchSection: {
    backgroundColor: 'white',
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  searchContainer: {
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
  section: {
    margin: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 15,
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  serviceCard: {
    backgroundColor: 'white',
    width: '48%',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  serviceIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  serviceTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e293b',
    textAlign: 'center',
    marginBottom: 5,
  },
  serviceDescription: {
    fontSize: 12,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 16,
  },
  booksContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  bookCard: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  bookHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  bookInfo: {
    flex: 1,
    marginRight: 10,
  },
  bookTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 4,
  },
  bookAuthor: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 2,
  },
  bookIsbn: {
    fontSize: 12,
    color: '#9ca3af',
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
  bookDetails: {
    marginTop: 10,
  },
  dateInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  dateItem: {
    flex: 1,
  },
  dateLabel: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 2,
  },
  dateValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1e293b',
  },
  overdueText: {
    color: '#EF4444',
  },
  bookFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  renewInfo: {
    fontSize: 12,
    color: '#64748b',
  },
  renewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  renewButtonDisabled: {
    opacity: 0.5,
  },
  renewButtonText: {
    fontSize: 12,
    color: '#3B82F6',
    marginLeft: 4,
    fontWeight: '500',
  },
  renewButtonTextDisabled: {
    color: '#9ca3af',
  },
  warningBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fef3c7',
    padding: 8,
    borderRadius: 6,
  },
  warningText: {
    fontSize: 12,
    color: '#92400e',
    marginLeft: 5,
    fontWeight: '500',
  },
  overdueBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fee2e2',
    padding: 8,
    borderRadius: 6,
  },
  newArrivalsContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  newArrivalCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  newArrivalInfo: {
    flex: 1,
  },
  newArrivalTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 2,
  },
  newArrivalAuthor: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 2,
  },
  newArrivalCategory: {
    fontSize: 12,
    color: '#3B82F6',
    fontWeight: '500',
  },
  newArrivalRight: {
    alignItems: 'flex-end',
  },
  availabilityText: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 5,
  },
  infoCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginLeft: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 8,
    lineHeight: 20,
  },
});
