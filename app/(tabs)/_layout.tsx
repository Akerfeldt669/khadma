import { useRef, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import PagerView from "react-native-pager-view";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ClipboardIcon,
  HomeIcon,
  SearchIcon,
  UserIcon,
} from "../../components/icons";
import ExploreScreen from "./explore";
import HomeScreen from "./index";
import ProfileScreen from "./profile";
import RequestsScreen from "./requests";

const tabs = [
  { name: "Accueil", Icon: HomeIcon },
  { name: "Chercher", Icon: SearchIcon },
  { name: "Demandes", Icon: ClipboardIcon },
  { name: "Profil", Icon: UserIcon },
];

export default function TabLayout() {
  const [activePage, setActivePage] = useState(0);
  const pagerRef = useRef<PagerView>(null);

  function goTo(index: number) {
    pagerRef.current?.setPage(index);
    setActivePage(index);
  }

  return (
    <SafeAreaView style={s.container} edges={["bottom"]}>
      <PagerView
        ref={pagerRef}
        style={s.pager}
        initialPage={0}
        onPageSelected={(e) => setActivePage(e.nativeEvent.position)}
      >
        <View key="0">
          <HomeScreen />
        </View>
        <View key="1">
          <ExploreScreen />
        </View>
        <View key="2">
          <RequestsScreen />
        </View>
        <View key="3">
          <ProfileScreen />
        </View>
      </PagerView>

      <View style={s.tabBar}>
        {tabs.map((tab, index) => {
          const active = activePage === index;
          return (
            <TouchableOpacity
              key={index}
              style={s.tabItem}
              onPress={() => goTo(index)}
            >
              <tab.Icon size={20} color={active ? "#C47E2B" : "#2A4A6A"} />
              <Text style={[s.tabLabel, active && s.tabLabelActive]}>
                {tab.name}
              </Text>
              {active && <View style={s.tabDot} />}
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#080E1A" },
  pager: { flex: 1 },
  tabBar: {
    flexDirection: "row",
    backgroundColor: "#080E1A",
    borderTopWidth: 1,
    borderTopColor: "#0D1F36",
    height: 65,
    paddingBottom: 8,
    paddingTop: 6,
  },
  tabItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
  },
  tabLabel: { fontSize: 10, fontWeight: "500", color: "#2A4A6A" },
  tabLabelActive: { color: "#C47E2B" },
  tabDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#C47E2B",
  },
});
