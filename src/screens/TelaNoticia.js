import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

export default function TelaNoticia({ route }) {
  const { url } = route.params;

  return (
    <View style={{ flex: 1 }}>
      <WebView
        source={{ uri: url }}
        startInLoadingState
        renderLoading={() => (
          <ActivityIndicator style={styles.loading} size="large" color="#000" />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  loading: {
    marginTop: 20
  }
});
