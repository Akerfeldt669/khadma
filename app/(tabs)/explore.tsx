import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { MicIcon, SendIcon } from "../../components/icons";
import { theme as t } from "../../constants/theme";
import { chatWithKhadmaAI } from "../../lib/groq";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  artisans?: any[];
  timestamp: Date;
};

export default function ExploreScreen() {
  const router = useRouter();
  const scrollRef = useRef<ScrollView>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "Salam! Ana mssaedek f Khadma 👋\n\nWach 3andek problème f dar?\nGolili w nlaqlak l'artisan li 7tajou! 🔧⚡🚗",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
  }, [messages]);

  function getInitials(name: string) {
    return name
      .split(" ")
      .map((n: string) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  }

  async function sendMessage() {
    if (!input.trim() || loading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const { response, artisans } = await chatWithKhadmaAI(
        newMessages.map((m) => ({ role: m.role, content: m.content })),
        input.trim(),
      );

      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response,
        artisans: artisans && artisans.length > 0 ? artisans : undefined,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (e) {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: "Smahli, kan 3andi problème. 3awd merra! 🙏",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function formatTime(date: Date) {
    return date.toLocaleTimeString("fr-FR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return (
    <KeyboardAvoidingView
      style={s.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={90}
    >
      {/* Header */}
      <View style={s.header}>
        <View style={s.headerAv}>
          <Text style={s.headerAvText}>K</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={s.headerName}>Khadma AI</Text>
          <Text style={s.headerStatus}>● Darija · عربية · Français 🇩🇿</Text>
        </View>
        <TouchableOpacity
          style={s.clearBtn}
          onPress={() =>
            setMessages([
              {
                id: "1",
                role: "assistant",
                content:
                  "Salam! Ana mssaedek f Khadma 👋\n\nWach 3andek problème f dar?",
                timestamp: new Date(),
              },
            ])
          }
        >
          <Text style={s.clearBtnText}>Effacer</Text>
        </TouchableOpacity>
      </View>

      {/* Messages */}
      <ScrollView
        ref={scrollRef}
        style={s.messages}
        contentContainerStyle={{ padding: 16, gap: 12 }}
        showsVerticalScrollIndicator={false}
      >
        {messages.map((msg) => (
          <View key={msg.id} style={{ gap: 8 }}>
            <View
              style={[
                s.msgWrap,
                msg.role === "user" ? s.msgWrapUser : s.msgWrapBot,
              ]}
            >
              {msg.role === "assistant" && (
                <View style={s.botAv}>
                  <Text style={s.botAvText}>K</Text>
                </View>
              )}
              <View
                style={[
                  s.bubble,
                  msg.role === "user" ? s.bubbleUser : s.bubbleBot,
                ]}
              >
                <Text
                  style={[
                    s.bubbleText,
                    msg.role === "user" && s.bubbleTextUser,
                  ]}
                >
                  {msg.content}
                </Text>
                <Text style={[s.time, msg.role === "user" && s.timeUser]}>
                  {formatTime(msg.timestamp)}
                </Text>
              </View>
            </View>

            {/* Artisan Cards */}
            {msg.artisans && msg.artisans.length > 0 && (
              <View style={s.artisansWrap}>
                <Text style={s.artisansTitle}>
                  {msg.artisans.length} artisan
                  {msg.artisans.length > 1 ? "s" : ""} disponible
                  {msg.artisans.length > 1 ? "s" : ""} 👇
                </Text>
                {msg.artisans.map((a) => (
                  <TouchableOpacity
                    key={a.id}
                    style={s.artisanCard}
                    onPress={() => router.push(`/artisan/${a.id}`)}
                  >
                    <View style={s.artisanAv}>
                      <Text style={s.artisanAvText}>
                        {getInitials(a.full_name)}
                      </Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <View
                        style={{
                          flexDirection: "row",
                          alignItems: "center",
                          gap: 6,
                        }}
                      >
                        <Text style={s.artisanName}>{a.full_name}</Text>
                        {a.is_verified && (
                          <View style={s.verifiedBadge}>
                            <Text style={s.verifiedText}>✓</Text>
                          </View>
                        )}
                      </View>
                      <Text style={s.artisanSub}>
                        {a.job_type} · {a.commune}
                      </Text>
                      <Text style={s.artisanExp}>
                        {a.total_jobs} travaux · {a.years_exp} ans exp
                      </Text>
                    </View>
                    <View style={{ alignItems: "flex-end", gap: 4 }}>
                      <Text style={s.rating}>★ {a.rating}</Text>
                      <View style={s.availBadge}>
                        <Text style={s.availText}>Dispo</Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        ))}

        {loading && (
          <View style={s.msgWrapBot}>
            <View style={s.botAv}>
              <Text style={s.botAvText}>K</Text>
            </View>
            <View style={[s.bubbleBot, { paddingHorizontal: 16 }]}>
              <ActivityIndicator size="small" color={t.text.accent} />
            </View>
          </View>
        )}
      </ScrollView>

      {/* Input */}
      <View style={s.inputRow}>
        <TouchableOpacity style={s.micBtn}>
          <MicIcon size={18} color={t.text.accent} />
        </TouchableOpacity>
        <TextInput
          style={s.input}
          placeholder="Kteb... n7ab electricien / j'ai une fuite"
          placeholderTextColor={t.text.muted}
          value={input}
          onChangeText={setInput}
          multiline
          maxLength={500}
        />
        <TouchableOpacity
          style={[s.sendBtn, !input.trim() && s.sendBtnDisabled]}
          onPress={sendMessage}
          disabled={!input.trim() || loading}
        >
          <SendIcon size={18} color={input.trim() ? "#080E1A" : t.text.muted} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: t.bg.primary },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 16,
    paddingTop: 60,
    backgroundColor: t.bg.card,
    borderBottomWidth: 1,
    borderBottomColor: "#0D1F36",
  },
  headerAv: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#C47E2B",
    justifyContent: "center",
    alignItems: "center",
  },
  headerAvText: { color: "#080E1A", fontSize: 18, fontWeight: "800" },
  headerName: { color: t.text.primary, fontSize: 15, fontWeight: "700" },
  headerStatus: { color: "#4CAF7D", fontSize: 11, marginTop: 2 },
  clearBtn: {
    backgroundColor: "#1A3A6A",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  clearBtnText: { color: t.text.accent, fontSize: 11 },
  messages: { flex: 1 },
  msgWrap: { flexDirection: "row", alignItems: "flex-end", gap: 8 },
  msgWrapUser: { justifyContent: "flex-end" },
  msgWrapBot: { justifyContent: "flex-start" },
  botAv: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: "#C47E2B",
    justifyContent: "center",
    alignItems: "center",
    flexShrink: 0,
  },
  botAvText: { color: "#080E1A", fontSize: 12, fontWeight: "800" },
  bubble: { maxWidth: "75%", borderRadius: 16, padding: 12, gap: 4 },
  bubbleBot: {
    backgroundColor: t.bg.card,
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: "#0D1F36",
  },
  bubbleUser: {
    backgroundColor: "#C47E2B",
    borderBottomRightRadius: 4,
  },
  bubbleText: { color: t.text.primary, fontSize: 14, lineHeight: 20 },
  bubbleTextUser: { color: "#080E1A" },
  time: { color: t.text.muted, fontSize: 9, alignSelf: "flex-end" },
  timeUser: { color: "#080E1A", opacity: 0.6 },
  artisansWrap: { marginLeft: 38, gap: 8 },
  artisansTitle: {
    color: t.text.muted,
    fontSize: 11,
    fontWeight: "600",
    marginBottom: 2,
  },
  artisanCard: {
    backgroundColor: t.bg.card,
    borderRadius: 14,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 1,
    borderColor: "#1A3A6A",
  },
  artisanAv: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#1A3A6A",
    justifyContent: "center",
    alignItems: "center",
  },
  artisanAvText: { color: t.text.accent, fontWeight: "700", fontSize: 13 },
  artisanName: { color: t.text.primary, fontSize: 13, fontWeight: "600" },
  verifiedBadge: {
    backgroundColor: "#0A2E5C",
    borderRadius: 4,
    paddingHorizontal: 5,
    paddingVertical: 1,
  },
  verifiedText: { color: "#5BAEF5", fontSize: 9, fontWeight: "700" },
  artisanSub: { color: t.text.muted, fontSize: 11, marginTop: 2 },
  artisanExp: { color: t.text.muted, fontSize: 10, marginTop: 1 },
  rating: { color: t.text.star, fontSize: 12, fontWeight: "600" },
  availBadge: {
    backgroundColor: t.bg.success,
    borderRadius: 5,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  availText: { color: t.text.success, fontSize: 9 },
  inputRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    padding: 12,
    gap: 8,
    backgroundColor: t.bg.card,
    borderTopWidth: 1,
    borderTopColor: "#0D1F36",
  },
  micBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#1A3A6A",
    justifyContent: "center",
    alignItems: "center",
  },
  input: {
    flex: 1,
    backgroundColor: t.bg.primary,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    color: t.text.primary,
    fontSize: 14,
    maxHeight: 100,
    borderWidth: 1,
    borderColor: "#1A3A6A",
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#C47E2B",
    justifyContent: "center",
    alignItems: "center",
  },
  sendBtnDisabled: { backgroundColor: "#1A3A6A" },
});
