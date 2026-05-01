import { useRouter } from "expo-router";
import { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import Svg, {
    Circle,
    Line,
    Path,
    Rect,
    Text as SvgText,
} from "react-native-svg";
import {
    ArrowRightIcon,
    BellIcon,
    LocationIcon,
    LogoutIcon,
} from "../components/icons";
import KhadmaLogo from "../components/KhadmaLogo";
import { theme as t } from "../constants/theme";

function FleurDeLisIcon({ active = false }) {
  const c = active ? "#C47E2B" : "#2A4A6A";
  return (
    <Svg width={34} height={34} viewBox="0 0 36 36" fill="none">
      <Path
        d="M18 3 C18 3 14.5 7 14.5 10.5 C14.5 12.5 16 14 18 14 C20 14 21.5 12.5 21.5 10.5 C21.5 7 18 3 18 3Z"
        stroke={c}
        strokeWidth={1.3}
      />
      <Path
        d="M18 14 L18 26"
        stroke={c}
        strokeWidth={1.3}
        strokeLinecap="round"
      />
      <Path
        d="M10 9 C10 9 7 12.5 8.5 15.5 C9.5 17.5 12 17.5 13.5 16 C15 14.5 14.5 12 13 10.5"
        stroke={c}
        strokeWidth={1.2}
        strokeLinecap="round"
      />
      <Path
        d="M26 9 C26 9 29 12.5 27.5 15.5 C26.5 17.5 24 17.5 22.5 16 C21 14.5 21.5 12 23 10.5"
        stroke={c}
        strokeWidth={1.2}
        strokeLinecap="round"
      />
      <Path
        d="M13 23 C13 23 11 22 13 21 L18 22 L23 21 C25 22 23 23 23 23"
        stroke={c}
        strokeWidth={1.1}
        strokeLinecap="round"
      />
      <Path
        d="M11 27 L25 27"
        stroke={c}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
    </Svg>
  );
}

function DadIcon({ active = false }) {
  const c = active ? "#C47E2B" : "#2A4A6A";
  return (
    <Svg width={34} height={34} viewBox="0 0 36 36" fill="none">
      <SvgText
        x="18"
        y="22"
        fontFamily="serif"
        fontSize="20"
        fontWeight="700"
        fill={c}
        textAnchor="middle"
      >
        ض
      </SvgText>
      <Line
        x1="4"
        y1="27"
        x2="32"
        y2="27"
        stroke={c}
        strokeWidth={1.2}
        strokeLinecap="round"
      />
      <Line
        x1="8"
        y1="30"
        x2="28"
        y2="30"
        stroke={c}
        strokeWidth={0.8}
        strokeLinecap="round"
        opacity={0.5}
      />
    </Svg>
  );
}

function UnionJackIcon({ active = false }) {
  const c = active ? "#C47E2B" : "#2A4A6A";
  return (
    <Svg width={34} height={34} viewBox="0 0 40 40" fill="none">
      <Rect
        x="2"
        y="5"
        width="36"
        height="30"
        rx="3"
        stroke={c}
        strokeWidth={1.5}
      />
      <Line
        x1="2"
        y1="5"
        x2="38"
        y2="35"
        stroke={c}
        strokeWidth={1.3}
        strokeLinecap="round"
      />
      <Line
        x1="38"
        y1="5"
        x2="2"
        y2="35"
        stroke={c}
        strokeWidth={1.3}
        strokeLinecap="round"
      />
      <Line
        x1="20"
        y1="5"
        x2="20"
        y2="35"
        stroke={c}
        strokeWidth={3.5}
        strokeLinecap="round"
      />
      <Line
        x1="2"
        y1="20"
        x2="38"
        y2="20"
        stroke={c}
        strokeWidth={3.5}
        strokeLinecap="round"
      />
      <Rect
        x="2"
        y="5"
        width="36"
        height="30"
        rx="3"
        stroke={c}
        strokeWidth={1.5}
      />
    </Svg>
  );
}

function LockIcon({ size = 24, color = "#C47E2B", strokeWidth = 1.5 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect
        x="3"
        y="11"
        width="18"
        height="11"
        rx="2"
        stroke={color}
        strokeWidth={strokeWidth}
      />
      <Path
        d="M7 11V7a5 5 0 0110 0v4"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Circle cx="12" cy="16" r="1.5" fill={color} />
    </Svg>
  );
}

function StarIcon({ size = 24, color = "#C47E2B", strokeWidth = 1.5 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill={color}
        fillOpacity={0.15}
      />
    </Svg>
  );
}

function MessageIcon({ size = 24, color = "#C47E2B", strokeWidth = 1.5 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Line
        x1="8"
        y1="8"
        x2="16"
        y2="8"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Line
        x1="8"
        y1="11"
        x2="15"
        y2="11"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Line
        x1="8"
        y1="14"
        x2="13"
        y2="14"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

function DocIcon({ size = 24, color = "#C47E2B", strokeWidth = 1.5 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M14 2v6h6"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Line
        x1="9"
        y1="13"
        x2="15"
        y2="13"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Line
        x1="9"
        y1="17"
        x2="13"
        y2="17"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

function BackIcon({ size = 24, color = "#C47E2B", strokeWidth = 1.5 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M19 12H5M12 19l-7-7 7-7"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default function SettingsScreen() {
  const router = useRouter();
  const [selectedLang, setSelectedLang] = useState("fr");

  const languages = [
    { code: "fr", label: "Français", Icon: FleurDeLisIcon },
    { code: "ar", label: "العربية", Icon: DadIcon },
    { code: "en", label: "English", Icon: UnionJackIcon },
  ];

  const settingsAccount = [
    {
      Icon: LocationIcon,
      label: "Localisation",
      value: "Alger, Algérie",
      danger: false,
    },
    {
      Icon: BellIcon,
      label: "Notifications",
      value: "Activées",
      danger: false,
    },
    { Icon: LockIcon, label: "Confidentialité", value: "", danger: false },
  ];

  const settingsOther = [
    { Icon: StarIcon, label: "Noter l'app", value: "", danger: false },
    { Icon: MessageIcon, label: "Support", value: "", danger: false },
    {
      Icon: DocIcon,
      label: "Conditions d'utilisation",
      value: "",
      danger: false,
    },
    { Icon: LogoutIcon, label: "Déconnexion", value: "", danger: true },
  ];

  return (
    <ScrollView style={s.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={s.header}>
        <TouchableOpacity style={s.backBtn} onPress={() => router.back()}>
          <BackIcon size={18} color={t.text.accent} />
        </TouchableOpacity>
        <Text style={s.headerTitle}>Paramètres</Text>
        <View style={{ width: 36 }} />
      </View>

      {/* Profile Card */}
      <View style={s.profileCard}>
        <View style={s.profileAv}>
          <Text style={s.profileAvText}>A</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={s.profileName}>Ahmed Benali</Text>
          <Text style={s.profilePhone}>+213 555 123 456</Text>
        </View>
        <TouchableOpacity style={s.editBtn}>
          <Text style={s.editText}>Modifier</Text>
        </TouchableOpacity>
      </View>

      {/* Language */}
      <View style={s.section}>
        <Text style={s.sectionTitle}>LANGUE</Text>
        <View style={s.langContainer}>
          {languages.map((lang, index) => (
            <TouchableOpacity
              key={lang.code}
              style={[
                s.langSegment,
                selectedLang === lang.code && s.langSegmentActive,
                index === 0 && s.langSegmentFirst,
                index === languages.length - 1 && s.langSegmentLast,
              ]}
              onPress={() => setSelectedLang(lang.code)}
            >
              <lang.Icon active={selectedLang === lang.code} />
              <Text
                style={[
                  s.langLabel,
                  selectedLang === lang.code && s.langLabelActive,
                ]}
              >
                {lang.label}
              </Text>
              {selectedLang === lang.code && <View style={s.langActiveDot} />}
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Account Settings */}
      <View style={s.section}>
        <Text style={s.sectionTitle}>COMPTE</Text>
        {settingsAccount.map((item, i) => (
          <TouchableOpacity key={i} style={s.settingRow}>
            <View style={s.settingIcon}>
              <item.Icon size={18} color={t.text.accent} />
            </View>
            <Text style={s.settingLabel}>{item.label}</Text>
            <View style={{ flex: 1 }} />
            {item.value ? (
              <Text style={s.settingValue}>{item.value}</Text>
            ) : null}
            <ArrowRightIcon size={16} color={t.text.muted} />
          </TouchableOpacity>
        ))}
      </View>

      {/* Other Settings */}
      <View style={s.section}>
        <Text style={s.sectionTitle}>AUTRE</Text>
        {settingsOther.map((item, i) => (
          <TouchableOpacity key={i} style={s.settingRow}>
            <View style={[s.settingIcon, item.danger && s.settingIconDanger]}>
              <item.Icon
                size={18}
                color={item.danger ? "#E74C3C" : t.text.accent}
              />
            </View>
            <Text style={[s.settingLabel, item.danger && s.settingLabelDanger]}>
              {item.label}
            </Text>
            <View style={{ flex: 1 }} />
            {item.value ? (
              <Text style={s.settingValue}>{item.value}</Text>
            ) : null}
            {!item.danger && <ArrowRightIcon size={16} color={t.text.muted} />}
          </TouchableOpacity>
        ))}
      </View>

      {/* Footer */}
      <View style={s.footer}>
        <KhadmaLogo size="sm" />
        <Text style={s.footerVersion}>Version 1.0.0 • Alger 🇩🇿</Text>
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: t.bg.primary },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 16,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: t.bg.card,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#1A3A6A",
  },
  headerTitle: { color: t.text.primary, fontSize: 16, fontWeight: "700" },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: t.bg.card,
    borderRadius: 18,
    marginHorizontal: 16,
    padding: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: "#1A3A6A",
    marginBottom: 8,
  },
  profileAv: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: "#1A3A6A",
    justifyContent: "center",
    alignItems: "center",
  },
  profileAvText: { color: t.text.accent, fontSize: 20, fontWeight: "800" },
  profileName: { color: t.text.primary, fontSize: 15, fontWeight: "700" },
  profilePhone: { color: t.text.muted, fontSize: 12, marginTop: 2 },
  editBtn: {
    backgroundColor: "#1A3A6A",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  editText: { color: t.text.accent, fontSize: 11, fontWeight: "600" },
  section: { paddingHorizontal: 16, marginTop: 20 },
  sectionTitle: {
    color: t.text.muted,
    fontSize: 9,
    letterSpacing: 2,
    marginBottom: 10,
    fontWeight: "700",
  },
  langContainer: {
    flexDirection: "row",
    backgroundColor: t.bg.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#1A3A6A",
    overflow: "hidden",
  },
  langSegment: {
    flex: 1,
    paddingVertical: 16,
    alignItems: "center",
    gap: 8,
    borderRightWidth: 1,
    borderRightColor: "#1A3A6A",
  },
  langSegmentFirst: { borderTopLeftRadius: 16, borderBottomLeftRadius: 16 },
  langSegmentLast: {
    borderRightWidth: 0,
    borderTopRightRadius: 16,
    borderBottomRightRadius: 16,
  },
  langSegmentActive: { backgroundColor: "#140A02" },
  langLabel: { color: t.text.muted, fontSize: 10, fontWeight: "700" },
  langLabelActive: { color: t.text.accent },
  langActiveDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: "#C47E2B",
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: t.bg.card,
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
    gap: 12,
    borderWidth: 1,
    borderColor: "#0F2030",
  },
  settingIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "#0D1F36",
    justifyContent: "center",
    alignItems: "center",
  },
  settingIconDanger: { backgroundColor: "#1A0505" },
  settingLabel: { color: t.text.primary, fontSize: 13 },
  settingLabelDanger: { color: "#E74C3C" },
  settingValue: { color: t.text.muted, fontSize: 11, marginRight: 6 },
  footer: { alignItems: "center", marginTop: 32, gap: 8 },
  footerVersion: { color: t.text.muted, fontSize: 10 },
});
