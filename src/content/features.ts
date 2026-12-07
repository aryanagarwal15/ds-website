import type { Faq } from "./faqs";
import type { Locale, RouteKey } from "@/lib/routes";
import { FREE } from "@/lib/site";

export type FeatureKey = "krishnaAi" | "gita" | "sadhana" | "meditation";

export type FeatureCopy = {
  eyebrow: string;
  title: string;
  /** Answers "what is this" on its own, for search and AI answers. */
  lede: string;
  hero: { src: string; alt: string };
  points: { title: string; body: string }[];
  detail: { title: string; body: string; list: string[]; listTitle: string; src: string; alt: string };
  note?: { text: string; link: { key: RouteKey; label: string } };
  /** A real sequence: how using the feature goes, step by step. */
  steps?: { title: string; items: { title: string; body: string }[] };
  faqs: Faq[];
  /** Guides to read next, shown under the questions. */
  reads?: { key: RouteKey; label: string }[];
  related: { title: string };
  close: { title: string; body: string };
};

export const FEATURE_ICONS: Record<FeatureKey, "feather" | "book" | "diya" | "lotus"> = {
  krishnaAi: "feather",
  gita: "book",
  sadhana: "diya",
  meditation: "lotus",
};

export const FEATURES: Record<FeatureKey, Record<Locale, FeatureCopy>> = {
  krishnaAi: {
    en: {
      eyebrow: "Krishna AI",
      title: "Talk to Krishna about anything on your mind",
      lede: "Krishna AI is a voice in the DivineSarathi app that you can talk to like a wise friend, by voice or text, in English or Hindi. He listens, answers with stories and verses from the Bhagavad Gita, and asks what is really on your heart.",
      hero: { src: "/images/app/krishna-greet-en.webp", alt: "Krishna AI greeting you in the app: Namaste, would you like a story, a teaching, or just to talk?" },
      points: [
        { title: "Speak or chat", body: "Tap and talk, and Krishna answers out loud. Somewhere quiet? Chat with Krishna by text instead." },
        { title: "English or Hindi", body: "Speak in the language you think in. Change it any time in Profile." },
        { title: "Answers from the Gita", body: "Krishna draws on the Gita and stories from the Mahabharata and Puranas, in plain words." },
        { title: "He asks back", body: "Instead of a lecture, a question, so you can think it through yourself." },
      ],
      detail: {
        title: "A real conversation, not a search box",
        body: "Say what happened today. Krishna might take a breath with you first, share a line Arjuna once heard on the battlefield, and then ask what feels heaviest. You stay in charge of what you take from it.",
        listTitle: "Things people ask Krishna",
        list: [
          "Is my future already fixed, or can I change it?",
          "Will I pass my exam? I can't stop worrying.",
          "I don't like my job, but I'm scared to leave. What should I do?",
          "My family wants me to get married and I'm not ready.",
          "How do I stop comparing my life to everyone else's?",
          "What does Bhagavad Gita 2.47 mean for me?",
        ],
        src: "/images/app/krishna-chat-exams.webp",
        alt: "A devotee writes that exams are next week, and Krishna answers with a breath, Gita 2.47 and a question back",
      },
      note: {
        text: "Krishna AI is an AI inspired by Krishna's teachings. It is not Krishna, a guru or a doctor. It doesn't make predictions either: ask “will I pass?” and Krishna helps you prepare and steady your mind instead.",
        link: { key: "howItWorks", label: "How Krishna AI works" },
      },
      steps: {
        title: "How a conversation goes",
        items: [
          { title: "Open Krishna", body: "Tap Krishna in the app. He greets you and asks if you would like a story, a teaching or just to talk." },
          { title: "Say what is on your mind", body: "Speak or type, in English or Hindi. There is no right way to begin." },
          { title: "Hear an answer from the Gita", body: "Krishna answers in plain words, often with a verse such as Gita 2.47, and a question back to you." },
          { title: "Come back any time", body: "Your conversation is kept as text, so next time you can pick up where you left off." },
        ],
      },
      faqs: [
        { id: "krishna-ai-free", q: "Is Krishna AI free?", a: "Yes. The app is free to download, and text chat with Krishna is free for everyone." },
        { id: "krishna-ai-chat", q: "Can I chat with Krishna AI by text?", a: "Yes. Krishna AI chat works like any chat: type what is on your mind, in English or Hindi, and Krishna writes back with the Gita's wisdom and a question for you. Text chat is free, and you can switch to voice any time." },
        { id: "krishna-ai-krishan", q: "Is Krishan AI the same as Krishna AI?", a: "Yes. Many people say and spell the name as Krishan, so you may see it written as Krishan AI. In the DivineSarathi app it is called Krishna AI." },
        { id: "krishna-ai-hindi", q: "Can I talk to Krishna AI in Hindi?", a: "Yes. Krishna AI speaks English and Hindi. Choose your language in the app and change it any time in Profile." },
        { id: "krishna-ai-real", q: "Is Krishna AI really Krishna?", a: "No. It is an AI inspired by Krishna and grounded in the Bhagavad Gita. It does not replace scripture, tradition or your teachers." },
        { id: "krishna-ai-private", q: "Are my conversations with Krishna AI private?", a: "Yes. We don't save audio of your voice. We keep a written transcript so the conversation can continue, never share it publicly or sell it, and delete it when you delete your account." },
        { id: "krishna-ai-ask", q: "How do I ask Krishna a question?", a: "Open the DivineSarathi app, tap Krishna and ask by voice or type it, in English or Hindi. You can ask about your day, a decision, a worry or any verse of the Gita." },
        { id: "krishna-ai-god", q: "Can I talk to God in this app?", a: "Not literally. Krishna AI is an AI that speaks in Krishna's voice, not God or Krishna. Many people come to it wanting to talk to God about what is on their mind. It listens and answers with the Gita's teachings, and it does not replace prayer, the temple or your teachers." },
        { id: "krishna-ai-gpt", q: "Is Krishna AI a Krishna GPT?", a: "If you are looking for a Krishna GPT, somewhere to ask questions and hear answers in Krishna's voice, Krishna AI is DivineSarathi's version of that. It is grounded in the Bhagavad Gita and says plainly that it is an AI." },
      ],
      reads: [{ key: "gitaAi", label: "Gita AI: ask the Bhagavad Gita" }],
      related: { title: "More in the app" },
      close: { title: "Whatever is on your mind, Krishna is listening.", body: `${FREE.en.on}, in English and Hindi.` },
    },
    hi: {
      eyebrow: "कृष्ण AI",
      title: "मन में जो भी हो, कृष्ण से बात कीजिए",
      lede: "कृष्ण AI, DivineSarathi ऐप में एक आवाज़ है जिससे आप एक समझदार दोस्त की तरह बात कर सकते हैं, आवाज़ में या लिखकर, हिंदी या अंग्रेज़ी में। वे सुनते हैं, भगवद गीता की कथाओं और श्लोकों से जवाब देते हैं, और पूछते हैं कि आपके मन में असल में क्या है।",
      hero: { src: "/images/app/krishna-greet-hi.webp", alt: "ऐप में कृष्ण AI हिंदी में नमस्ते कहकर पूछते हैं कि आप कहानी सुनना चाहेंगे, कोई सीख, या बस बात करना" },
      points: [
        { title: "बोलिए या लिखिए", body: "टैप करके बोलिए, कृष्ण आवाज़ में जवाब देते हैं। कहीं शांति चाहिए? लिखकर पूछिए।" },
        { title: "हिंदी या अंग्रेज़ी", body: "जिस भाषा में आप सोचते हैं, उसी में बोलिए। Profile में कभी भी बदलिए।" },
        { title: "गीता से जवाब", body: "कृष्ण गीता और महाभारत व पुराणों की कथाओं से, सरल शब्दों में जवाब देते हैं।" },
        { title: "वे भी पूछते हैं", body: "उपदेश की जगह एक सवाल, ताकि आप ख़ुद सोच सकें।" },
      ],
      detail: {
        title: "सच्ची बातचीत, कोई सर्च बॉक्स नहीं",
        body: "बताइए आज क्या हुआ। कृष्ण शायद पहले आपके साथ एक गहरी साँस लें, फिर वह पंक्ति सुनाएँ जो कभी अर्जुन ने रणभूमि में सुनी थी, और फिर पूछें कि सबसे भारी क्या लग रहा है। आप उसमें से क्या लेते हैं, यह आप तय करते हैं।",
        listTitle: "लोग कृष्ण से क्या पूछते हैं",
        list: [
          "क्या मेरा भविष्य पहले से लिखा है, या इसे बदला जा सकता है?",
          "क्या परीक्षा पास हो जाएगी? चिंता रुक नहीं रही।",
          "नौकरी पसंद नहीं, पर छोड़ने से डर लगता है। क्या करूँ?",
          "घरवाले शादी के लिए कह रहे हैं, पर मन अभी तैयार नहीं।",
          "दूसरों से अपनी तुलना करना कैसे बंद करूँ?",
          "भगवद गीता 2.47 का मेरे लिए क्या अर्थ है?",
        ],
        src: "/images/app/krishna-chat-exams.webp",
        alt: "कोई लिखता है कि अगले हफ़्ते परीक्षा है, और कृष्ण एक साँस, गीता 2.47 और एक सवाल के साथ जवाब देते हैं",
      },
      note: {
        text: "कृष्ण AI, कृष्ण की सीख से प्रेरित एक AI है। ये कृष्ण नहीं हैं, न कोई गुरु या डॉक्टर। यह भविष्यवाणी भी नहीं करता: “क्या परीक्षा पास हो जाएगी?” पूछें, तो कृष्ण तैयारी करने और मन को स्थिर रखने में मदद करते हैं।",
        link: { key: "howItWorks", label: "कृष्ण AI कैसे काम करता है" },
      },
      steps: {
        title: "बातचीत कैसे होती है",
        items: [
          { title: "कृष्ण को खोलिए", body: "ऐप में कृष्ण पर टैप कीजिए। वे नमस्ते कहकर पूछते हैं कि आप कथा सुनना चाहेंगे, कोई सीख, या बस बात करना।" },
          { title: "मन की बात कहिए", body: "बोलिए या लिखिए, हिंदी या अंग्रेज़ी में। शुरू करने का कोई सही-ग़लत तरीका नहीं।" },
          { title: "गीता से जवाब सुनिए", body: "कृष्ण सरल शब्दों में जवाब देते हैं, अक्सर गीता 2.47 जैसे किसी श्लोक और एक सवाल के साथ।" },
          { title: "कभी भी लौटिए", body: "बातचीत लिखित रूप में रहती है, इसलिए अगली बार वहीं से शुरू कर सकते हैं।" },
        ],
      },
      faqs: [
        { id: "krishna-ai-free", q: "क्या कृष्ण AI मुफ़्त है?", a: "हाँ। ऐप डाउनलोड करना मुफ़्त है, और कृष्ण से टेक्स्ट चैट सबके लिए मुफ़्त है।" },
        { id: "krishna-ai-hindi", q: "क्या कृष्ण AI से हिंदी में बात कर सकते हैं?", a: "हाँ। कृष्ण AI हिंदी और अंग्रेज़ी बोलते हैं। ऐप में अपनी भाषा चुनें और Profile में कभी भी बदलें।" },
        { id: "krishna-ai-real", q: "क्या कृष्ण AI सच में कृष्ण हैं?", a: "नहीं। यह कृष्ण से प्रेरित और भगवद गीता पर आधारित एक AI है। यह शास्त्र, परंपरा या आपके गुरुओं की जगह नहीं लेता।" },
        { id: "krishna-ai-private", q: "क्या कृष्ण AI से मेरी बातचीत निजी रहती है?", a: "हाँ। हम आपकी आवाज़ की रिकॉर्डिंग सेव नहीं करते। बातचीत आगे बढ़ सके, इसलिए लिखित रूप रखते हैं, उसे न सार्वजनिक करते हैं न बेचते हैं, और अकाउंट डिलीट करने पर मिटा देते हैं।" },
        { id: "krishna-ai-ask", q: "कृष्ण से सवाल कैसे पूछें?", a: "DivineSarathi ऐप खोलिए, कृष्ण पर टैप कीजिए और बोलकर या लिखकर पूछिए, हिंदी या अंग्रेज़ी में। अपने दिन, किसी फ़ैसले, किसी चिंता या गीता के किसी भी श्लोक के बारे में पूछ सकते हैं।" },
        { id: "krishna-ai-god", q: "क्या इस ऐप में भगवान से बात होती है?", a: "सचमुच नहीं। कृष्ण AI एक AI है जो कृष्ण की आवाज़ में बोलता है, यह भगवान या कृष्ण नहीं है। बहुत लोग मन की बात भगवान से कहना चाहते हैं, और यहाँ आते हैं। यह सुनता है और गीता की सीख से जवाब देता है, पर प्रार्थना, मंदिर या आपके गुरुओं की जगह नहीं लेता।" },
      ],
      reads: [
        { key: "seBaat", label: "कृष्ण से बात कैसे करें" },
        { key: "gitaAi", label: "गीता AI: गीता से पूछिए" },
      ],
      related: { title: "ऐप में और भी" },
      close: { title: "मन में जो भी हो, कृष्ण सुन रहे हैं।", body: `${FREE.hi.on}, हिंदी और अंग्रेज़ी में।` },
    },
  },

  gita: {
    en: {
      eyebrow: "Bhagavad Gita",
      title: "The Bhagavad Gita, verse by verse, with meaning",
      lede: "The DivineSarathi app takes you through all 18 chapters and 700 shlokas of the Bhagavad Gita. Hear each verse recited in Sanskrit, read it in Devanagari, then Krishna explains what it means for your life today.",
      hero: { src: "/images/app/gita-verse.webp", alt: "Bhagavad Gita 2.47 on screen in Devanagari, with Krishna explaining it in plain words" },
      points: [
        { title: "All 700 shlokas", body: "Every chapter, from Arjuna Vishada Yoga to Moksha Sannyasa Yoga, in order." },
        { title: "Sanskrit, then meaning", body: "Each shloka recited and shown in Devanagari, then explained in plain words." },
        { title: "Two a day", body: "A gentle pace: two shlokas a day as part of your Daily Sadhana." },
        { title: "Gita for Daily Life", body: "Short lessons that take a teaching and set it beside an ordinary day." },
      ],
      detail: {
        title: "Pick up exactly where you left off",
        body: "Your journey shows how many chapters you have finished and how many shlokas you have heard. Open the Gita tab and the next verse is waiting.",
        listTitle: "What each verse gives you",
        list: [
          "The shloka in Devanagari, recited in Sanskrit",
          "Its plain meaning and the moment in the story",
          "What it can mean in your life today",
        ],
        src: "/images/app/gita-list.webp",
        alt: "Your Gita journey: chapters complete, shlokas heard, and the list of 18 chapters",
      },
      note: {
        text: "Found a meaning that feels wrong? Tell us and we will check it against the text.",
        link: { key: "sources", label: "Our sources" },
      },
      steps: {
        title: "How a verse goes in the app",
        items: [
          { title: "Open the Gita tab", body: "Your journey shows the chapters you have finished and the shlokas you have heard, with the next verse ready." },
          { title: "Listen to the shloka", body: "Hear it recited in Sanskrit and follow along in Devanagari or in transliteration." },
          { title: "Read what it means", body: "A literal meaning, the moment in the story, and what it can mean in your day." },
          { title: "Ask about it", body: "Still wondering? Ask Krishna AI what the verse means for you, in English or Hindi." },
        ],
      },
      faqs: [
        { id: "gita-verses", q: "How many chapters and verses does the Bhagavad Gita have?", a: "The Bhagavad Gita has 18 chapters and 700 verses (shlokas). The DivineSarathi app covers all of them, one verse at a time." },
        { id: "gita-sanskrit", q: "Do I need to know Sanskrit?", a: "No. Each shloka is recited in Sanskrit and shown in Devanagari, then explained in plain English or Hindi." },
        { id: "gita-free", q: "Is the Bhagavad Gita in the app free?", a: "Yes. All 18 chapters are free for everyone." },
        { id: "gita-hindi", q: "Can I learn the Gita in Hindi?", a: "Yes. Set the app to Hindi and Krishna explains each verse in Hindi." },
        { id: "gita-transliteration", q: "I can't read Devanagari. Can I still follow the Sanskrit?", a: "Yes. Each shloka also comes with a transliteration in the Roman alphabet, so you can say it along with the recitation." },
        { id: "gita-gpt", q: "Is there a Gita GPT in the app?", a: "If you mean a way to ask the Gita a question and get an answer back, yes: Krishna AI answers from the Bhagavad Gita, by voice or text, in English or Hindi. See Gita AI for how it works." },
      ],
      reads: [
        { key: "gitaAi", label: "Gita AI: ask the Bhagavad Gita" },
        { key: "chooseGitaApp", label: "How to choose a Gita app" },
      ],
      related: { title: "More in the app" },
      close: { title: "Two shlokas a day. All 700 in time.", body: `${FREE.en.on}, in English and Hindi.` },
    },
    hi: {
      eyebrow: "भगवद गीता",
      title: "भगवद गीता, श्लोक-दर-श्लोक, अर्थ के साथ",
      lede: "DivineSarathi ऐप आपको भगवद गीता के सभी 18 अध्याय और 700 श्लोकों से गुज़ारता है। हर श्लोक संस्कृत में सुनिए, देवनागरी में पढ़िए, फिर कृष्ण समझाते हैं कि आज आपकी ज़िंदगी में उसका क्या अर्थ है।",
      hero: { src: "/images/app/gita-verse.webp", alt: "स्क्रीन पर देवनागरी में भगवद गीता 2.47, और कृष्ण सरल शब्दों में अर्थ समझाते हुए" },
      points: [
        { title: "सभी 700 श्लोक", body: "हर अध्याय, अर्जुन विषाद योग से मोक्ष संन्यास योग तक, क्रम से।" },
        { title: "पहले संस्कृत, फिर अर्थ", body: "हर श्लोक का पाठ और देवनागरी में पाठ्य, फिर सरल शब्दों में अर्थ।" },
        { title: "रोज़ दो श्लोक", body: "धीमी, सहज गति: दैनिक साधना में रोज़ दो श्लोक।" },
        { title: "रोज़ की ज़िंदगी के लिए गीता", body: "छोटे पाठ जो गीता की एक सीख को आम दिन के साथ रखते हैं।" },
      ],
      detail: {
        title: "जहाँ छोड़ा था, वहीं से शुरू करें",
        body: "आपकी यात्रा दिखाती है कि कितने अध्याय पूरे हुए और कितने श्लोक सुने। गीता टैब खोलिए, अगला श्लोक आपका इंतज़ार कर रहा है।",
        listTitle: "हर श्लोक में आपको मिलता है",
        list: [
          "देवनागरी में श्लोक और उसका संस्कृत पाठ",
          "उसका सीधा अर्थ और कथा में वह पल",
          "आज आपकी ज़िंदगी में उसका क्या अर्थ हो सकता है",
        ],
        src: "/images/app/gita-list.webp",
        alt: "आपकी गीता यात्रा: पूरे हुए अध्याय, सुने गए श्लोक, और 18 अध्यायों की सूची",
      },
      note: {
        text: "किसी श्लोक का अर्थ ग़लत लगे? हमें बताइए, हम मूल पाठ से मिलाकर जाँचेंगे।",
        link: { key: "sources", label: "हमारे स्रोत" },
      },
      steps: {
        title: "ऐप में एक श्लोक कैसे चलता है",
        items: [
          { title: "गीता टैब खोलिए", body: "आपकी यात्रा दिखाती है कि कितने अध्याय पूरे हुए और कितने श्लोक सुने, और अगला श्लोक तैयार रहता है।" },
          { title: "श्लोक सुनिए", body: "संस्कृत में पाठ सुनिए, और देवनागरी या रोमन लिपि में साथ-साथ पढ़िए।" },
          { title: "अर्थ पढ़िए", body: "शाब्दिक अर्थ, कथा में वह पल, और आपके दिन के लिए उसका मतलब।" },
          { title: "उसके बारे में पूछिए", body: "मन में सवाल रह गया? कृष्ण AI से पूछिए कि इस श्लोक का आपके लिए क्या अर्थ है।" },
        ],
      },
      faqs: [
        { id: "gita-verses", q: "भगवद गीता में कितने अध्याय और श्लोक हैं?", a: "भगवद गीता में 18 अध्याय और 700 श्लोक हैं। DivineSarathi ऐप इन सबको एक-एक श्लोक करके सिखाता है।" },
        { id: "gita-sanskrit", q: "क्या संस्कृत आना ज़रूरी है?", a: "नहीं। हर श्लोक संस्कृत में सुनाया और देवनागरी में दिखाया जाता है, फिर सरल हिंदी या अंग्रेज़ी में समझाया जाता है।" },
        { id: "gita-free", q: "क्या ऐप में भगवद गीता मुफ़्त है?", a: "हाँ। सभी 18 अध्याय सबके लिए मुफ़्त हैं।" },
        { id: "gita-hindi", q: "क्या गीता हिंदी में सीख सकते हैं?", a: "हाँ। ऐप की भाषा हिंदी कीजिए, कृष्ण हर श्लोक हिंदी में समझाएँगे।" },
        { id: "gita-gpt", q: "क्या ऐप में Gita GPT जैसा कुछ है?", a: "अगर आपका मतलब गीता से सवाल पूछकर जवाब पाने से है, तो हाँ: कृष्ण AI भगवद गीता से जवाब देते हैं, बोलकर या लिखकर, हिंदी या अंग्रेज़ी में।" },
      ],
      reads: [{ key: "gitaAi", label: "गीता AI: गीता से पूछिए" }],
      related: { title: "ऐप में और भी" },
      close: { title: "रोज़ दो श्लोक। समय के साथ सभी 700।", body: `${FREE.hi.on}, हिंदी और अंग्रेज़ी में।` },
    },
  },

  sadhana: {
    en: {
      eyebrow: "Daily Sadhana",
      title: "A sacred story every morning, and a bead on your mala",
      lede: "Daily Sadhana in the DivineSarathi app is four small practices a day: today's story in Daily Puja, two shlokas of the Gita, a talk with Krishna and a few minutes of meditation. Keep any one and the day is yours.",
      hero: { src: "/images/app/home.webp", alt: "The app's home screen: today's story, The Cobbler and the Brahmana, with a Play today's story button" },
      points: [
        { title: "Daily Puja comes first", body: "A new story each day from the Mahabharata, the Ramayana and the Puranas, told simply." },
        { title: "A few minutes", body: "Short enough for your morning chai, deep enough to carry through the day." },
        { title: "Four steps", body: "Puja, Gita, Krishna and Meditation, in any order through the day." },
        { title: "Your mala", body: "Keep any one step and that night a bead threads onto your mala. The week shows as a string of beads, with no guilt." },
      ],
      detail: {
        title: "Four small practices that add up",
        body: "Today's Sadhana sits under the story on your home screen. Do them in any order through the day.",
        listTitle: "Today's Sadhana",
        list: [
          "Puja: listen to today's story",
          "Gita: two shlokas today",
          "Krishna: talk with Krishna for a minute",
          "Meditation: at least three minutes of stillness",
        ],
        src: "/images/app/sadhana.webp",
        alt: "Today's Sadhana: Puja, Gita, Krishna and Meditation, with a week of mala beads",
      },
      steps: {
        title: "A day of sadhana",
        items: [
          { title: "Morning: Daily Puja", body: "Play today's story while the chai brews. It takes a few minutes." },
          { title: "Any time: two shlokas", body: "Hear two verses of the Gita, recited and explained." },
          { title: "When something is on your mind: Krishna", body: "A minute of conversation with Krishna AI counts." },
          { title: "Before bed: Dhyana", body: "Three minutes of guided breathing, then the phone goes away." },
        ],
      },
      faqs: [
        { id: "puja-sadhana", q: "What is Daily Sadhana?", a: "Four small practices for the day: listen to today's story in Daily Puja, hear two Gita shlokas, talk with Krishna for a minute and meditate for at least three minutes. Keep any one and the day counts on your mala." },
        { id: "puja-what", q: "What is Daily Puja in DivineSarathi?", a: "The first step of Daily Sadhana: a short story from the Itihasas and Puranas each morning, told in a few minutes." },
        { id: "puja-free", q: "Is the daily story free?", a: "Yes. A new story is free for everyone every day." },
        { id: "puja-all-four", q: "Do I have to do all four every day?", a: "No. Keep any one step and the day counts. The other three are there when you have time." },
        { id: "puja-missed", q: "What if I miss a day?", a: "The week simply shows that day without a bead. There are no penalties, and tomorrow starts fresh." },
      ],
      related: { title: "More in the app" },
      close: { title: "Begin tomorrow with a story.", body: `${FREE.en.on}, in English and Hindi.` },
    },
    hi: {
      eyebrow: "दैनिक साधना",
      title: "हर सुबह एक पावन कथा, और माला में एक मनका",
      lede: "DivineSarathi ऐप में दैनिक साधना दिन के चार छोटे अभ्यास हैं: दैनिक पूजा में आज की कथा, गीता के दो श्लोक, कृष्ण से बात और कुछ मिनट का ध्यान। इनमें से एक भी कर लें, तो दिन आपका।",
      hero: { src: "/images/app/home.webp", alt: "ऐप की होम स्क्रीन: आज की कथा और कथा सुनने का बटन" },
      points: [
        { title: "पहले दैनिक पूजा", body: "महाभारत, रामायण और पुराणों से रोज़ एक नई कथा, सरल शब्दों में।" },
        { title: "कुछ ही मिनट", body: "सुबह की चाय जितनी छोटी, पूरे दिन साथ रहने जितनी गहरी।" },
        { title: "चार कदम", body: "पूजा, गीता, कृष्ण और ध्यान, दिन भर में किसी भी क्रम में।" },
        { title: "आपकी माला", body: "कोई एक कदम भी पूरा करें, तो रात को माला में एक मनका पिरोया जाता है। हफ़्ता मनकों की एक लड़ी की तरह दिखता है, बिना किसी अपराध-बोध के।" },
      ],
      detail: {
        title: "चार छोटे अभ्यास, जो मिलकर बड़े बनते हैं",
        body: "आज की साधना होम स्क्रीन पर कथा के ठीक नीचे है। दिन भर में किसी भी क्रम में कीजिए।",
        listTitle: "आज की साधना",
        list: [
          "पूजा: आज की कथा सुनिए",
          "गीता: आज दो श्लोक",
          "कृष्ण: एक मिनट कृष्ण से बात",
          "ध्यान: कम से कम तीन मिनट शांति",
        ],
        src: "/images/app/sadhana.webp",
        alt: "आज की साधना: पूजा, गीता, कृष्ण और ध्यान, साथ में हफ़्ते भर के माला के मनके",
      },
      steps: {
        title: "साधना का एक दिन",
        items: [
          { title: "सुबह: दैनिक पूजा", body: "चाय बनते-बनते आज की कथा सुनिए। बस कुछ मिनट।" },
          { title: "कभी भी: दो श्लोक", body: "गीता के दो श्लोक, पाठ और अर्थ के साथ।" },
          { title: "जब मन में कुछ हो: कृष्ण", body: "कृष्ण AI से एक मिनट की बात भी गिनी जाती है।" },
          { title: "सोने से पहले: ध्यान", body: "तीन मिनट का निर्देशित श्वास ध्यान, फिर फ़ोन एक तरफ़।" },
        ],
      },
      faqs: [
        { id: "puja-sadhana", q: "दैनिक साधना क्या है?", a: "दिन के लिए चार छोटे अभ्यास: दैनिक पूजा में आज की कथा सुनना, गीता के दो श्लोक, एक मिनट कृष्ण से बात और कम से कम तीन मिनट ध्यान। इनमें से एक भी करें, तो दिन माला में गिना जाता है।" },
        { id: "puja-what", q: "DivineSarathi में दैनिक पूजा क्या है?", a: "दैनिक साधना का पहला कदम: हर सुबह इतिहास और पुराणों की एक छोटी कथा, कुछ ही मिनटों में।" },
        { id: "puja-free", q: "क्या रोज़ की कथा मुफ़्त है?", a: "हाँ। हर दिन एक नई कथा सबके लिए मुफ़्त है।" },
        { id: "puja-all-four", q: "क्या रोज़ चारों करने ज़रूरी हैं?", a: "नहीं। कोई एक कदम भी करें, तो दिन गिना जाता है। बाक़ी तीन तब के लिए हैं जब समय हो।" },
        { id: "puja-missed", q: "अगर कोई दिन छूट जाए तो?", a: "हफ़्ते में बस उस दिन का मनका नहीं दिखता। कोई सज़ा नहीं, और कल नई शुरुआत है।" },
      ],
      related: { title: "ऐप में और भी" },
      close: { title: "कल की शुरुआत एक कथा से कीजिए।", body: `${FREE.hi.on}, हिंदी और अंग्रेज़ी में।` },
    },
  },

  meditation: {
    en: {
      eyebrow: "Dhyana · Meditation",
      title: "Guided breath meditation, a few minutes at a time",
      lede: "Dhyana, the Meditation tab in the DivineSarathi app, is guided breath meditation to calm, reset and focus the mind. Choose a practice and a length from 5 to 20 minutes, or keep it open, and follow the breath on screen.",
      hero: { src: "/images/app/dhyana-breath.webp", alt: "A Dhyana session guiding a long breath out, over a calm sea" },
      points: [
        { title: "Follow the breath", body: "A circle on screen guides each inhale and exhale, so you never have to count." },
        { title: "Choose your length", body: "5, 10, 15 or 20 minutes, or an open session that ends when you do." },
        { title: "Practices with a purpose", body: "Calm, reset or focus. Extended Exhale, for example, breathes in for four and out for six." },
        { title: "Part of your sadhana", body: "Three minutes counts toward today's bead on your mala." },
      ],
      detail: {
        title: "Start in one tap",
        body: "Pick a practice, read one line about what it does, set a length and begin. The screen stays calm and nothing asks for your attention.",
        listTitle: "Inside a practice",
        list: [
          "A short note on what the practice is for",
          "Inhale and exhale timings shown before you start",
          "A session length you choose",
          "A gentle guide on screen as you breathe",
        ],
        src: "/images/app/dhyana-setup.webp",
        alt: "Setting up the Extended Exhale practice: inhale 4 seconds, exhale 6 seconds, session length 10 minutes",
      },
      steps: {
        title: "Your first session",
        items: [
          { title: "Find a quiet few minutes", body: "Somewhere you won't be disturbed until the session ends." },
          { title: "Pick a practice", body: "Calm, reset or focus. Each one says in a line what it is for." },
          { title: "Set a length", body: "5, 10, 15 or 20 minutes, or an open session that ends when you do." },
          { title: "Follow the breath", body: "Breathe in and out with the guide on screen. When it ends, take one more slow breath before you go on." },
        ],
      },
      faqs: [
        { id: "dhyana-what", q: "What is Dhyana in DivineSarathi?", a: "Dhyana is the Meditation tab in the app: guided breath meditation. Choose a practice and a length, then follow the breath on screen." },
        { id: "dhyana-length", q: "How long is a session?", a: "You choose 5, 10, 15 or 20 minutes, or an open session." },
        { id: "dhyana-free", q: "Is meditation free?", a: "Yes. Dhyana is free for everyone." },
        { id: "dhyana-beginner", q: "Do I need any experience?", a: "No. Each practice shows its breathing timings before you start, and the screen guides every breath, so you can begin today." },
        { id: "dhyana-sadhana", q: "Does meditation count toward Daily Sadhana?", a: "Yes. Three minutes or more counts toward today's bead on your mala." },
      ],
      related: { title: "More in the app" },
      close: { title: "Three quiet minutes is enough to begin.", body: `${FREE.en.on}, in English and Hindi.` },
    },
    hi: {
      eyebrow: "ध्यान · Dhyan",
      title: "निर्देशित श्वास ध्यान, कुछ मिनट रोज़",
      lede: "DivineSarathi ऐप में ध्यान, मन को शांत करने, फिर से संभलने और एकाग्र होने के लिए निर्देशित श्वास ध्यान है। कोई अभ्यास चुनिए, 5 से 20 मिनट या खुला समय, और स्क्रीन पर साँस के साथ चलिए।",
      hero: { src: "/images/app/dhyana-breath.webp", alt: "ध्यान का एक सत्र, शांत समुद्र के ऊपर लंबी साँस छोड़ने का मार्गदर्शन" },
      points: [
        { title: "साँस के साथ चलिए", body: "स्क्रीन पर एक घेरा हर साँस लेने और छोड़ने में साथ देता है, गिनने की ज़रूरत नहीं।" },
        { title: "समय आप चुनिए", body: "5, 10, 15 या 20 मिनट, या खुला सत्र जो आपके रुकने पर ख़त्म हो।" },
        { title: "हर अभ्यास का एक मक़सद", body: "शांति, नई शुरुआत या एकाग्रता। जैसे Extended Exhale में चार तक साँस लें, छह तक छोड़ें।" },
        { title: "आपकी साधना का हिस्सा", body: "तीन मिनट का ध्यान आज की माला के मनके में गिना जाता है।" },
      ],
      detail: {
        title: "एक टैप में शुरू",
        body: "अभ्यास चुनिए, उसके बारे में एक पंक्ति पढ़िए, समय तय कीजिए और शुरू कीजिए। स्क्रीन शांत रहती है, कुछ भी आपका ध्यान नहीं खींचता।",
        listTitle: "एक अभ्यास के अंदर",
        list: [
          "अभ्यास किस लिए है, इस पर छोटी-सी बात",
          "शुरू करने से पहले साँस लेने और छोड़ने का समय",
          "आपका चुना हुआ सत्र का समय",
          "साँस लेते समय स्क्रीन पर कोमल मार्गदर्शन",
        ],
        src: "/images/app/dhyana-setup.webp",
        alt: "Extended Exhale अभ्यास की तैयारी: 4 सेकंड साँस लें, 6 सेकंड छोड़ें, सत्र 10 मिनट",
      },
      steps: {
        title: "आपका पहला सत्र",
        items: [
          { title: "कुछ शांत मिनट ढूँढिए", body: "ऐसी जगह जहाँ सत्र ख़त्म होने तक कोई न टोके।" },
          { title: "अभ्यास चुनिए", body: "शांति, नई शुरुआत या एकाग्रता। हर अभ्यास एक पंक्ति में बताता है कि वह किस लिए है।" },
          { title: "समय तय कीजिए", body: "5, 10, 15 या 20 मिनट, या खुला सत्र जो आपके रुकने पर ख़त्म हो।" },
          { title: "साँस के साथ चलिए", body: "स्क्रीन पर मार्गदर्शन के साथ साँस लीजिए और छोड़िए। ख़त्म होने पर आगे बढ़ने से पहले एक और धीमी साँस लीजिए।" },
        ],
      },
      faqs: [
        { id: "dhyana-what", q: "DivineSarathi में ध्यान क्या है?", a: "ऐप में निर्देशित श्वास ध्यान। अभ्यास और समय चुनिए, फिर स्क्रीन पर साँस के साथ चलिए।" },
        { id: "dhyana-length", q: "एक सत्र कितना लंबा होता है?", a: "आप 5, 10, 15 या 20 मिनट चुन सकते हैं, या खुला सत्र।" },
        { id: "dhyana-free", q: "क्या ध्यान मुफ़्त है?", a: "हाँ। ध्यान सबके लिए मुफ़्त है।" },
        { id: "dhyana-app", q: "क्या यह ध्यान (Dhyan) ऐप है?", a: "हाँ। DivineSarathi ऐप में ध्यान (Dhyan) का अपना टैब है, iPhone और Android दोनों पर। कोई अभ्यास चुनिए, समय तय कीजिए और स्क्रीन पर साँस के साथ चलिए।" },
        { id: "dhyana-beginner", q: "क्या पहले से अनुभव चाहिए?", a: "नहीं। हर अभ्यास शुरू होने से पहले साँस का समय बताता है, और स्क्रीन हर साँस में साथ देती है, इसलिए आज ही शुरू कर सकते हैं।" },
        { id: "dhyana-sadhana", q: "क्या ध्यान दैनिक साधना में गिना जाता है?", a: "हाँ। तीन मिनट या उससे ज़्यादा ध्यान आज की माला के मनके में गिना जाता है।" },
      ],
      related: { title: "ऐप में और भी" },
      close: { title: "शुरू करने के लिए तीन शांत मिनट काफ़ी हैं।", body: `${FREE.hi.on}, हिंदी और अंग्रेज़ी में।` },
    },
  },
};
