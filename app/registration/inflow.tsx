import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function InflowScreen() {
  const router = useRouter();

  // A simple gesture detector to navigate. You can wrap the whole view.
  const handlePress = () => {
    router.push('/registration/regionSelector');
  };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={{flex: 1}} onPress={handlePress} activeOpacity={1}>
        <StatusBar style="auto" />
        <View style={styles.content}>
          <Text style={styles.logoText}>PayGenius</Text>
        </View>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#0D0D26', // A dark blue color similar to the design
  },
});
