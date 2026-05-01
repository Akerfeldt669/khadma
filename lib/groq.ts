import axios from "axios";
import { Artisan, supabase } from "./supabase";

const GROQ_API_KEY = process.env.EXPO_PUBLIC_GROQ_API_KEY;

// ============================================
// STEP 1 — EXTENDED DARIJA NORMALIZATION DICTIONARY
// ============================================
const DARIJA_DICT: Record<string, string> = {
  // Wants/Needs
  n7ab: "je veux",
  bghit: "je veux",
  ndir: "je veux faire",
  n7taj: "j'ai besoin",
  "7tajt": "j'ai besoin",
  bhajt: "je veux urgent",
  "3awnek": "vous aider",
  // Existence
  kant: "il y a",
  kayn: "il y a",
  kayni: "il y a",
  "3andi": "j'ai",
  ma3andi: "je n'ai pas",
  kanch: "tu as",
  makodch: "il n'y a pas",
  // Actions
  tbdel: "changer",
  tsali7: "réparer",
  nssif: "nettoyer",
  nkhdem: "travailler",
  nkhemmum: "estimer",
  tbdlna: "remplacer",
  // Conditions
  y9ta3: "coupé",
  katsal: "qui coule",
  machi: "ne fonctionne pas",
  makhdamch: "ne fonctionne pas",
  khdam: "fonctionne",
  wqef: "arrêté",
  mherres: "cassé",
  meksor: "cassé",
  kasra: "cassé",
  kharbanak: "endommagé",
  akhir: "dernier",
  // Objects
  dar: "maison",
  bit: "chambre",
  ma: "eau",
  robini: "robinet",
  kirzlana: "radiateur",
  kahreb: "électricité",
  kahraba: "électricité",
  di3: "panne électrique",
  priza: "prise électrique",
  siyara: "voiture",
  karhba: "voiture",
  bab: "porte",
  khcheb: "bois",
  hdra: "mur",
  sfifa: "tuile",
  // Locations
  blida: "Blida",
  dzayer: "Alger",
  oran: "Oran",
  telemsan: "Tlemcen",
  sidi_bel_abbes: "Sidi Bel Abbès",
  // Price/Value
  rkhis: "pas cher",
  cheap: "pas cher",
  ghali: "cher",
  thaman: "prix",
  bchhal: "pour combien",
  // Time
  daba: "maintenant",
  dghiya: "vite",
  khdija: "demain",
  tomorrow: "demain",
  // Quantity
  bezzaf: "beaucoup",
  chwiya: "un peu",
  // Agreement
  safi: "ok terminé",
  wah: "oui",
  iyeh: "oui",
  ayeh: "oui",
  la: "non",
  // Questions
  chhal: "combien",
  wnin: "où",
  shkun: "qui",
  wach: "est-ce que",
  kifash: "comment",
  "chhal ydir": "combien ça coûte",
  "3la7sab": "selon",
  // People
  mssali7: "réparateur",
  khalas: "fini",
};

// ============================================
// STEP 2 — EXPANDED INTENT DETECTION
// ============================================
type Intent =
  | "GREETING"
  | "GOODBYE"
  | "THANKS"
  | "FIND_SERVICE"
  | "ASK_PRICE"
  | "ASK_LOCATION"
  | "EMERGENCY"
  | "COMPLAINT"
  | "ERROR_WATER"
  | "ERROR_ELECTRIC"
  | "ERROR_REPAIR"
  | "ERROR_GENERAL"
  | "AVAILABILITY"
  | "SCHEDULE"
  | "REVIEW"
  | "OUT_OF_SCOPE"
  | "CONFUSED"
  | "COMPLEX";

