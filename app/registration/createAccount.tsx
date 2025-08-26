import React from 'react';
import { StyleSheet, View, Text, Image, TouchableOpacity, SafeAreaView, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function CreateAccountScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
        <Image source={require('@/assets/images/back_arrow.png')} style={styles.backArrow} />
      </TouchableOpacity>

      <View style={styles.header}>
        <Text style={styles.title}>Create an account</Text>
        <Text style={styles.subtitle}>Choose sign up method</Text>
      </View>

      <View style={styles.phoneInputContainer}>
        <View style={styles.countryPicker}>
          <Image source={require('@/assets/images/ngn_flag.png')} style={styles.flag} />
          <Text style={styles.countryCodeText}>NGR</Text>
        </View>
        <TextInput
          style={styles.input}
          placeholder="+234"
          keyboardType="phone-pad"
          placeholderTextColor="#8391A1"
        />
      </View>

      {/* This button should trigger the verification flow */}
      <TouchableOpacity style={styles.continueButton} onPress={() => router.push('/registration/verification')}>
          <Text style={styles.continueButtonText}>Continue with Phone</Text>
      </TouchableOpacity>

      <View style={styles.separatorContainer}>
        <View style={styles.line} />
        <Text style={styles.separatorText}>OR</Text>
        <View style={styles.line} />
      </View>

      <TouchableOpacity style={styles.socialButton}>
        <Image source={require('@/assets/images/google_logo.png')} style={styles.socialIcon} />
        <Text style={styles.socialButtonText}>Sign in with Google</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.socialButton}>
        <Image source={require('@/assets/images/apple_logo.png')} style={styles.socialIcon} />
        <Text style={styles.socialButtonText}>Sign in with Apple</Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Already have an account? </Text>
        <TouchableOpacity onPress={() => { /* Navigate to login screen */ }}>
          <Text style={[styles.footerText, styles.linkText]}>Click here to login</Text>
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
  backButton: {
    marginTop: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backArrow: {
    width: 24,
    height: 24,
  },
  header: {
    marginTop: 20,
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E232C',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#8391A1',
  },
  phoneInputContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E8ECF4',
    height: 56,
    alignItems: 'center',
    marginBottom: 20,
  },
  countryPicker: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    borderRightWidth: 1,
    borderRightColor: '#E8ECF4',
    height: '100%',
  },
  flag: {
    width: 28,
    height: 20,
    marginRight: 8,
  },
  countryCodeText: {
    fontSize: 16,
    color: '#1E232C',
  },
  input: {
    flex: 1,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#1E232C',
  },
  continueButton: {
    backgroundColor: '#0D0D26',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  continueButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  separatorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 30,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#E8ECF4',
  },
  separatorText: {
    marginHorizontal: 10,
    color: '#8391A1',
    fontSize: 14,
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    paddingVertical: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E8ECF4',
    marginBottom: 16,
  },
  socialIcon: {
    width: 24,
    height: 24,
    marginRight: 12,
  },
  socialButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1E232C',
  },
  footer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingBottom: 40,
  },
  footerText: {
    fontSize: 14,
    color: '#8391A1',
  },
  linkText: {
    color: '#0D0D26',
    fontWeight: 'bold',
  },
});
