import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  ActivityIndicator,
  Image,
  ScrollView,
  Alert
} from 'react-native';
import { Audio } from 'expo-av';
import axios from 'axios';

export default function App() {
  const [recording, setRecording] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [songData, setSongData] = useState(null);

  // Solicitar permisos al iniciar la app
  useEffect(() => {
    (async () => {
      await Audio.requestPermissionsAsync();
    })();
  }, []);

  // Iniciar grabación
  const startRecording = async () => {
    try {
      const { status } = await Audio.requestPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert('Permiso Denegado', 'Necesitas permitir el acceso al micrófono');
        return;
      }

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const { recording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );

      setRecording(recording);
      setIsRecording(true);
      setSongData(null);

      // Detener automáticamente después de 8 segundos
      setTimeout(() => {
        stopRecording(recording);
      }, 8000);

    } catch (err) {
      console.error('Error al iniciar grabación:', err);
      Alert.alert('Error', 'No se pudo iniciar la grabación');
    }
  };

  // Detener grabación y enviar a la API
  const stopRecording = async (rec = recording) => {
    try {
      if (!rec) return;

      setIsRecording(false);
      await rec.stopAndUnloadAsync();
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
      });

      const uri = rec.getURI();
      
      setIsProcessing(true);
      await recognizeSong(uri);
      setRecording(null);
      
    } catch (err) {
      console.error('Error al detener grabación:', err);
      setIsProcessing(false);
    }
  };

  // Enviar audio a la API backend
  const recognizeSong = async (audioUri) => {
    try {
      const formData = new FormData();
      formData.append('audio', {
        uri: audioUri,
        type: 'audio/m4a',
        name: 'recording.m4a',
      });

      // IMPORTANTE: Cambia esta URL por tu IP local
      // Ejemplo: http://192.168.1.100:3000/recognize
      const response = await axios.post(
        'http://192.168.1.X:3000/recognize',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
          timeout: 30000,
        }
      );

      if (response.data.success) {
        setSongData(response.data.data);
      } else {
        Alert.alert('No encontrado', response.data.message || 'No se pudo identificar la canción');
      }

    } catch (err) {
      console.error('Error al reconocer canción:', err);
      Alert.alert('Error', 'No se pudo conectar con el servidor');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎵 Music Recognition</Text>
      
      {/* Botón de grabación */}
      <TouchableOpacity
        style={[
          styles.recordButton,
          isRecording && styles.recordButtonActive
        ]}
        onPress={isRecording ? () => stopRecording() : startRecording}
        disabled={isProcessing}
      >
        <Text style={styles.recordButtonText}>
          {isRecording ? '⏹️ Detener' : '🎤 Reconocer Música'}
        </Text>
      </TouchableOpacity>

      {isRecording && (
        <Text style={styles.timer}>Grabando por 8 segundos...</Text>
      )}

      {/* Indicador de carga */}
      {isProcessing && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#1DB954" />
          <Text style={styles.loadingText}>Identificando canción...</Text>
        </View>
      )}

      {/* Resultados */}
      {songData && !isProcessing && (
        <ScrollView style={styles.resultsContainer} contentContainerStyle={styles.resultsContent}>
          {songData.images?.coverart && (
            <Image 
              source={{ uri: songData.images.coverart }} 
              style={styles.coverArt}
            />
          )}
          <Text style={styles.songTitle}>{songData.title || 'Desconocido'}</Text>
          <Text style={styles.artistName}>{songData.subtitle || 'Artista desconocido'}</Text>
          
          {songData.genres?.primary && (
            <Text style={styles.genre}>🎸 {songData.genres.primary}</Text>
          )}

          {songData.sections && songData.sections[0]?.metadata && (
            <View style={styles.metadataContainer}>
              {songData.sections[0].metadata.map((item, index) => (
                <Text key={index} style={styles.metadataText}>
                  {item.title}: {item.text}
                </Text>
              ))}
            </View>
          )}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1DB954',
    marginBottom: 40,
  },
  recordButton: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#1DB954',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  recordButtonActive: {
    backgroundColor: '#ff4444',
  },
  recordButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  timer: {
    color: '#fff',
    marginTop: 20,
    fontSize: 16,
  },
  loadingContainer: {
    marginTop: 30,
    alignItems: 'center',
  },
  loadingText: {
    color: '#fff',
    marginTop: 10,
    fontSize: 16,
  },
  resultsContainer: {
    marginTop: 30,
    width: '100%',
  },
  resultsContent: {
    alignItems: 'center',
  },
  coverArt: {
    width: 200,
    height: 200,
    borderRadius: 10,
    marginBottom: 20,
  },
  songTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 10,
  },
  artistName: {
    fontSize: 18,
    color: '#b3b3b3',
    textAlign: 'center',
    marginBottom: 10,
  },
  genre: {
    fontSize: 16,
    color: '#1DB954',
    textAlign: 'center',
    marginBottom: 15,
  },
  metadataContainer: {
    marginTop: 20,
    paddingHorizontal: 20,
    width: '100%',
  },
  metadataText: {
    fontSize: 14,
    color: '#b3b3b3',
    marginVertical: 5,
  },
});