const INTENT_RULES: Record<Intent, string[]> = {
  GREETING: [
    "salam",
    "bonjour",
    "salut",
    "hello",
    "hi",
    "ahlan",
    "مرحبا",
    "السلام",
    "صباح",
    "مساء",
    "hey",
    "assalamu",
    "hello khadma",
    "coucou",
  ],
  GOODBYE: [
    "bye",
    "au revoir",
    "bslama",
    "ciao",
    "merci bye",
    "yalla bye",
    "tchao",
    "à bientôt",
    "goodbye",
    "see you",
    "hasta",
    "khalas",
  ],
  THANKS: [
    "merci",
    "shukran",
    "شكرا",
    "mrcii",
    "baraka",
    "baraka llah",
    "3afak",
    "choukran",
    "thank you",
    "thanks",
    "thnx",
  ],
  FIND_SERVICE: [
    "plombier",
    "electricien",
    "électricien",
    "mécanicien",
    "peintre",
    "menuisier",
    "maçon",
    "artisan",
    "reparateur",
    "réparateur",
    "n7ab",
    "bghit",
    "n7taj",
    "7tajt",
    "cherche",
    "trouver",
    "besoin",
    "كهربائي",
    "سباك",
    "نجار",
    "دهان",
    "ميكانيكي",
    "need a",
    "find",
    "looking for",
  ],
  EMERGENCY: [
    "urgent",
    "secours",
    "help",
    "emergency",
    "vite",
    "dghiya",
    "immediately",
    "grave",
    "problème grave",
    "danger",
    "fuite",
    "inondation",
  ],
  COMPLAINT: [
    "problème",
    "ne fonctionne pas",
    "cassé",
    "broken",
    "issue",
    "problem",
    "mherres",
    "makhdamch",
  ],
  ERROR_WATER: [
    "eau",
    "fuite",
    "robinet",
    "leak",
    "water",
    "pipe",
    "tuyau",
    "bassin",
    "robini",
    "katsal",
    "ma",
  ],
  ERROR_ELECTRIC: [
    "électricité",
    "lumière",
    "ampoule",
    "priza",
    "prise",
    "electric",
    "light",
    "power",
    "kahreb",
    "di3",
    "kahraba",
  ],
  ERROR_REPAIR: [
    "réparer",
    "repair",
    "fix",
    "tsali7",
    "tbdel",
    "remplacer",
    "replace",
    "voiture",
    "siyara",
    "mécanicien",
  ],
  ERROR_GENERAL: ["problème", "souci", "issue", "problem", "help", "saida"],
  ASK_PRICE: [
    "prix",
    "tarif",
    "coût",
    "combien",
    "chhal",
    "rkhis",
    "cher",
    "budget",
    "payer",
    "paiement",
    "chhal ydir",
    "bchhal",
    "how much",
    "cost",
    "expense",
  ],
  ASK_LOCATION: [
    "où",
    "wnin",
    "quartier",
    "wilaya",
    "commune",
    "alger",
    "oran",
    "blida",
    "constantine",
    "dzayer",
    "proche",
    "près",
    "autour",
    "where",
    "location",
    "near",
  ],
  AVAILABILITY: [
    "disponible",
    "available",
    "libre",
    "occupé",
    "quand",
    "when",
    "aujourd'hui",
    "today",
  ],
  SCHEDULE: [
    "rendez-vous",
    "appointment",
    "programmer",
    "schedule",
    "book",
    "réserver",
    "quand",
    "à quelle heure",
    "what time",
  ],
  REVIEW: [
    "avis",
    "review",
    "évaluation",
    "note",
    "rating",
    "bon",
    "mauvais",
    "excellent",
  ],
  OUT_OF_SCOPE: [
    "messi",
    "foot",
    "politique",
    "histoire",
    "recette",
    "météo",
    "sport",
    "film",
    "musique",
    "chanson",
    "trump",
    "macron",
    "algerie foot",
    "can",
    "programming",
    "python",
    "javascript",
  ],
  CONFUSED: ["quoi", "what", "hein", "pardon", "j'ai pas compris", "explain"],
  COMPLEX: [],
};

