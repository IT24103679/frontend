import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { useAuth } from '../context/AuthContext';

export default function DoctorDashboard({ navigation }) {
  const { user, logout } = useAuth();

  const StatCard = ({ title, value, color }) => (
    <View style={[styles.statCard, { backgroundColor: color + '20' }]}>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statTitle}>{title}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Welcome back,</Text>
          <Text style={styles.userName}>{user?.name || 'Dr. Sarah'}</Text>
        </View>
        <TouchableOpacity onPress={logout} style={styles.logoutButton}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.banner}>
          <Text style={styles.bannerText}>You have 3 appointments today</Text>
        </View>

        <View style={styles.statsRow}>
          <StatCard title="Today" value="3" color="#6366f1" />
          <StatCard title="This Week" value="15" color="#10b981" />
          <StatCard title="Pending" value="2" color="#f59e0b" />
        </View>

        <Text style={styles.sectionTitle}>Today's Appointments</Text>
        <View style={styles.appointmentCard}>
          <View style={styles.appointmentHeader}>
            <Text style={styles.appointmentTitle}>John Doe</Text>
            <Text style={[styles.appointmentStatus, { color: '#f59e0b' }]}>Pending</Text>
          </View>
          <Text style={styles.appointmentDetail}>General Checkup</Text>
          <Text style={styles.appointmentDetail}>10:00 AM</Text>
          <TouchableOpacity style={styles.confirmButton}>
            <Text style={styles.confirmButtonText}>Confirm</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.appointmentCard}>
          <View style={styles.appointmentHeader}>
            <Text style={styles.appointmentTitle}>Jane Smith</Text>
            <Text style={[styles.appointmentStatus, { color: '#10b981' }]}>Confirmed</Text>
          </View>
          <Text style={styles.appointmentDetail}>Teeth Cleaning</Text>
          <Text style={styles.appointmentDetail}>11:00 AM</Text>
          <TouchableOpacity style={styles.completeButton}>
            <Text style={styles.completeButtonText}>Complete</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.appointmentCard}>
          <View style={styles.appointmentHeader}>
            <Text style={styles.appointmentTitle}>Mike Johnson</Text>
            <Text style={[styles.appointmentStatus, { color: '#10b981' }]}>Confirmed</Text>
          </View>
          <Text style={styles.appointmentDetail}>Root Canal</Text>
          <Text style={styles.appointmentDetail}>2:00 PM</Text>
          <TouchableOpacity style={styles.completeButton}>
            <Text style={styles.completeButtonText}>Complete</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#ffffff',
  },
  greeting: {
    fontSize: 14,
    color: '#64748b',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  logoutButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#ef4444',
    borderRadius: 8,
  },
  logoutText: {
    color: '#ffffff',
    fontWeight: '600',
  },
  content: {
    padding: 20,
  },
  banner: {
    backgroundColor: '#10b981',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  bannerText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    marginHorizontal: 4,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  statTitle: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 16,
  },
  appointmentCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  appointmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  appointmentTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  appointmentStatus: {
    fontSize: 12,
    fontWeight: '600',
  },
  appointmentDetail: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 4,
  },
  confirmButton: {
    backgroundColor: '#6366f1',
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  confirmButtonText: {
    color: '#ffffff',
    fontWeight: '600',
  },
  completeButton: {
    backgroundColor: '#10b981',
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  completeButtonText: {
    color: '#ffffff',
    fontWeight: '600',
  },
});
