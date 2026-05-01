import { StyleSheet, Text, View } from "react-native";

export default function RequestsScreen() {
  return (
    <View style={s.container}>
      <Text style={s.text}>Mes Demandes 📋</Text>
      <Text style={s.sub}>Vos demandes apparaîtront ici</Text>
    </View>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A1628",
    justifyContent: "center",
    alignItems: "center",
  },
  text: { color: "#FFF", fontSize: 22, fontWeight: "600" },
  sub: { color: "#5B7FA6", fontSize: 14, marginTop: 8 },
});