// Response templates — multilingual (Darija, French, English, Arabic)
const TEMPLATES = {
  GREETING: {
    darija:
      "Salam! 👋 Ana mssaedek f Khadma.\nWach t7taj plombier, électricien, wla artisan kher?",
    french:
      "Bonjour! 👋 Je suis l'assistant Khadma.\nQuel artisan cherchez-vous? Plombier, électricien...?",
    english:
      "Hello! 👋 I'm Khadma assistant.\nWhat artisan do you need? Plumber, electrician...?",
    arabic: "مرحباً! 👋 أنا مساعد Khadma.\nما نوع الحرفي الذي تحتاجه؟",
  },
  GOODBYE: {
    darija: "Bslama! 👋 Ila 7tajtna, ana hna dima!",
    french: "Au revoir! 👋 N'hésitez pas à revenir si vous avez besoin!",
    english: "Goodbye! 👋 Feel free to come back if you need help!",
    arabic: "مع السلامة! 👋 نحن هنا دائماً إذا احتجتنا!",
  },
  THANKS: {
    darija: "Wah wah! 😊 Rabi ysahel. Ila 3andek shi 7aja, golili!",
    french: "Avec plaisir! 😊 N'hésitez pas si vous avez besoin d'autre chose!",
    english: "You're welcome! 😊 Let us know if you need anything else!",
    arabic: "بكل سرور! 😊 لا تتردد إذا احتجت أي شيء!",
  },
  OUT_OF_SCOPE: {
    darija:
      "Smahli 😅 Ana nghdar ghir n3awnek f services:\nplombier, électricien, mécanicien, peintre, menuisier, maçon.\nWach t7taj wa7ed minhom?",
    french:
      "Désolé 😅 Je suis spécialisé uniquement dans les services:\nplombier, électricien, mécanicien, peintre, menuisier, maçon.\nPuis-je vous aider avec l'un d'eux?",
    english:
      "Sorry 😅 I specialize only in home services:\nplumber, electrician, mechanic, painter, carpenter, mason.\nCan I help you with any of these?",
    arabic:
      "آسف 😅 أنا متخصص فقط في الخدمات المنزلية:\nسباك، كهربائي، ميكانيكي، نجار، دهان، بناء.\nهل تحتاج أحدهم؟",
  },
  ERROR_WATER: {
    darija:
      "Fuite d'eau? 💧 Hemmou plombier daba!\n🔧 Artisans disponibles près de vous.\nWach tb7th fi wila sahsa wla fi commune kher?",
    french:
      "Fuite d'eau? 💧 Appelez un plombier maintenant!\n🔧 Des artisans disponibles près de vous.\nVoulez-vous que je vous trouve un plombier?",
    english:
      "Water leak? 💧 Call a plumber now!\n🔧 Available artisans near you.\nShall I find you a plumber?",
    arabic: "تسرب مياه? 💧 اتصل بسباك الآن!\n🔧 حرفيون متاحون بالقرب منك.",
  },
  ERROR_ELECTRIC: {
    darija:
      "Problème d'électricité? ⚡ Khtra ta! Hazemou électricien l9ahia!\n⚡ Nrkhes lik wa7ed mn les électriciens.",
    french:
      "Problème d'électricité? ⚡ C'est urgent! Appelez un électricien!\n⚡ Je vous trouve un électricien à proximité.",
    english:
      "Electrical problem? ⚡ It's urgent! Call an electrician!\n⚡ I'll find you one nearby.",
    arabic:
      "مشكلة كهربائية? ⚡ اتصل بكهربائي على الفور!\n⚡ سأجد لك واحداً بالقرب منك.",
  },
  ERROR_REPAIR: {
    darija:
      "La voiture wla machi 7aja? 🚗 Khalas, dir lina plomb\nMécanicien? Kayen artisans verifiés, 5⭐ moyenne.",
    french:
      "Voiture cassée ou quelque chose ne fonctionne? 🚗\nUn mécanicien? J'ai des artisans vérifiés, moyenne 5⭐.",
    english:
      "Something broken or not working? 🔧\nNeed a mechanic? I have verified artisans with 5⭐ ratings.",
    arabic: "شيء مكسور أو لا يعمل? 🔧\nتحتاج ميكانيكي؟ لدي حرفيون مؤكدون.",
  },
  EMERGENCY: {
    darija:
      "EMERGENCY! 🚨 Hemmou les sapeurs pompiers: 17\nWla appel lina ktiba 3ala 3ajel!",
    french:
      "URGENCE! 🚨 Appelez les pompiers: 17\nOu dites-moi pour trouver un artisan rapide!",
    english:
      "EMERGENCY! 🚨 Call emergency services: 17\nOr tell me to find an urgent artisan!",
    arabic: "حالة طوارئ! 🚨 اتصل بالطوارئ: 17",
  },
  ERROR_GENERAL: {
    darija:
      "Shi problème kayn? 🔧\nWach ta3awnek n7eb artisan? Khtar lina service ndel.",
    french:
      "Vous avez un problème? 🔧\nJe peux vous trouver un artisan professionnel.",
    english:
      "Do you have a problem? 🔧\nI can find you a professional artisan.",
    arabic: "هل لديك مشكلة? 🔧\nيمكنني إيجاد حرفي متخصص لك.",
  },
  CONFUSED: {
    darija:
      "Smahli, ma fahemt ghir dik 😅\nWach takhberni wazin shi 7aja te3awnek fih?\n(plombier, électricien...)?",
    french:
      "Désolé, je n'ai pas bien compris 😕\nDites-moi précisément ce que vous cherchez?\n(plombier, électricien...)?",
    english:
      "Sorry, I didn't quite understand 😕\nCan you tell me exactly what you need?\n(plumber, electrician...)?",
    arabic: "آسف، لم أفهم جيداً 😕\nما الذي تحتاجه بالضبط؟",
  },
  ASK_PRICE: {
    darija:
      "Prix taqdiri (kaybdlaw 3la l'travail):\n🔧 Plombier: 1500-5000 DA\n⚡ Électricien: 1000-4000 DA\n🚗 Mécanicien: 2000-8000 DA\nWach t7taj wa7ed minhom?",
    french:
      "Tarifs approximatifs (varient selon le travail):\n🔧 Plombier: 1500-5000 DA\n⚡ Électricien: 1000-4000 DA\n🚗 Mécanicien: 2000-8000 DA\nVoulez-vous que je vous trouve un artisan?",
    english:
      "Approximate prices (vary by job):\n🔧 Plumber: 1500-5000 DA\n⚡ Electrician: 1000-4000 DA\n🚗 Mechanic: 2000-8000 DA\nWant me to find you an artisan?",
    arabic:
      "الأسعار التقريبية (تختلف حسب العمل):\n🔧 سباك: 1500-5000 دج\n⚡ كهربائي: 1000-4000 دج",
  },
  FIND_SERVICE: {
    darija:
      "Perfect! 🔧 Wach ta3awnek n7eb plombier, électricien, mécanicien, peintre wla menuisier?",
    french:
      "Parfait! 🔧 Plombier, électricien, mécanicien, peintre? Je peux vous en trouver un!",
    english:
      "Great! 🔧 What do you need - plumber, electrician, mechanic or painter? I can find one!",
    arabic: "رائع! 🔧 تحتاج سباك أو كهربائي؟ يمكنني إيجاد واحد لك!",
  },
  ASK_LOCATION: {
    darija:
      "Fiha wlin taleb? 📍\nWach f wilaya, commune? Khadma kayen artisans f kul blassa!",
    french:
      "Où êtes-vous? 📍\nQuelle wilaya, commune? Khadma a des artisans partout!",
    english:
      "Where are you located? 📍\nWhich region, city? Khadma has artisans everywhere!",
    arabic:
      "أين أنت موجود? 📍\nأي ولاية، بلدية؟ Khadma لديها حرفيون في كل مكان!",
  },
};

