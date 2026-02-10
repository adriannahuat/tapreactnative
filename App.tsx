import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

type Pantalla = 'inicio' | 'juego' | 'resultado';

export default function App() {
  const [pantalla, setPantalla] = useState<Pantalla>('inicio');
  const [nombre, setNombre] = useState('');
  const [tiempo, setTiempo] = useState(10);
  const [clicks, setClicks] = useState(0);
  const [jugando, setJugando] = useState(false);

  // ⏱️ Temporizador del juego
  useEffect(() => {
    if (pantalla === 'juego' && jugando) {
      if (tiempo === 0) {
        setJugando(false);
        setPantalla('resultado');
        return;
      }

      const timer = setTimeout(() => {
        setTiempo(t => t - 1);
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [tiempo, jugando, pantalla]);

  // ▶️ Iniciar juego
  const iniciarJuego = () => {
    if (nombre.trim() === '') return;

    setClicks(0);
    setTiempo(10);
    setPantalla('juego');
    setJugando(true);
  };

  // 🔁 Reiniciar todo
  const reiniciar = () => {
    setNombre('');
    setClicks(0);
    setTiempo(10);
    setPantalla('inicio');
  };

  // 🟢 PANTALLA 1 — Nombre
  if (pantalla === 'inicio') {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Juego de Reflejos ⚡</Text>

        <TextInput
          placeholder="Escribe tu nombre"
          value={nombre}
          onChangeText={setNombre}
          style={styles.input}
        />

        <TouchableOpacity style={styles.button} onPress={iniciarJuego}>
          <Text style={styles.buttonText}>Empezar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // 🟢 PANTALLA 2 — Juego
  if (pantalla === 'juego') {
    return (
      <View style={styles.container}>
        <Text style={styles.subtitle}>Jugador: {nombre}</Text>
        <Text style={styles.timer}>Tiempo: {tiempo}s</Text>
        <Text style={styles.score}>Clicks: {clicks}</Text>

        <TouchableOpacity
          style={styles.circle}
          disabled={!jugando}
          onPress={() => setClicks(c => c + 1)}
        >
          <Text style={styles.circleText}>CLICK</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // 🟢 PANTALLA 3 — Resultado
  return (
    <View style={styles.container}>
      <Text style={styles.title}>¡Tiempo terminado! ⏱️</Text>
      <Text style={styles.resultText}>{nombre}, tu récord fue:</Text>
      <Text style={styles.resultScore}>{clicks} clicks</Text>

      <TouchableOpacity style={styles.button} onPress={reiniciar}>
        <Text style={styles.buttonText}>Intentar de nuevo</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    color: '#e5e7eb',
    marginBottom: 20,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 18,
    color: '#cbd5f5',
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#fff',
    width: '100%',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#22c55e',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 12,
    marginTop: 20,
  },
  buttonText: {
    color: '#022c22',
    fontSize: 16,
    fontWeight: 'bold',
  },
  timer: {
    fontSize: 18,
    color: '#facc15',
    marginBottom: 5,
  },
  score: {
    fontSize: 18,
    color: '#38bdf8',
    marginBottom: 20,
  },
  circle: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#38bdf8',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
  },
  circleText: {
    color: '#020617',
    fontSize: 20,
    fontWeight: 'bold',
  },
  resultText: {
    fontSize: 18,
    color: '#e5e7eb',
    marginBottom: 10,
  },
  resultScore: {
    fontSize: 36,
    color: '#22c55e',
    fontWeight: 'bold',
    marginBottom: 30,
  },
});
