import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import KhadmaLogo from "../../components/KhadmaLogo";
import {
  BoltIcon,
  BrickIcon,
  CarIcon,
  MicIcon,
  PaintIcon,
  SearchIcon,
  WoodIcon,
  WrenchIcon,
} from "../../components/icons";
import { theme as t } from "../../constants/theme";
import { Artisan, supabase } from "../../lib/supabase";

const categories = [
  {
    id: 1,
    Icon: WrenchIcon,
    name: "Plombier",
    type: "plombier",
    popular: false,
  },
  {
    id: 2,
    Icon: BoltIcon,
    name: "Électricien",
    type: "électricien",
    popular: false,
  },
  {
    id: 3,
    Icon: CarIcon,
    name: "Mécanicien",
    type: "mécanicien",
    popular: false,
  },
  {
    id: 4,
    Icon: WoodIcon,
    name: "Menuisier",
    type: "menuisier",
    popular: false,
  },
  { id: 5, Icon: PaintIcon, name: "Peintre", type: "peintre", popular: false },
  { id: 6, Icon: BrickIcon, name: "Maçon", type: "maçon", popular: false },
];

export default function HomeScreen() {
  const router = useRouter();
  const [artisans, setArtisans] = useState<Artisan[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState<string | null>(null);

  useEffect(() => {
    fetchArtisans();
  }, [selectedType]);

  async function fetchArtisans() {
    setLoading(true);
    let query = supabase
      .from("artisans")
      .select("*")
      .eq("is_available", true)
      .order("rating", { ascending: false })
      .limit(10);

    if (selectedType) {
      query = query.eq("job_type", selectedType);
    }

    const { data, error } = await query;
    if (data) setArtisans(data);
    setLoading(false);
  }

  function getInitials(name: string) {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  }

  return (
    <ScrollView style={s.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={s.header}>
        <KhadmaLogo size="md" />
        <TouchableOpacity style={s.avatar}>
          <Text style={s.avatarText}>A</Text>
        </TouchableOpacity>
      </View>

      {/* Greeting */}
      <View style={s.greetingWrap}>
        <Text style={s.greeting}>Salam, Ahmed 👋</Text>
        <Text style={s.title}>Besoin d'aide ?</Text>
      </View>

      {/* Search */}
      <View style={s.searchBar}>
        <SearchIcon size={16} color={t.text.muted} />
        <Text style={s.searchPlaceholder}>Décrivez votre problème...</Text>
        <View style={s.darijaBtn}>
          <MicIcon size={14} color={t.text.accent} />
          <Text style={s.darijaText}>Darija</Text>
        </View>
      </View>

      {/* Categories */}
      <Text style={s.sectionLabel}>CATÉGORIES</Text>
      <View style={s.grid}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={[
              s.card,
              cat.popular && s.cardPopular,
              selectedType === cat.type && s.cardSelected,
            ]}
            onPress={() =>
              setSelectedType(selectedType === cat.type ? null : cat.type)
            }
          >
            <cat.Icon
              size={28}
              color={
                selectedType === cat.type
                  ? "#C47E2B"
                  : cat.popular
                    ? "#C47E2B"
                    : "#5BAEF5"
              }
            />
            <Text
              style={[
                s.cardText,
                (cat.popular || selectedType === cat.type) && {
                  color: t.text.accent,
                },
              ]}
            >
              {cat.name}
            </Text>
            {cat.popular && !selectedType && (
              <View style={s.popularBadge}>
                <Text style={s.popularText}>Populaire</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>

      {/* Nearby */}
      <View style={s.sectionRow}>
        <Text style={s.sectionLabel}>
          {selectedType ? selectedType.toUpperCase() + "S" : "PRÈS DE VOUS"}
        </Text>
        {selectedType && (
          <TouchableOpacity onPress={() => setSelectedType(null)}>
            <Text style={s.clearFilter}>Tout voir</Text>
          </TouchableOpacity>
        )}
      </View>

      {loading ? (
        <View style={s.loadingWrap}>
          <ActivityIndicator color={t.text.accent} />
        </View>
      ) : artisans.length === 0 ? (
        <View style={s.emptyWrap}>
          <Text style={s.emptyText}>Aucun artisan disponible</Text>
        </View>
      ) : (
        artisans.map((a) => (
          <TouchableOpacity
            key={a.id}
            style={s.artisanCard}
            onPress={() => router.push(`/artisan/${a.id}`)}
          >
            <View style={s.artisanAvatar}>
              <Text style={s.artisanInitials}>{getInitials(a.full_name)}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.artisanName}>{a.full_name}</Text>
              <Text style={s.artisanSub}>
                {a.job_type} • {a.commune} • {a.wilaya}
              </Text>
            </View>
            <View style={{ alignItems: "flex-end" }}>
              <Text style={s.rating}>★ {a.rating}</Text>
              <View style={[s.availBadge, !a.is_available && s.unavailBadge]}>
                <Text style={[s.availText, !a.is_available && s.unavailText]}>
                  {a.is_available ? "Disponible" : "Occupé"}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        ))
      )}

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: t.bg.primary },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 8,
    minHeight: 80,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#1A3A6A",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: -10,
  },
  avatarText: { color: t.text.accent, fontWeight: "600", fontSize: 15 },
  greetingWrap: { paddingHorizontal: 24, paddingBottom: 20, paddingTop: 4 },
  greeting: { color: t.text.secondary, fontSize: 13 },
  title: {
    color: t.text.primary,
    fontSize: 22,
    fontWeight: "600",
    marginTop: 4,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: t.bg.card,
    borderRadius: 14,
    marginHorizontal: 16,
    padding: 14,
    marginBottom: 20,
    gap: 8,
  },
  searchPlaceholder: { color: t.text.muted, flex: 1, fontSize: 13 },
  darijaBtn: {
    backgroundColor: "#1A3A6A",
    borderRadius: 8,
    padding: 6,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  darijaText: { color: t.text.accent, fontSize: 11 },
  sectionLabel: {
    color: t.text.secondary,
    fontSize: 11,
    marginLeft: 16,
    marginBottom: 10,
    letterSpacing: 0.5,
  },
  sectionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingRight: 16,
  },
  clearFilter: { color: t.text.accent, fontSize: 11 },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 12,
    marginBottom: 20,
  },
  card: {
    width: "30%",
    margin: "1.5%",
    backgroundColor: t.bg.card,
    borderRadius: t.radius.md,
    padding: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#1E3A5F",
    gap: 6,
  },
  cardPopular: { borderColor: "#C47E2B", borderWidth: 1.5 },
  cardSelected: {
    borderColor: "#C47E2B",
    backgroundColor: "#1A0E02",
    borderWidth: 1.5,
  },
  cardText: { color: t.text.primary, fontSize: 10, fontWeight: "500" },
  popularBadge: {
    backgroundColor: "#2A1A05",
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  popularText: { color: "#C47E2B", fontSize: 8 },
  loadingWrap: { padding: 40, alignItems: "center" },
  emptyWrap: { padding: 40, alignItems: "center" },
  emptyText: { color: t.text.muted, fontSize: 14 },
  artisanCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: t.bg.card,
    borderRadius: t.radius.md,
    marginHorizontal: 16,
    marginBottom: 10,
    padding: 12,
    gap: 10,
  },
  artisanAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#1A3A6A",
    justifyContent: "center",
    alignItems: "center",
  },
  artisanInitials: { color: t.text.accent, fontWeight: "600", fontSize: 13 },
  artisanName: { color: t.text.primary, fontSize: 13, fontWeight: "500" },
  artisanSub: { color: t.text.muted, fontSize: 11, marginTop: 2 },
  rating: { color: t.text.star, fontSize: 12 },
  availBadge: {
    backgroundColor: t.bg.success,
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginTop: 3,
  },
  unavailBadge: { backgroundColor: "#1A0A0A" },
  availText: { color: t.text.success, fontSize: 9 },
  unavailText: { color: "#E74C3C" },
});