// ============================================
// STEP 3 — ENHANCED HELPER FUNCTIONS
// ============================================

function normalizeDarija(text: string): string {
  let normalized = text.toLowerCase();
  // Sort by length (longer phrases first) to avoid partial replacements
  const sortedEntries = Object.entries(DARIJA_DICT).sort(
    (a, b) => b[0].length - a[0].length,
  );
  sortedEntries.forEach(([darija, french]) => {
    const regex = new RegExp(`\\b${darija}\\b`, "gi");
    normalized = normalized.replace(regex, french);
  });
  return normalized;
}

function detectLanguage(
  text: string,
): "darija" | "french" | "english" | "arabic" {
  const arabicChars = (text.match(/[\u0600-\u06FF]/g) || []).length;
  const darijaWords = Object.keys(DARIJA_DICT).filter((w) =>
    text.toLowerCase().includes(w),
  ).length;

  // English detection
  const englishWords =
    text
      .toLowerCase()
      .match(
        /\b(hello|hi|help|what|why|how|when|where|need|want|plumber|electrician|mechanic|problem|repair|fix|leak|broken|emergency|yes|no|thank|thanks|please)\b/gi,
      ) || [];

  if (darijaWords >= 1) return "darija";
  if (arabicChars > 3) return "arabic";
  if (englishWords.length >= 2) return "english";
  return "french";
}

// Fuzzy intent detection with typo tolerance
function fuzzyMatch(text: string, keywords: string[] | undefined): boolean {
  if (!keywords || !Array.isArray(keywords)) return false;
  const lower = text.toLowerCase();
  return keywords.some((k) => {
    const kLower = k.toLowerCase();
    // Exact match
    if (lower.includes(kLower)) return true;
    // Partial match (covers typos)
    if (kLower.length > 3) {
      const regex = new RegExp(`\\b${kLower.slice(0, -1)}`);
      if (regex.test(lower)) return true;
    }
    return false;
  });
}

