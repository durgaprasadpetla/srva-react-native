/**
 * @format
 */
import 'react-native-gesture-handler'; // Recommended for React Navigation
import {AppRegistry} from 'react-native';
import App from './App';

// Fix: Hardcode the app name as app.json is not available in this environment.
const appName = 'SRVApartner';

AppRegistry.registerComponent(appName, () => App);