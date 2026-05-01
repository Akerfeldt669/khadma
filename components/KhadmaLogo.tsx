import { StyleSheet, Text, View } from "react-native";

export default function KhadmaLogo({
  size = "md",
}: {
  size?: "sm" | "md" | "lg";
}) {
  const fontSize = size === "lg" ? 52 : size === "md" ? 38 : 26;
  const dotSize = size === "lg" ? 6 : size === "md" ? 4 : 3;
  const marginTop = size === "lg" ? -8 : size === "md" ? -6 : -4;

  return (
    <View style={s.wrap}>
      <Text style={[s.text, { fontSize }]}>
        <Text style={s.white}>kh</Text>
        <Text style={s.gold}>a</Text>
        <Text style={s.white}>dma</Text>
      </Text>
      <View style={[s.line, { marginTop }]}>
        <View style={s.lineLeft} />
        <View
          style={[
            s.dot,
            { width: dotSize, height: dotSize, borderRadius: dotSize },
          ]}
        />
        <View style={s.lineRight} />
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  wrap: { alignItems: "center", justifyContent: "center", marginTop: -6 },
  text: { fontFamily: "CormorantGaramond_700Bold_Italic", letterSpacing: -1 },
  white: { color: "#FFFFFF" },
  gold: { color: "#C47E2B" },
  line: { flexDirection: "row", alignItems: "center", gap: 6, width: "100%" },
  lineLeft: {
    flex: 1,
    height: 1.5,
    backgroundColor: "#1A3A6A",
    borderRadius: 1,
  },
  dot: { backgroundColor: "#C47E2B" },
  lineRight: {
    flex: 1,
    height: 1.5,
    backgroundColor: "#1A3A6A",
    borderRadius: 1,
  },
});
