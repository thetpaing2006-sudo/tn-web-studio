import { useEffect, useState, type FormEvent } from "react";
import { useTheme } from "@/contexts/ThemeContext";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Code2,
  Globe2,
  Layers3,
  Menu,
  Moon,
  Palette,
  Send,
  ShieldCheck,
  Sparkles,
  Sun,
  X,
} from "lucide-react";

type Locale = "en" | "my";
type SubmitState = "idle" | "sending" | "success" | "local" | "error";

const copy = {
  en: {
    studio: "Independent web studio · English + Burmese",
    navWork: "Selected work",
    navServices: "What we do",
    navContact: "Let’s talk",
    availability: "Custom websites & web apps · Made with care",
    studioTag: "T/N · DESIGN & DIGITAL",
    stampCaption: "Design and development\nwith a little extra care.",
    themeToLight: "Switch to light mode",
    themeToDark: "Switch to dark mode",
    openMenu: "Open navigation",
    closeMenu: "Close navigation",
    mobileNav: "Site navigation",
    scrollLabel: "SCROLL TO EXPLORE ↓",
    conceptByLine: "CONCEPTS BY T&N · 2026",
    projectIndex: "T/N · PROJECT INQUIRY ↘",
    removeSelected: "Remove selected concept",
    heroEyebrow: "A little studio for big ideas",
    heroLine1: "Thoughtful websites.",
    heroLine2: "Made around you.",
    heroText: "We design and build delightful digital experiences for ambitious people, growing businesses, and ideas ready to go places.",
    primaryCta: "Tell us what you’re imagining",
    explore: "Explore the studio",
    heroNote: "Made with intention, from the first sketch to launch day.",
    heroStamp: "GOOD IDEAS\nDESERVE A\nGOOD HOME.",
    kickerWork: "A few places to begin",
    workHeading: "Good ideas,\nbeautifully online.",
    workIntro: "A starting point, not a cookie cutter. Pick a direction you like; we’ll make it yours.",
    preview: "Explore the concept",
    startHere: "Start with this →",
    concepts: [
      { tag: "HOSPITALITY · STORYTELLING", name: "The Sunday Table", desc: "A sunlit home for good food, slow mornings, and the people who gather around them.", label: "Food & hospitality" },
      { tag: "CREATIVE · PORTFOLIO", name: "Morrow Objects", desc: "An expressive portfolio for makers who like their work to do the talking.", label: "Creative portfolio" },
      { tag: "COMMERCE · EVERYDAY", name: "Little Rituals", desc: "A calm, considered storefront for the things that make everyday feel special.", label: "Online shop" },
      { tag: "PRODUCT · WEB APP", name: "Fieldnotes", desc: "A clear, calm workspace for small teams to see what's moving, share updates, and keep projects on track.", label: "Web app dashboard" },
    ],
    servicesKicker: "Small studio, full-stack thinking",
    servicesHeading: "From first hello\nto the live link.",
    serviceIntro: "No off-the-shelf answers. Just the right amount of design, code, and care for what you’re building.",
    services: [
      { title: "Websites, made personal", body: "A distinct, responsive website that feels like you—and gives people a clear next step.", chips: "Brand & business sites · Landing pages · Portfolio" },
      { title: "Web apps, made useful", body: "Thoughtful online tools and experiences built for the way your customers and team really work.", chips: "Dashboards · Booking & workflows · Custom features" },
      { title: "Commerce, made simpler", body: "A seamless shop experience that helps your products find their people.", chips: "Online storefronts · Payments · Catalogues" },
      { title: "A good partner, long-term", body: "Launch is only the beginning. We can stay close for updates, improvements, and whatever comes next.", chips: "Content updates · Performance · Ongoing care" },
    ],
    processEyebrow: "A clear path, a good conversation",
    processHeading: "How we get\nfrom idea to done.",
    steps: [
      { n: "01", title: "Tell us the idea", body: "What’s the dream? What’s getting in the way? A quick conversation is a lovely place to begin." },
      { n: "02", title: "Find the right shape", body: "We’ll get clear on who it’s for, what it needs to do, and what the best next step looks like." },
      { n: "03", title: "Make it real", body: "We design, build, test, and refine together—then help you open the doors." },
    ],
    formEyebrow: "The start of something good",
    formHeading: "Let’s make room\nfor your idea.",
    formText: "A few details help us give you a useful first reply. Don’t have it all figured out? That’s completely fine.",
    replyNote: "Every good project starts with a conversation. No pressure, ever.",
    name: "Your name",
    namePlaceholder: "What should we call you?",
    email: "Email address",
    emailPlaceholder: "you@example.com",
    phone: "Phone / Viber (optional)",
    phonePlaceholder: "+95 …",
    projectType: "What are you dreaming up?",
    chooseType: "Choose the closest match",
    typeWebsite: "A website",
    typeApp: "A web app",
    typeShop: "An online shop",
    typeRefresh: "A refresh or redesign",
    typeNotSure: "Not sure yet",
    checklistTitle: "What might it need? Choose all that fit.",
    checklist: ["A custom design & responsive pages", "Burmese and English language support", "Online booking or enquiry flow", "Products, cart, and online payments", "Content management (update it myself)", "Member accounts or a dashboard", "Connection to another tool or API", "File / image uploads and storage", "Support after launch"],
    budget: "Approximate budget (optional)",
    budgetPlaceholder: "Choose a range",
    budgets: ["Under $500", "$500–$1,500", "$1,500–$3,000", "$3,000+", "Let’s discuss"],
    timeline: "Ideal timing (optional)",
    timelinePlaceholder: "Choose one",
    timelines: ["As soon as possible", "Within 1–2 months", "In 3–6 months", "Just exploring"],
    message: "Anything else we should know?",
    messagePlaceholder: "A little about the idea, your audience, or what success looks like…",
    consent: "It’s okay for T&N Web Studio to contact me about this project.",
    submit: "Send my project note",
    sending: "Sending your note…",
    privacy: "Your details are used only to reply to this enquiry.",
    sentTitle: "Your idea is on its way.",
    sentText: "Thank you for sharing your idea. Your note has been recorded in the studio’s project inbox.",
    localTitle: "Your draft is saved on this device.",
    localText: "We couldn’t reach the inquiry service, so only a draft was saved on this device. The studio has not received it. Please try again once the service is available.",
    errorText: "We couldn’t send this just now. Please try again, or check your connection.",
    startAnother: "Send another note",
    footerLine: "Good things are made together.",
    footerLocation: "Made with care · For people with ideas.",
    backTop: "Back to top",
    selectedTemplate: "Starting point",
    templateNote: "Selected idea:",
  },
  my: {
    studio: "လွတ်လပ်သော ဝက်ဘ်စတူဒီယို · မြန်မာနှင့် အင်္ဂလိပ်ဘာသာ",
    navWork: "လက်ရာများ",
    navServices: "ဝန်ဆောင်မှုများ",
    navContact: "စကားပြောကြမယ်",
    availability: "စေတနာပါသော ဝက်ဘ်ဆိုက်နှင့် ဝက်ဘ်အက်ပ်များ",
    studioTag: "T/N · ဒီဇိုင်းနှင့် ဒစ်ဂျစ်တယ်",
    stampCaption: "စေတနာပါသော ဒီဇိုင်း\nနှင့် ဖွံ့ဖြိုးတည်ဆောက်မှု",
    themeToLight: "အလင်းရောင်ပုံစံသို့ ပြောင်းရန်",
    themeToDark: "အမှောင်ပုံစံသို့ ပြောင်းရန်",
    openMenu: "လမ်းညွှန်ဖွင့်ရန်",
    closeMenu: "လမ်းညွှန်ပိတ်ရန်",
    mobileNav: "ဝက်ဘ်ဆိုက် လမ်းညွှန်",
    scrollLabel: "အောက်သို့ ဆင်း၍ ကြည့်ရန် ↓",
    conceptByLine: "T&N ၏ ဖန်တီးမှုစိတ်ကူးများ · ၂၀၂၆",
    projectIndex: "T/N · ပရောဂျက်မေးမြန်းမှု ↘",
    removeSelected: "ရွေးထားသော စိတ်ကူးကို ဖယ်ရန်",
    heroEyebrow: "စိတ်ကူးကြီးတွေအတွက် စတူဒီယိုလေး",
    heroLine1: "စေတနာပါသော ဝက်ဘ်ဆိုက်များ။",
    heroLine2: "သင့်အတွက် ဖန်တီးထားသည်။",
    heroText: "ရည်မှန်းချက်ကြီးသူများ၊ တိုးတက်နေသော စီးပွားရေးလုပ်ငန်းများနှင့် ရှေ့ဆက်ဖို့ အသင့်ဖြစ်နေသော စိတ်ကူးများအတွက် ဆွဲဆောင်မှုရှိသည့် ဒစ်ဂျစ်တယ်အတွေ့အကြုံများကို ဒီဇိုင်းဆွဲတည်ဆောက်ပေးပါသည်။",
    primaryCta: "သင့်စိတ်ကူးကို ပြောပြပါ",
    explore: "စတူဒီယိုကို ကြည့်ရန်",
    heroNote: "ပထမဆုံး ပုံကြမ်းမှ စတင်မိတ်ဆက်သည့်နေ့အထိ ရည်ရွယ်ချက်ဖြင့် ဖန်တီးထားသည်။",
    heroStamp: "စိတ်ကူးကောင်းများ\nအတွက် အိမ်ကောင်း\nတစ်လုံးလိုသည်။",
    kickerWork: "စတင်လို့ရတဲ့ နေရာလေးတွေ",
    workHeading: "စိတ်ကူးကောင်းတွေကို\nလှပစွာ အွန်လိုင်းပေါ်မှာ။",
    workIntro: "အသင့်လုပ်ပြီးသား ပုံစံခွက် မဟုတ်ပါ။ နှစ်သက်ရာပုံစံကို ရွေးပါ၊ သင့်အတွက် သီးသန့် ပြင်ဆင်ဖန်တီးပေးပါမယ်။",
    preview: "စိတ်ကူးကို ကြည့်ရန်",
    startHere: "ဒီပုံစံနဲ့ စမယ် →",
    concepts: [
      { tag: "ဧည့်ဝတ်ကျေပွန်မှု · ဇာတ်ကြောင်း", name: "တနင်္ဂနွေ စားပွဲဝိုင်း", desc: "အရသာရှိသော အစားအစာ၊ အေးဆေးသော နံနက်ခင်းနှင့် အတူဆုံကြသူများအတွက် နွေးထွေးသော နေရာလေး။", label: "အစားအသောက်နှင့် ဧည့်ဝတ်ပြုမှု" },
      { tag: "ဖန်တီးမှု · လက်ရာပြပွဲ", name: "Morrow အရာဝတ္ထုများ", desc: "လက်ရာများကိုယ်တိုင် စကားပြောစေလိုသော ဖန်တီးသူများအတွက် ထူးခြားသော လက်ရာပြပွဲ။", label: "ဖန်တီးသူ လက်ရာပြပွဲ" },
      { tag: "အွန်လိုင်းရောင်းဝယ်မှု · နေ့စဉ်", name: "နေ့စဉ် ထုံးတမ်းလေးများ", desc: "နေ့စဉ်ဘဝကို ထူးခြားစေသော ပစ္စည်းလေးများအတွက် သပ်ရပ်စွာ စီစဉ်ထားသည့် အွန်လိုင်းဆိုင်။", label: "အွန်လိုင်းဆိုင်" },
      { tag: "ထုတ်ကုန် · ဝက်ဘ်အက်ပ်", name: "Fieldnotes လုပ်ငန်းခွင်", desc: "အဖွဲ့ငယ်များအတွက် ပရောဂျက်တိုးတက်မှုကို ကြည့်ရှု၊ အခြေအနေမျှဝေပြီး အလုပ်များ စနစ်တကျ ပြီးမြောက်စေမည့် Dashboard။", label: "ဝက်ဘ်အက်ပ် Dashboard" },
    ],
    servicesKicker: "စတူဒီယိုလေးပေမယ့် နည်းပညာပိုင်းစုံလင်စွာ စဉ်းစားသည်",
    servicesHeading: "ပထမဆုံး မိတ်ဆက်ချိန်ကနေ\nတကယ်အသုံးပြုချိန်အထိ။",
    serviceIntro: "အဆင်သင့်ပုံစံတွေနဲ့ အဖြေရှာတာမဟုတ်ပါဘူး။ သင့်လုပ်ငန်းအတွက် မှန်ကန်တဲ့ ဒီဇိုင်း၊ ကုဒ်နဲ့ ဂရုစိုက်မှုကို ပေါင်းစပ်ပေးပါမယ်။",
    services: [
      { title: "ကိုယ်ပိုင်ဟန်ရှိသော ဝက်ဘ်ဆိုက်", body: "သင့်အကြောင်း ဖော်ပြပေးပြီး လာရောက်သူတို့ကို ရှေ့တစ်ဆင့် လမ်းပြပေးမယ့် မိုဘိုင်းနဲ့လိုက်ဖက်သော ဝက်ဘ်ဆိုက်။", chips: "လုပ်ငန်းဝက်ဘ်ဆိုက် · မိတ်ဆက်စာမျက်နှာ · Portfolio" },
      { title: "အသုံးဝင်သော ဝက်ဘ်အက်ပ်", body: "သင့်ဖောက်သည်နဲ့ အဖွဲ့ တကယ်အလုပ်လုပ်ပုံနဲ့ ကိုက်ညီမယ့် အွန်လိုင်းကိရိယာနဲ့ အတွေ့အကြုံများ။", chips: "Dashboard · Booking နှင့် လုပ်ငန်းစဉ် · စိတ်ကြိုက်လုပ်ဆောင်ချက်" },
      { title: "လွယ်ကူသော အွန်လိုင်းအရောင်း", body: "သင့်ပစ္စည်းတွေကို ဝယ်ယူမယ့်သူတွေနဲ့ ချိတ်ဆက်ပေးတဲ့ ချောမွေ့သော အွန်လိုင်းဆိုင်။", chips: "အွန်လိုင်းဆိုင် · ငွေပေးချေမှု · ပစ္စည်းစာရင်း" },
      { title: "ရေရှည် အတူလက်တွဲဖော်", body: "စတင်မိတ်ဆက်တာက အစပါ။ ပြင်ဆင်ချက်များ၊ တိုးတက်အောင်လုပ်ဆောင်ချက်များနဲ့ ရှေ့ဆက်တာတွေမှာလည်း အတူရှိနေပါမယ်။", chips: "အကြောင်းအရာပြင်ဆင်မှု · စွမ်းဆောင်ရည် · ဆက်လက်ထိန်းသိမ်းမှု" },
    ],
    processEyebrow: "လမ်းကြောင်းရှင်းပြီး စကားပြောရတာ အဆင်ပြေစွာ",
    processHeading: "စိတ်ကူးမှ လက်တွေ့အထိ\nဘယ်လိုသွားမလဲ။",
    steps: [
      { n: "၀၁", title: "စိတ်ကူးကို ပြောပြပါ", body: "ဘာကို စိတ်ကူးထားပါသလဲ။ ဘာတွေက အခက်တွေ့စေပါသလဲ။ အရင်ဆုံး ပေါ့ပေါ့ပါးပါး စကားပြောကြည့်ရအောင်။" },
      { n: "၀၂", title: "အသင့်တော်ဆုံး ပုံစံရှာမယ်", body: "ဘယ်သူတွေအတွက်လဲ၊ ဘာတွေ လုပ်ပေးရမလဲ၊ နောက်တစ်ဆင့် ဘာဖြစ်မလဲဆိုတာ အတူရှင်းလင်းပါမယ်။" },
      { n: "၀၃", title: "လက်တွေ့အကောင်အထည်ဖော်မယ်", body: "အတူတကွ ဒီဇိုင်းဆွဲ၊ တည်ဆောက်၊ စမ်းသပ်၊ ပြင်ဆင်ပြီး စတင်အသုံးပြုနိုင်အောင် ကူညီပါမယ်။" },
    ],
    formEyebrow: "ကောင်းမွန်တဲ့ အစပြုခြင်း",
    formHeading: "သင့်စိတ်ကူးအတွက်\nနေရာဖန်တီးကြမယ်။",
    formText: "အသေးစိတ်အနည်းငယ် သိရရင် အသုံးဝင်တဲ့ အကြံပြုချက်နဲ့ ပြန်လည်ဆက်သွယ်နိုင်ပါမယ်။ အားလုံးသေချာ မသိသေးရင်လည်း ကိစ္စမရှိပါဘူး။",
    replyNote: "ပရောဂျက်ကောင်းတစ်ခုဆိုတာ စကားပြောခြင်းက စတင်ပါတယ်။ ဖိအားလုံးဝ မရှိပါဘူး။",
    name: "သင့်အမည်",
    namePlaceholder: "ဘယ်လို ခေါ်ရမလဲ?",
    email: "အီးမေးလ်လိပ်စာ",
    emailPlaceholder: "you@example.com",
    phone: "ဖုန်း / Viber (မဖြည့်လည်းရသည်)",
    phonePlaceholder: "+၉၅ …",
    projectType: "ဘာကို ဖန်တီးဖို့ စိတ်ကူးထားပါသလဲ?",
    chooseType: "အနီးစပ်ဆုံးကို ရွေးပါ",
    typeWebsite: "ဝက်ဘ်ဆိုက်",
    typeApp: "ဝက်ဘ်အက်ပ်",
    typeShop: "အွန်လိုင်းဆိုင်",
    typeRefresh: "အသစ်ပြင်ဆင်ခြင်း / ဒီဇိုင်းပြန်လုပ်ခြင်း",
    typeNotSure: "မသေချာသေးပါ",
    checklistTitle: "ဘယ်အင်္ဂါရပ်တွေ လိုနိုင်မလဲ? ကိုက်ညီတာအားလုံး ရွေးပါ။",
    checklist: ["စိတ်ကြိုက်ဒီဇိုင်းနှင့် မိုဘိုင်းနှင့်လိုက်ဖက်သော စာမျက်နှာများ", "မြန်မာနှင့် အင်္ဂလိပ် ဘာသာစကား", "အွန်လိုင်းဘိုကင် သို့မဟုတ် စုံစမ်းမေးမြန်းမှု", "ပစ္စည်း၊ ဈေးခြင်းနှင့် အွန်လိုင်းငွေပေးချေမှု", "ကိုယ်တိုင်ပြင်ဆင်နိုင်သော အကြောင်းအရာစီမံခန့်ခွဲမှု", "အသင်းဝင်အကောင့် သို့မဟုတ် Dashboard", "အခြားကိရိယာ သို့မဟုတ် API ချိတ်ဆက်မှု", "ဖိုင် / ပုံတင်ခြင်းနှင့် သိမ်းဆည်းမှု", "စတင်မိတ်ဆက်ပြီးနောက် ပံ့ပိုးကူညီမှု"],
    budget: "ခန့်မှန်းဘတ်ဂျက် (မဖြည့်လည်းရသည်)",
    budgetPlaceholder: "အပိုင်းအခြား ရွေးပါ",
    budgets: ["$500 အောက်", "$500–$1,500", "$1,500–$3,000", "$3,000 အထက်", "ဆွေးနွေးကြည့်မယ်"],
    timeline: "စတင်လိုသည့်အချိန် (မဖြည့်လည်းရသည်)",
    timelinePlaceholder: "ရွေးပါ",
    timelines: ["အမြန်ဆုံး", "၁–၂ လအတွင်း", "၃–၆ လအတွင်း", "လေ့လာနေဆဲ"],
    message: "ထပ်မံသိစေလိုတာ ရှိပါသလား?",
    messagePlaceholder: "စိတ်ကူး၊ ရည်ရွယ်ထားတဲ့သူတွေအကြောင်း၊ အောင်မြင်တယ်လို့ ဘယ်လိုသိမလဲ စတာတွေ…",
    consent: "ဒီပရောဂျက်အကြောင်း T&N Web Studio က ကျွန်ုပ်ကို ဆက်သွယ်တာ ခွင့်ပြုပါတယ်။",
    submit: "ပရောဂျက်အကြောင်း ပို့မယ်",
    sending: "ပို့နေပါပြီ…",
    privacy: "သင့်အချက်အလက်တွေကို ဒီမေးမြန်းချက်ကို ပြန်လည်ဖြေဆိုရန်သာ အသုံးပြုပါမယ်။",
    sentTitle: "သင့်စိတ်ကူးကို လက်ခံရရှိပါပြီ။",
    sentText: "စိတ်ကူးကို မျှဝေပေးတဲ့အတွက် ကျေးဇူးတင်ပါတယ်။ သင့်မေးမြန်းချက်ကို စတူဒီယိုရဲ့ ပရောဂျက်စာရင်းထဲ သိမ်းထားပါပြီ။",
    localTitle: "ဤစက်ပစ္စည်းတွင် မူကြမ်းကို သိမ်းထားပါပြီ။",
    localText: "မေးမြန်းမှုဝန်ဆောင်မှုကို မချိတ်ဆက်နိုင်သဖြင့် ဒီစက်ပစ္စည်းမှာ မူကြမ်းကိုသာ သိမ်းထားပါသည်။ စတူဒီယိုထံ မရောက်သေးပါ။ ဝန်ဆောင်မှု ပြန်ရချိန်တွင် ထပ်မံပို့ပေးပါ။",
    errorText: "ယခု မပို့နိုင်သေးပါ။ ထပ်မံကြိုးစားပါ သို့မဟုတ် အင်တာနက်ချိတ်ဆက်မှုကို စစ်ဆေးပါ။",
    startAnother: "နောက်ထပ်တစ်ခု ပို့ရန်",
    footerLine: "ကောင်းမွန်တဲ့အရာတွေကို အတူတည်ဆောက်ကြတယ်။",
    footerLocation: "စိတ်ကူးရှိသူများအတွက် စေတနာဖြင့် ဖန်တီးသည်။",
    backTop: "အပေါ်သို့",
    selectedTemplate: "စတင်မည့်ပုံစံ",
    templateNote: "ရွေးထားသော စိတ်ကူး:",
  },
} as const;

