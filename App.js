import { useState, useEffect } from "react";
import { StyleSheet, Text, View, TouchableOpacity, TextInput, FlatList } from "react-native";
import { StatusBar } from "expo-status-bar";

export default function App() {
  const frasesIniciales = [
    "El éxito es la suma de pequeños esfuerzos repetidos día tras día.",
    "Cree en ti y todo será posible.",
    "Cada día es una nueva oportunidad para crecer.",
    "La disciplina es el puente entre metas y logros.",
    "Nunca es tarde para empezar a ser quien quieres ser."
  ];

  const [frases, setFrases] = useState(frasesIniciales);
  const [fraseDelDia, setFraseDelDia] = useState("");
  const [nuevaFrase, setNuevaFrase] = useState("");

  // Seleccionar frase aleatoria al inicio
  useEffect(() => {
    mostrarFraseAleatoria();
  }, []);

  const mostrarFraseAleatoria = () => {
    const random = Math.floor(Math.random() * frases.length);
    setFraseDelDia(frases[random]);
  };

  const agregarFrase = () => {
    if (!nuevaFrase.trim()) return;
    setFrases([...frases, nuevaFrase]);
    setNuevaFrase("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>🌟 Frases Motivacionales</Text>

      <View style={styles.fraseBox}>
        <Text style={styles.fraseTexto}>{fraseDelDia}</Text>
      </View>

      <TouchableOpacity style={styles.btn} onPress={mostrarFraseAleatoria}>
        <Text style={styles.btnTexto}>Mostrar otra frase</Text>
      </TouchableOpacity>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Escribe tu frase motivacional..."
          placeholderTextColor="#aaa"
          value={nuevaFrase}
          onChangeText={setNuevaFrase}
        />
        <TouchableOpacity style={styles.btnAgregar} onPress={agregarFrase}>
          <Text style={styles.btnTexto}>Agregar</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.subtitulo}>📌 Frases guardadas</Text>
      <FlatList
        data={frases}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <Text style={styles.fraseItem}>• {item}</Text>
        )}
      />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1e1e2f",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 20,
  },
  fraseBox: {
    backgroundColor: "#2c2c44",
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    minHeight: 80,
    justifyContent: "center",
    alignItems: "center",
  },
  fraseTexto: {
    fontSize: 18,
    fontStyle: "italic",
    color: "#fff",
    textAlign: "center",
  },
  btn: {
    backgroundColor: "#ffce56",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginBottom: 20,
  },
  btnAgregar: {
    backgroundColor: "#36a2eb",
    padding: 10,
    borderRadius: 10,
    marginLeft: 10,
  },
  btnTexto: {
    color: "#fff",
    fontWeight: "bold",
  },
  form: {
    flexDirection: "row",
    marginBottom: 20,
    width: "100%",
  },
  input: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 8,
    color: "#000",
  },
  subtitulo: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 10,
    alignSelf: "flex-start",
  },
  fraseItem: {
    backgroundColor: "#2c2c44",
    color: "#fff",
    padding: 8,
    marginVertical: 4,
    borderRadius: 8,
    width: "100%",
  },
});