function detectIntent(text: string): Intent {
  const lower = text.toLowerCase();

  // Priority-based intent detection with null checks
  if (fuzzyMatch(lower, INTENT_RULES.EMERGENCY)) return "EMERGENCY";
  if (fuzzyMatch(lower, INTENT_RULES.ERROR_WATER)) return "ERROR_WATER";
  if (fuzzyMatch(lower, INTENT_RULES.ERROR_ELECTRIC)) return "ERROR_ELECTRIC";
  if (fuzzyMatch(lower, INTENT_RULES.ERROR_REPAIR)) return "ERROR_REPAIR";
  if (fuzzyMatch(lower, INTENT_RULES.ERROR_GENERAL)) return "ERROR_GENERAL";
  if (fuzzyMatch(lower, INTENT_RULES.GREETING)) return "GREETING";
  if (fuzzyMatch(lower, INTENT_RULES.GOODBYE)) return "GOODBYE";
  if (fuzzyMatch(lower, INTENT_RULES.THANKS)) return "THANKS";
  if (fuzzyMatch(lower, INTENT_RULES.FIND_SERVICE)) return "FIND_SERVICE";
  if (fuzzyMatch(lower, INTENT_RULES.ASK_PRICE)) return "ASK_PRICE";
  if (fuzzyMatch(lower, INTENT_RULES.ASK_LOCATION)) return "ASK_LOCATION";
  if (fuzzyMatch(lower, INTENT_RULES.AVAILABILITY)) return "AVAILABILITY";
  if (fuzzyMatch(lower, INTENT_RULES.SCHEDULE)) return "SCHEDULE";
  if (fuzzyMatch(lower, INTENT_RULES.REVIEW)) return "REVIEW";
  if (fuzzyMatch(lower, INTENT_RULES.OUT_OF_SCOPE)) return "OUT_OF_SCOPE";
  if (fuzzyMatch(lower, INTENT_RULES.CONFUSED)) return "CONFUSED";

  return "COMPLEX";
}

function getTemplate(
  intent: Intent,
  lang: "darija" | "french" | "english" | "arabic",
): string | null {
  const templates = TEMPLATES[intent as keyof typeof TEMPLATES];
  if (!templates) return null;
  const response = (templates as any)[lang];
  return response || (templates as any).french || null;
}

// Extract artisan type from user message or AI response
function extractArtisanType(text: string): string | null {
  const artisanTypes = [
    "plombier",
    "électricien",
    "electricien",
    "mécanicien",
    "mecanicien",
    "peintre",
    "menuisier",
    "maçon",
    "macon",
  ];
  const lower = text.toLowerCase();
  for (const type of artisanTypes) {
    if (lower.includes(type)) return type;
  }
  return null;
}

// ============================================
// STEP 4 — ENHANCED MAIN CHAT FUNCTION
// ============================================
export type ChatResult = {
  response: string;
  intent: Intent;
  artisans?: Artisan[];
  lang: "darija" | "french" | "english" | "arabic";
  error?: string;
};