type Copy = (typeof copy)[Locale];

const conceptVisuals = ["table", "morrow", "rituals", "dashboard"] as const;

function BrandMark({ theme }: { theme: "light" | "dark" }) {
  return (
    <span className="brand-lockup" aria-label="T&N Web Studio">
      <img className="brand-logo" src={theme === "dark" ? "/logo-dark.png" : "/logo-light.png"} alt="" aria-hidden="true" />
    </span>
  );
}

function PreviewArt({ variant }: { variant: (typeof conceptVisuals)[number] }) {
  return (
    <div className={`preview-art preview-art--${variant}`} aria-hidden="true">
      <div className="browser-bar"><span /><span /><span /><i>yourstory.site</i><b>↗</b></div>
      {variant === "table" && <div className="site-preview table-preview"><small>FRESH FROM THE KITCHEN</small><b>GOOD FOOD,<br/>GOOD COMPANY.</b><span>Seasonal plates · Slow Sunday</span><i>EXPLORE OUR MENU&nbsp; ↗</i><div className="plate-art"><span /></div><em>01 / 04</em></div>}
      {variant === "morrow" && <div className="site-preview morrow-preview"><div className="mini-nav"><b>MORROW<br/>OBJECTS</b><span>Objects with a point of view.</span><i>MENU&nbsp; +</i></div><div className="morrow-stage"><span className="vase vase-a"/><span className="vase vase-b"/><span className="morrow-sun"/><b>Form<br/>follows<br/>feeling.</b></div><small>STUDIO NOTES &nbsp; — &nbsp; NO. 003</small></div>}
      {variant === "rituals" && <div className="site-preview rituals-preview"><header><b>little rituals <span>✳</span></b><i>SHOP &nbsp; ABOUT &nbsp; BAG (0)</i></header><div className="ritual-copy"><small>A LITTLE JOY, EVERY DAY</small><b>Make space<br/>for the good<br/>little things.</b><span>Thoughtful objects for everyday living.</span><i>FIND YOUR FAVOURITE &nbsp; →</i></div><div className="product-art"><div className="product-cup"/><div className="product-vase"/><span>new arrivals ↗</span></div><footer>MADE WITH CARE &nbsp; · &nbsp; SHIPPED WITH LOVE</footer></div>}
      {variant === "dashboard" && <div className="site-preview dashboard-preview"><div className="dashboard-top"><b>fieldnotes <span>/ workspace</span></b><i>AL <small>↗</small></i></div><div className="dashboard-layout"><aside><small>YOUR SPACE</small><b>▦ &nbsp; Overview</b><span>□ &nbsp; Projects</span><span>◷ &nbsp; Schedule</span><span>⚙ &nbsp; Settings</span></aside><section><small>MONDAY, OCTOBER 12</small><h4>Good morning, Aye.</h4><p>Here’s what’s happening with your team.</p><div className="dashboard-stats"><div><small>IN PROGRESS</small><b>04</b></div><div><small>THIS WEEK</small><b>12<span>%</span></b></div><div><small>UP NEXT</small><b>03</b></div></div><div className="dashboard-chart"><small>WEEKLY ACTIVITY</small><div>{[25,40,33,58,45,74,54,85,62,72,48,91].map((height, i) => <i style={{ height: `${height}%` }} key={i}/>)}</div></div></section></div></div>}
    </div>
  );
}

