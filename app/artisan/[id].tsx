import { useLocalSearchParams, useRouter } from "expo-router";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { theme as t } from "../../constants/theme";

const ARTISANS: Record<string, any> = {
  "1": {
    initials: "KM",
    name: "Karim Meziane",
    job: "Plombier Certifié",
    location: "Bab Ezzouar, Alger",
    distance: "1.2 km",
    rating: "4.9",
    jobs: 147,
    years: 3,
    skills: [
      "Fuites",
      "Chauffe-eau",
      "Robinetterie",
      "Canalisations",
      "Urgences",
    ],
    reviews: [
      {
        name: "Mohamed A.",
        stars: 5,
        text: "Travail rapide et très propre. Ponctuel et professionnel.",
        date: "Il y a 3 jours",
      },
      {
        name: "Amira B.",
        stars: 5,
        text: "Excellent artisan, je recommande vivement !",
        date: "Il y a 1 semaine",
      },
      {
        name: "Youcef K.",
        stars: 4,
        text: "Bon travail, prix raisonnable.",
        date: "Il y a 2 semaines",
      },
    ],
  },
  "2": {
    initials: "SB",
    name: "Salim Boudiaf",
    job: "Électricien Certifié",
    location: "Kouba, Alger",
    distance: "2.5 km",
    rating: "4.7",
    jobs: 89,
    years: 5,
    skills: [
      "Tableau électrique",
      "Prises",
      "Éclairage",
      "Dépannage",
      "Climatisation",
    ],
    reviews: [
      {
        name: "Fatima Z.",
        stars: 5,
        text: "Très compétent, travail soigné.",
        date: "Il y a 5 jours",
      },
      {
        name: "Amine D.",
        stars: 4,
        text: "Rapide et efficace, je recommande.",
        date: "Il y a 2 semaines",
      },
    ],
  },
};

