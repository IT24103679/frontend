import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { DOCTORS, TIME_SLOTS } from '../utils/constants';

export default function BookingScreen({ navigation }) {
  const [selectedDoctor, setSelectedDoctor] = useState(DOCTORS[0]);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');

  const handleBook = () => {
    alert(`Appointment booked with ${selectedDoctor.name} on ${selectedDate} at ${selectedSlot}`);
    navigation.goBack();
  };

  const getNext7Days = () => {
    const days = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      days.push({
        date: date.toISOString().split('T')[0],
        display: date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
      });
    }
    return days;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Book Appointment</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.section}>
          <Text style={styles.label}>Select Doctor</Text>
          {DOCTORS.map((doctor) => (
            <TouchableOpacity
              key={doctor.id}
              style={[styles.doctorCard, selectedDoctor.id === doctor.id && styles.doctorCardActive]}
              onPress={() => setSelectedDoctor(doctor)}
            >
              <View style={styles.doctorInfo}>
                <Text style={styles.doctorName}>{doctor.name}</Text>
                <Text style={styles.doctorSpecialization}>{doctor.specialization}</Text>
              </View>
              {selectedDoctor.id === doctor.id && <Text style={styles.checkmark}>✓</Text>}
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Select Date</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.datesContainer}>
              {getNext7Days().map((day) => (
                <TouchableOpacity
                  key={day.date}
                  style={[styles.dateCard, selectedDate === day.date && styles.dateCardActive]}
                  onPress={() => setSelectedDate(day.date)}
                >
                  <Text style={[styles.dateText, selectedDate === day.date && styles.dateTextActive]}>
                    {day.display}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Select Time Slot</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.slotsContainer}>
              {TIME_SLOTS.map((slot) => (
                <TouchableOpacity
                  key={slot}
                  style={[styles.slotCard, selectedSlot === slot && styles.slotCardActive]}
                  onPress={() => setSelectedSlot(slot)}
                >
                  <Text style={[styles.slotText, selectedSlot === slot && styles.slotTextActive]}>
                    {slot}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Reason for Visit</Text>
          <View style={styles.textArea}>
            <Text style={styles.placeholder}>Describe your dental concern...</Text>
          </View>
        </View>

        <TouchableOpacity 
          style={[styles.bookButton, (!selectedDate || !selectedSlot) && styles.bookButtonDisabled]}
          onPress={handleBook}
          disabled={!selectedDate || !selectedSlot}
        >
          <Text style={styles.bookButtonText}>Book Appointment</Text>
        </TouchableOpacity>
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
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  backText: {
    fontSize: 16,
    color: '#6366f1',
    fontWeight: '600',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  content: {
    padding: 20,
  },
  section: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 12,
  },
  doctorCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#e2e8f0',
  },
  doctorCardActive: {
    borderColor: '#6366f1',
    backgroundColor: '#6366f1' + '10',
  },
  doctorInfo: {
    flex: 1,
  },
  doctorName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
  },
  doctorSpecialization: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 4,
  },
  checkmark: {
    fontSize: 24,
    color: '#6366f1',
    fontWeight: 'bold',
  },
  datesContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  dateCard: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#e2e8f0',
    minWidth: 100,
  },
  dateCardActive: {
    backgroundColor: '#6366f1',
    borderColor: '#6366f1',
  },
  dateText: {
    fontSize: 12,
    color: '#1e293b',
    textAlign: 'center',
  },
  dateTextActive: {
    color: '#ffffff',
  },
  slotsContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  slotCard: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#e2e8f0',
  },
  slotCardActive: {
    backgroundColor: '#6366f1',
    borderColor: '#6366f1',
  },
  slotText: {
    fontSize: 12,
    color: '#1e293b',
    fontWeight: '600',
  },
  slotTextActive: {
    color: '#ffffff',
  },
  textArea: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    height: 100,
    justifyContent: 'center',
  },
  placeholder: {
    color: '#94a3b8',
  },
  bookButton: {
    backgroundColor: '#6366f1',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  bookButtonDisabled: {
    backgroundColor: '#94a3b8',
  },
  bookButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});