export default function Home() {
  const [locale, setLocale] = useState<Locale>(() => {
    try { return localStorage.getItem("tn-studio-locale") === "my" ? "my" : "en"; } catch { return "en"; }
  });
  const [mobileMenu, setMobileMenu] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState("");
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [mobileMenuId] = useState("mobile-nav");
  const { theme, toggleTheme } = useTheme();
  const t: Copy = copy[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const switchLocale = () => {
    const next: Locale = locale === "en" ? "my" : "en";
    setLocale(next);
    try { localStorage.setItem("tn-studio-locale", next); } catch { /* Keep this session usable without storage. */ }
    document.documentElement.lang = next;
  };

  const goToInquiry = (templateName?: string) => {
    if (templateName) setSelectedTemplate(templateName);
    setMobileMenu(false);
    document.getElementById("inquiry")?.scrollIntoView({ behavior: "smooth" });
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitState === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const honeypot = String(data.get("website") || "");
    if (honeypot) return;
    const payload = {
      name: String(data.get("name") || "").trim(),
      email: String(data.get("email") || "").trim(),
      phone: String(data.get("phone") || "").trim(),
      projectType: String(data.get("projectType") || ""),
      requirements: data.getAll("requirements").map(String),
      consent: data.get("consent") === "on",
      budget: String(data.get("budget") || ""),
      timeline: String(data.get("timeline") || ""),
      message: String(data.get("message") || "").trim(),
      locale,
      template: selectedTemplate,
    };
    setSubmitState("sending");
    try {
      const response = await fetch(import.meta.env.VITE_INQUIRY_API_URL || "/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok || !response.headers.get("content-type")?.includes("application/json")) {
        throw new Error("Inquiry API unavailable");
      }
      const result = await response.json() as { ok?: boolean };
      if (!result.ok) throw new Error("Inquiry API did not confirm the save");
      setSubmitState("success");
      form.reset();
      setSelectedTemplate("");
    } catch {
      try {
        const prior = JSON.parse(localStorage.getItem("tn-studio-drafts") || "[]");
        localStorage.setItem("tn-studio-drafts", JSON.stringify([...prior, { ...payload, savedAt: new Date().toISOString() }].slice(-10)));
        setSubmitState("local");
      } catch {
        setSubmitState("error");
      }
    }
  };

  const dismissMobile = () => setMobileMenu(false);

  return (
    <main className="site-shell">
      <header className="site-header">
        <a href="#top" className="brand-link" aria-label="T&N Web Studio home"><BrandMark theme={theme} /></a>
        <span className="header-studio-note">{t.studio}</span>
        <nav className="desktop-nav" aria-label={locale === "en" ? "Main navigation" : "ပင်မ လမ်းညွှန်"}>
          <a href="#work">{t.navWork}</a><a href="#services">{t.navServices}</a><a className="nav-talk" href="#inquiry">{t.navContact}<ArrowUpRight size={14}/></a>
        </nav>
        <div className="header-tools">
          <button className="icon-button" onClick={switchLocale} title={locale === "en" ? "မြန်မာဘာသာသို့ ပြောင်းရန်" : "Switch to English"} aria-label={locale === "en" ? "Switch language to Burmese" : "Switch language to English"}><Globe2 size={17}/><span>{locale === "en" ? "MY" : "EN"}</span></button>
          <button className="icon-button theme-control" onClick={toggleTheme} aria-label={theme === "dark" ? t.themeToLight : t.themeToDark} title={theme === "dark" ? t.themeToLight : t.themeToDark}>{theme === "dark" ? <Sun size={17}/> : <Moon size={17}/>}</button>
          <button className="icon-button menu-control" aria-label={mobileMenu ? t.closeMenu : t.openMenu} aria-expanded={mobileMenu} aria-controls={mobileMenuId} onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? <X size={19}/> : <Menu size={19}/>}</button>
        </div>
        {mobileMenu && <nav id={mobileMenuId} className="mobile-nav" aria-label={t.mobileNav}><a href="#work" onClick={dismissMobile}>{t.navWork}</a><a href="#services" onClick={dismissMobile}>{t.navServices}</a><a href="#inquiry" onClick={dismissMobile}>{t.navContact}<ArrowUpRight size={15}/></a></nav>}
      </header>

      <section className="hero" id="top">
        <div className="hero-main">
          <div className="eyebrow"><span className="status-dot"/>{t.availability}</div>
          <p className="section-label">{t.heroEyebrow}</p>
          <h1>{t.heroLine1}<br/><span>{t.heroLine2}</span></h1>
          <p className="hero-copy">{t.heroText}</p>
          <div className="hero-actions"><button className="button-primary" onClick={() => goToInquiry()}>{t.primaryCta}<ArrowUpRight size={17}/></button><a className="text-link" href="#work">{t.explore}<ArrowDown size={15}/></a></div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
          <div className="hero-note-card"><span>{t.studioTag}</span><b>{t.heroStamp.split("\n").map((line, i) => <span key={i}>{line}</span>)}</b><small>{t.stampCaption}</small></div>
          <div className="hero-spark"><Sparkles size={28}/></div><div className="hero-coordinate">{locale === "en" ? "CREATIVE · DIGITAL · T/N" : "ဖန်တီးမှု · ဒစ်ဂျစ်တယ် · T/N"}</div>
        </div>
        <div className="hero-bottom"><span>{t.heroNote}</span><span className="hero-index">{t.scrollLabel}</span></div>
      </section>

      <section className="work-section section-pad" id="work">
        <div className="section-heading-row"><div><p className="section-label coral-label"><span>01</span> / {t.kickerWork}</p><h2>{t.workHeading.split("\n").map((line, i) => <span key={i}>{line}<br/></span>)}</h2></div><p className="section-intro">{t.workIntro}</p></div>
        <div className="concept-grid">{t.concepts.map((concept, index) => <article className={`concept-card concept-card--${conceptVisuals[index]}`} key={concept.name}>
          <PreviewArt variant={conceptVisuals[index]}/>
          <div className="concept-meta"><div><span className="concept-tag">{concept.tag}</span><h3>{concept.name}</h3></div><button className="round-arrow" aria-label={`${t.startHere} ${concept.name}`} onClick={() => goToInquiry(concept.label)}><ArrowUpRight size={18}/></button></div>
          <p className="concept-desc">{concept.desc}</p><button className="concept-cta" onClick={() => goToInquiry(concept.label)}>{t.startHere}<ArrowRight size={15}/></button>
        </article>)}</div>
        <div className="concept-footnote"><span><Sparkles size={15}/> {t.preview}</span><span>{t.conceptByLine}</span></div>
      </section>

      <section className="services-section section-pad" id="services">
        <div className="service-intro"><p className="section-label"><span>02</span> / {t.servicesKicker}</p><h2>{t.servicesHeading.split("\n").map((line, i) => <span key={i}>{line}<br/></span>)}</h2><p className="section-intro">{t.serviceIntro}</p><div className="service-doodle"><span>T</span><i>&</i><span>N</span></div></div>
        <div className="service-list">{t.services.map((service, index) => <article className="service-row" key={service.title}><span className="service-index">0{index + 1}</span><div className="service-copy"><h3>{service.title}</h3><p>{service.body}</p><small>{service.chips}</small></div><span className="service-icon">{index === 0 ? <Palette/> : index === 1 ? <Code2/> : index === 2 ? <Layers3/> : <ShieldCheck/>}</span></article>)}</div>
      </section>

      <section className="process-section section-pad">
        <div className="process-top"><p className="section-label"><span>03</span> / {t.processEyebrow}</p><h2>{t.processHeading.split("\n").map((line, i) => <span key={i}>{line}<br/></span>)}</h2><span className="process-arrow"><ArrowDownRight size={36}/></span></div>
        <div className="process-steps">{t.steps.map((step, index) => <article key={step.n} className="process-card"><span className="step-n">{step.n}</span><div className={`step-orbit step-orbit--${index + 1}`}>{index === 0 ? <span>✳</span> : index === 1 ? <Layers3 size={26}/> : <Check size={29}/>}</div><h3>{step.title}</h3><p>{step.body}</p></article>)}</div>
      </section>

      <section className="inquiry-section section-pad" id="inquiry">
        <div className="inquiry-aside"><p className="section-label"><span>04</span> / {t.formEyebrow}</p><h2>{t.formHeading.split("\n").map((line, i) => <span key={i}>{line}<br/></span>)}</h2><p className="section-intro">{t.formText}</p><div className="aside-contact"><span className="aside-seal"><Send size={18}/></span><p>{t.replyNote}</p></div><div className="aside-index">{t.projectIndex}</div></div>
        <div className="inquiry-card">
          {submitState === "success" || submitState === "local" ? <div className={`submission-state ${submitState === "local" ? "submission-local" : ""}`} role="status"><span className="success-icon">{submitState === "success" ? <CheckCircle2 size={28}/> : <ShieldCheck size={28}/>}</span><h3>{submitState === "success" ? t.sentTitle : t.localTitle}</h3><p>{submitState === "success" ? t.sentText : t.localText}</p><button className="text-link" onClick={() => setSubmitState("idle")}>{t.startAnother}<ArrowRight size={16}/></button></div> : <form className="inquiry-form" onSubmit={onSubmit}>
            <div className="form-topline"><span><span className="form-dot"/>{t.navContact}</span><span>01 / 01</span></div>
            {selectedTemplate && <div className="selected-template"><Sparkles size={15}/><span>{t.templateNote} <strong>{selectedTemplate}</strong></span><button type="button" onClick={() => setSelectedTemplate("")} aria-label={t.removeSelected}>×</button></div>}
            <div className="field-grid"><label className="field"><span>{t.name} <i>*</i></span><input name="name" placeholder={t.namePlaceholder} autoComplete="name" required minLength={2} maxLength={120}/></label><label className="field"><span>{t.email} <i>*</i></span><input name="email" type="email" placeholder={t.emailPlaceholder} autoComplete="email" required maxLength={254}/></label></div>
            <div className="field-grid"><label className="field"><span>{t.phone}</span><input name="phone" type="tel" placeholder={t.phonePlaceholder} autoComplete="tel" maxLength={40}/></label><label className="field"><span>{t.projectType} <i>*</i></span><select name="projectType" required defaultValue=""><option value="" disabled>{t.chooseType}</option><option value="website">{t.typeWebsite}</option><option value="web-app">{t.typeApp}</option><option value="online-shop">{t.typeShop}</option><option value="redesign">{t.typeRefresh}</option><option value="undecided">{t.typeNotSure}</option></select></label></div>
            <fieldset className="checklist-field"><legend>{t.checklistTitle}</legend><div className="checklist-grid">{t.checklist.map((item, index) => <label className="check-option" key={item}><input type="checkbox" name="requirements" value={["custom-design", "bilingual", "booking", "ecommerce", "cms", "accounts-dashboard", "api-integration", "file-storage", "ongoing-support"][index]}/><span className="custom-check"><Check size={12}/></span><span>{item}</span></label>)}</div></fieldset>
            <div className="field-grid"><label className="field"><span>{t.budget}</span><select name="budget" defaultValue=""><option value="">{t.budgetPlaceholder}</option>{t.budgets.map((option, index) => <option key={option} value={["under-500", "500-1500", "1500-3000", "3000-plus", "discuss"][index]}>{option}</option>)}</select></label><label className="field"><span>{t.timeline}</span><select name="timeline" defaultValue=""><option value="">{t.timelinePlaceholder}</option>{t.timelines.map((option, index) => <option key={option} value={["asap", "1-2-months", "3-6-months", "exploring"][index]}>{option}</option>)}</select></label></div>
            <label className="field"><span>{t.message}</span><textarea name="message" placeholder={t.messagePlaceholder} rows={3} maxLength={3000}/></label>
            <label className="honeypot" aria-hidden="true">Leave this field empty<input name="website" tabIndex={-1} autoComplete="off"/></label>
            <label className="consent-option"><input name="consent" type="checkbox" required/><span className="custom-check"><Check size={12}/></span><span>{t.consent}</span></label>
            {submitState === "error" && <p className="form-error" role="alert">{t.errorText}</p>}
            <div className="form-submit-row"><button className="button-primary submit-button" type="submit" disabled={submitState === "sending"}>{submitState === "sending" ? t.sending : t.submit}<ArrowUpRight size={17}/></button><small><ShieldCheck size={13}/>{t.privacy}</small></div>
          </form>}
        </div>
      </section>

      <footer className="site-footer"><a href="#top" className="footer-brand"><BrandMark theme={theme}/></a><span className="footer-goodbye">{t.footerLine}</span><span className="footer-location">{t.footerLocation}</span><a href="#top" className="back-top">{t.backTop} <ArrowUpRight size={14}/></a><span className="copyright">© T&N WEB STUDIO · 2026</span></footer>
    </main>
  );
}