export default function ArtisanProfile() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const artisan = ARTISANS[id as string];

  if (!artisan)
    return (
      <View
        style={[
          s.container,
          { justifyContent: "center", alignItems: "center" },
        ]}
      >
        <Text style={{ color: "#FFF" }}>Artisan introuvable</Text>
      </View>
    );

  return (
    <ScrollView style={s.container} showsVerticalScrollIndicator={false}>
      {/* Back Bar */}
      <View style={s.backBar}>
        <TouchableOpacity style={s.backBtn} onPress={() => router.back()}>
          <Text style={s.backArrow}>‹</Text>
        </TouchableOpacity>
        <Text style={s.backLabel}>Profil Artisan</Text>
      </View>

      {/* Hero Card */}
      <View style={s.hero}>
        <View style={s.verifiedBadge}>
          <Text style={s.verifiedText}>✓ VÉRIFIÉ</Text>
        </View>
        <View style={s.avRow}>
          <View style={s.av}>
            <Text style={s.avText}>{artisan.initials}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={s.avName}>{artisan.name}</Text>
            <Text style={s.avJob}>{artisan.job}</Text>
            <Text style={s.avLoc}>
              📍 {artisan.location} • {artisan.distance}
            </Text>
          </View>
        </View>
        <View style={s.statsRow}>
          <View style={s.stat}>
            <Text style={[s.statNum, { color: t.text.accent }]}>
              {artisan.rating}
            </Text>
            <Text style={s.statLbl}>Note</Text>
          </View>
          <View style={s.statDivider} />
          <View style={s.stat}>
            <Text style={s.statNum}>{artisan.jobs}</Text>
            <Text style={s.statLbl}>Travaux</Text>
          </View>
          <View style={s.statDivider} />
          <View style={s.stat}>
            <Text style={s.statNum}>{artisan.years} ans</Text>
            <Text style={s.statLbl}>Expérience</Text>
          </View>
        </View>
      </View>

      {/* Skills */}
      <View style={s.section}>
        <Text style={s.secTitle}>SPÉCIALITÉS</Text>
        <View style={s.skillsWrap}>
          {artisan.skills.map((skill: string, i: number) => (
            <View key={i} style={[s.skill, i < 2 && s.skillGold]}>
              <Text style={[s.skillText, i < 2 && s.skillTextGold]}>
                {skill}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Reviews */}
      <View style={s.section}>
        <Text style={s.secTitle}>AVIS CLIENTS</Text>
        {artisan.reviews.map((r: any, i: number) => (
          <View key={i} style={s.reviewCard}>
            <View style={s.reviewTop}>
              <Text style={s.reviewName}>{r.name}</Text>
              <Text style={s.reviewStars}>{"★".repeat(r.stars)}</Text>
            </View>
            <Text style={s.reviewText}>{r.text}</Text>
            <Text style={s.reviewDate}>{r.date}</Text>
          </View>
        ))}
      </View>

      {/* CTA */}
      <View style={s.ctaWrap}>
        <TouchableOpacity style={s.ctaMain}>
          <Text style={s.ctaMainText}>
            Contacter {artisan.name.split(" ")[0]} →
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={s.ctaSec}>
          <Text style={{ fontSize: 18 }}>🤍</Text>
        </TouchableOpacity>
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: t.bg.primary },
  backBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 20,
    paddingTop: 60,
  },
  backBtn: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: t.bg.card,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#1A3A6A",
  },
  backArrow: { color: t.text.accent, fontSize: 22, lineHeight: 26 },
  backLabel: { color: t.text.primary, fontSize: 16, fontWeight: "700" },
  hero: {
    margin: 16,
    backgroundColor: t.bg.card,
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: "#1A3A6A",
  },
  verifiedBadge: {
    alignSelf: "flex-end",
    backgroundColor: "#0A2E5C",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: 12,
  },
  verifiedText: {
    color: "#5BAEF5",
    fontSize: 8,
    fontWeight: "700",
    letterSpacing: 1,
  },
  avRow: {
    flexDirection: "row",
    gap: 14,
    marginBottom: 16,
    alignItems: "center",
  },
  av: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: "#1A3A6A",
    justifyContent: "center",
    alignItems: "center",
  },
  avText: { color: t.text.accent, fontSize: 18, fontWeight: "800" },
  avName: {
    color: t.text.primary,
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 2,
  },
  avJob: { color: t.text.accent, fontSize: 11, marginBottom: 4 },
  avLoc: { color: t.text.muted, fontSize: 10 },
  statsRow: {
    flexDirection: "row",
    backgroundColor: t.bg.primary,
    borderRadius: 12,
    padding: 12,
  },
  stat: { flex: 1, alignItems: "center" },
  statNum: { color: t.text.primary, fontSize: 18, fontWeight: "800" },
  statLbl: { color: t.text.muted, fontSize: 9, marginTop: 2 },
  statDivider: { width: 1, backgroundColor: "#1A3A6A" },
  section: { paddingHorizontal: 16, marginBottom: 16 },
  secTitle: {
    color: t.text.muted,
    fontSize: 9,
    letterSpacing: 2,
    marginBottom: 10,
    fontWeight: "700",
  },
  skillsWrap: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  skill: {
    backgroundColor: t.bg.card,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: "#1A3A6A",
  },
  skillGold: { backgroundColor: "#1A0E02", borderColor: t.text.accent },
  skillText: { color: "#8AADCC", fontSize: 11 },
  skillTextGold: { color: t.text.accent },
  reviewCard: {
    backgroundColor: t.bg.card,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#0F2030",
  },
  reviewTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  reviewName: { color: t.text.primary, fontSize: 12, fontWeight: "700" },
  reviewStars: { color: t.text.accent, fontSize: 11 },
  reviewText: { color: t.text.secondary, fontSize: 11, lineHeight: 18 },
  reviewDate: { color: t.text.muted, fontSize: 9, marginTop: 6 },
  ctaWrap: {
    flexDirection: "row",
    gap: 10,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  ctaMain: {
    flex: 1,
    backgroundColor: t.text.accent,
    borderRadius: 14,
    padding: 16,
    alignItems: "center",
  },
  ctaMainText: { color: t.bg.primary, fontSize: 14, fontWeight: "800" },
  ctaSec: {
    width: 50,
    height: 50,
    backgroundColor: t.bg.card,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#1A3A6A",
  },
});