export async function chatWithKhadmaAI(
  history: { role: string; content: string }[],
  userMessage: string,
): Promise<ChatResult> {
  try {
    // 1. Detect language
    const lang = detectLanguage(userMessage);

    // 2. Normalize Darija
    const normalized = normalizeDarija(userMessage);

    // 3. Detect intent
    const intent = detectIntent(normalized);

    // 4. Handle fast intents (no API call needed)
    if (intent === "GREETING") {
      const template = getTemplate("GREETING", lang);
      if (template) return { response: template, intent, lang };
    }
    if (intent === "GOODBYE") {
      const template = getTemplate("GOODBYE", lang);
      if (template) return { response: template, intent, lang };
    }
    if (intent === "THANKS") {
      const template = getTemplate("THANKS", lang);
      if (template) return { response: template, intent, lang };
    }
    if (intent === "OUT_OF_SCOPE") {
      const template = getTemplate("OUT_OF_SCOPE", lang);
      if (template) return { response: template, intent, lang };
    }
    if (intent === "CONFUSED") {
      const template = getTemplate("CONFUSED", lang);
      if (template) return { response: template, intent, lang };
    }
    if (intent === "EMERGENCY") {
      const template = getTemplate("EMERGENCY", lang);
      if (template) return { response: template, intent, lang };
    }
    if (intent === "ERROR_WATER") {
      const template = getTemplate("ERROR_WATER", lang);
      if (template) return { response: template, intent, lang };
    }
    if (intent === "ERROR_ELECTRIC") {
      const template = getTemplate("ERROR_ELECTRIC", lang);
      if (template) return { response: template, intent, lang };
    }
    if (intent === "ERROR_REPAIR") {
      const template = getTemplate("ERROR_REPAIR", lang);
      if (template) return { response: template, intent, lang };
    }
    if (intent === "ERROR_GENERAL") {
      const template = getTemplate("ERROR_GENERAL", lang);
      if (template) return { response: template, intent, lang };
    }
    if (intent === "ASK_PRICE") {
      const template = getTemplate("ASK_PRICE", lang);
      if (template) return { response: template, intent, lang };
    }
    if (intent === "ASK_LOCATION") {
      const template = getTemplate("ASK_LOCATION", lang);
      if (template) return { response: template, intent, lang };
    }
    if (intent === "FIND_SERVICE") {
      const template = getTemplate("FIND_SERVICE", lang);
      if (template) return { response: template, intent, lang };
    }

    // 5. For complex intents → use LLM with strict system prompt
    const systemPrompt = buildSystemPrompt(
      lang,
      intent,
      normalized,
      userMessage,
    );

    if (!GROQ_API_KEY) {
      return {
        response:
          lang === "english"
            ? "API key not configured"
            : lang === "french"
              ? "Clé API non configurée"
              : "Clé API non configurée",
        intent: "COMPLEX",
        lang,
        error: "NO_API_KEY",
      };
    }

    // Build clean messages array
    const messages: Array<{
      role: "system" | "user" | "assistant";
      content: string;
    }> = [{ role: "system", content: systemPrompt }];

    // Add cleaned history
    if (Array.isArray(history)) {
      history.slice(-4).forEach((msg: any) => {
        if (msg && msg.role && msg.content) {
          messages.push({
            role: msg.role === "user" ? "user" : "assistant",
            content: String(msg.content).substring(0, 500),
          });
        }
      });
    }

    // Add user message
    messages.push({ role: "user", content: normalized });

    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.1-70b-versatile",
        messages,
        temperature: 0.7,
        max_tokens: 250,
      },
      {
        headers: {
          Authorization: `Bearer ${GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
        timeout: 15000,
      },
    );

    let aiResponse = response.data.choices[0].message.content;
    let artisans: Artisan[] = [];

    // 6. Extract artisan type and fetch from Supabase
    const artisanType = extractArtisanType(aiResponse);
    if (artisanType) {
      try {
        const { data } = await supabase
          .from("artisans")
          .select("*")
          .ilike("job_type", `%${artisanType}%`)
          .eq("is_available", true)
          .order("rating", { ascending: false })
          .limit(3);
        artisans = data || [];
      } catch (err) {
        console.error("Error fetching artisans:", err);
      }
    }

    // Clean tags from response
    aiResponse = aiResponse
      .replace(/\[ARTISAN:\s*[\wéèêàâ]+\]/gi, "")
      .replace(/\[URGENCE:\s*\w+\]/gi, "")
      .replace(/\[SERVICE:\s*[\wéèêàâ]+\]/gi, "")
      .trim();

    return { response: aiResponse, intent, artisans, lang };
  } catch (error: any) {
    console.error("❌ Chat error:", error?.message);
    if (error.response?.status === 400) {
      console.error("❌ Bad Request (400):", error.response?.data);
    }

    const lang = detectLanguage(userMessage);

    // Provide helpful error message
    let errorMsg = "Sorry, I encountered an error.";
    if (lang === "english") {
      errorMsg =
        "Let me help! Can you tell me what you need? (plumber, electrician, mechanic...)";
    } else if (lang === "darija") {
      errorMsg = "Wach t7taj plombier, électricien wla artisan? Khandma hna!";
    } else if (lang === "french") {
      errorMsg =
        "Dites-moi ce que vous cherchez: plombier, électricien ou mécanicien?";
    }

    return {
      response: errorMsg,
      intent: "COMPLEX",
      lang,
      error: error.message,
    };
  }
}

// Helper: Build dynamic system prompt
function buildSystemPrompt(
  lang: string,
  intent: Intent,
  normalized: string,
  original: string,
): string {
  return `You are Khadma AI - Algerian artisan assistant.
Help users find: plombier, électricien, mécanicien, peintre, menuisier, maçon.
Language: ${lang}
Intent: ${intent}
Rules: Stay on-topic. Keep it brief (2-3 sentences). Use emoji.
User: "${original}"`;
}
