import React from 'react';
import { StyleSheet, View, Text, Image, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function Splash1Screen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      <View style={styles.content}>
        <Image
          source={require('@assets/images/onboarding/splash1.png')}
          style={styles.image}
          resizeMode="contain"
        />
        <Text style={styles.title}>Instant Bill Payments</Text>
        <Text style={styles.subtitle}>
          Tap, scan, or transfer. AI helps split bills straight from your receipts.
        </Text>
      </View>
      <TouchableOpacity style={styles.nextButton} onPress={() => router.push('/onboarding/splash2')}>
        <Text style={styles.nextButtonText}>Next</Text>
        {/* You can add an arrow icon here if you have one */}
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: 300,
    marginBottom: 50,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E232C',
    textAlign: 'left',
    width: '100%',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 16,
    color: '#8391A1',
    textAlign: 'left',
    width: '100%',
    lineHeight: 24,
  },
  nextButton: {
    backgroundColor: '#0D0D26',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
