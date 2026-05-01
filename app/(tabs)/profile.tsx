import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import {
    ArrowRightIcon,
    BellIcon,
    HelpIcon,
    LogoutIcon,
    SettingsIcon,
} from "../../components/icons";
import { theme as t } from "../../constants/theme";

export default function ProfileScreen() {
  const router = useRouter();

  const menuItems = [
    {
      Icon: SettingsIcon,
      label: "Paramètres",
      action: () => router.push("/settings"),
      danger: false,
    },
    { Icon: BellIcon, label: "Notifications", action: () => {}, danger: false },
    { Icon: HelpIcon, label: "Aide", action: () => {}, danger: false },
    { Icon: LogoutIcon, label: "Déconnexion", action: () => {}, danger: true },
  ];

  return (
    <View style={s.container}>
      {/* Avatar */}
      <View style={s.avatar}>
        <Text style={s.avatarText}>A</Text>
      </View>
      <Text style={s.name}>Ahmed Benali</Text>
      <Text style={s.sub}>Alger, Algérie 🇩🇿</Text>

      {/* Stats */}
      <View style={s.statsRow}>
        <View style={s.statCard}>
          <Text style={s.statNum}>12</Text>
          <Text style={s.statLabel}>Demandes</Text>
        </View>
        <View style={s.statCard}>
          <Text style={s.statNum}>8</Text>
          <Text style={s.statLabel}>Terminées</Text>
        </View>
        <View style={s.statCard}>
          <Text style={s.statNum}>4.8</Text>
          <Text style={s.statLabel}>Ma note</Text>
        </View>
      </View>

      {/* Menu Items */}
      {menuItems.map((item, i) => (
        <TouchableOpacity
          key={i}
          style={[s.menuItem, item.danger && s.menuItemDanger]}
          onPress={item.action}
        >
          <View style={[s.iconWrap, item.danger && s.iconWrapDanger]}>
            <item.Icon
              size={18}
              color={item.danger ? "#E74C3C" : t.text.accent}
            />
          </View>
          <Text style={[s.menuText, item.danger && s.menuTextDanger]}>
            {item.label}
          </Text>
          {!item.danger && <ArrowRightIcon size={16} color={t.text.muted} />}
        </TouchableOpacity>
      ))}
    </View>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: t.bg.primary,
    alignItems: "center",
    paddingTop: 80,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: "#1A3A6A",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  avatarText: { color: t.text.accent, fontSize: 28, fontWeight: "600" },
  name: { color: t.text.primary, fontSize: 20, fontWeight: "600" },
  sub: { color: t.text.muted, fontSize: 13, marginTop: 4, marginBottom: 24 },
  statsRow: { flexDirection: "row", gap: 12, marginBottom: 32 },
  statCard: {
    backgroundColor: t.bg.card,
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    minWidth: 80,
    borderWidth: 1,
    borderColor: "#1A3A6A",
  },
  statNum: { color: t.text.primary, fontSize: 20, fontWeight: "600" },
  statLabel: { color: t.text.muted, fontSize: 10, marginTop: 4 },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: t.bg.card,
    width: "90%",
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#1A3A6A",
    gap: 12,
  },
  menuItemDanger: { borderColor: "#3A0A0A", backgroundColor: "#1A0505" },
  iconWrap: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "#0D1F36",
    justifyContent: "center",
    alignItems: "center",
  },
  iconWrapDanger: { backgroundColor: "#2A0808" },
  menuText: { color: t.text.primary, fontSize: 14, flex: 1 },
  menuTextDanger: { color: "#E74C3C" },
});
