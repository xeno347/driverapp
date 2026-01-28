import React from 'react';
import { View, StyleSheet } from 'react-native';
import MapPlaceholder from './MapPlaceholder';

let MapView: any = null;
try {
  // attempt to require react-native-maps if installed
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  MapView = require('react-native-maps').default;
} catch (e) {
  MapView = null;
}

const MapViewWrapper: React.FC = () => {
  if (!MapView) return <MapPlaceholder />;

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{ latitude: 0.0, longitude: 0.0, latitudeDelta: 0.03, longitudeDelta: 0.03 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginHorizontal: 24, borderRadius: 12, overflow: 'hidden' },
  map: { height: 200, width: '100%' },
});

export default MapViewWrapper;
