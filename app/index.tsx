import { Redirect } from 'expo-router';

/**
 * This component serves as the entry point of the app.
 * It immediately redirects the user to the first onboarding screen.
 * This is the standard way to handle initial routing with Expo Router.
 */
export default function AppIndex() {
  return <Redirect href="/onboarding/splash1" />;
}