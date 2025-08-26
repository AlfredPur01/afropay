import React, { useState } from 'react';
import { StyleSheet, View, Text, Image, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

const RadioButton = ({ selected }: { selected: boolean }) => (
  <View style={[styles.radio, selected && styles.radioSelected]}>
    {selected && <View style={styles.radioInner} />}
  </View>
);

export default function RegionSelectorScreen() {
  const router = useRouter();
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      <View style={styles.header}>
        <Text style={styles.title}>Where are you using PayGenius from?</Text>
        <Text style={styles.subtitle}>we will customize your experience based on your region</Text>
      </View>

      <View style={styles.optionsContainer}>
        <TouchableOpacity
          style={[styles.option, selectedRegion === 'USA' && styles.optionSelected]}
          onPress={() => setSelectedRegion('USA')}
        >
          <View style={styles.optionContent}>
            <Image source={require('@/assets/images/usa_flag.png')} style={styles.flag} />
            <Text style={styles.optionText}>USA</Text>
          </View>
          <RadioButton selected={selectedRegion === 'USA'} />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.option, selectedRegion === 'NGN' && styles.optionSelected]}
          onPress={() => setSelectedRegion('NGN')}
        >
          <View style={styles.optionContent}>
            <Image source={require('@/assets/images/ngn_flag.png')} style={styles.flag} />
            <Text style={styles.optionText}>NGN</Text>
          </View>
          <RadioButton selected={selectedRegion === 'NGN'} />
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.continueButton, !selectedRegion && styles.continueButtonDisabled]}
          disabled={!selectedRegion}
          onPress={() => router.push('/registration/anotherRegionSelector')}
        >
          <Text style={styles.continueButtonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F8F9',
    paddingHorizontal: 24,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E232C',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#8391A1',
  },
  optionsContainer: {
    gap: 16,
  },
  option: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E8ECF4',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  optionSelected: {
    borderColor: '#0D0D26',
    backgroundColor: '#F0F8FF',
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  flag: {
    width: 40,
    height: 28,
    borderRadius: 4,
  },
  optionText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1E232C',
  },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E8ECF4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioSelected: {
    borderColor: '#0D0D26',
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#0D0D26',
  },
  footer: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: 40,
  },
  continueButton: {
    backgroundColor: '#0D0D26',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  continueButtonDisabled: {
    backgroundColor: '#A9A9A9',
  },
  continueButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
