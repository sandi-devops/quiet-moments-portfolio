/* ============================================================
   SANDI PHOTOGRAPHY — ပြင်ရမယ့်ဖိုင် (ဒီဖိုင်တစ်ခုတည်းကို ပြင်ရင်လုံလောက်ပါတယ်)
   ============================================================ */

// 1) Site အချက်အလက်
const SITE = {
  brand: "SANDI PHOTOGRAPHY",
  tagline: "Finding Beauty in Everyday Moments.",
  email: "YOUR_EMAIL@example.com",          // ← သင့် email ထည့်ပါ
  instagram: "https://instagram.com/YOUR_HANDLE", // ← သင့် Instagram link ထည့်ပါ
  location: "Japan"
};

// 2) Hero / About ပုံများ
const IMAGES = {
  hero: "assets/photos/hero.JPG",
  about: "assets/photos/photo-06.JPG"
};

// 3) Portfolio ဓာတ်ပုံစာရင်း — ပုံအသစ်ထည့်ချင်ရင် { ... }, တစ်ခု အောက်ဆုံးမှာ ထပ်ထည့်ပါ
//    category: Street / Portrait / Events / Editorial / Fine Art / Nature ... (အသစ်ရေးလည်း Filter ထဲ အလိုအလျောက်ပေါ်မယ်)
//    shape (မထည့်လည်းရ): "tall" | "wide" | "square"
const PHOTOS = [
  { title: "Between stations",   category: "Street",    image: "assets/photos/photo-01.JPG", year: "2026", place: "Tokyo, Japan", shape: "tall" },
  { title: "Late afternoon",     category: "Fine Art",  image: "assets/photos/photo-02.JPG", year: "2026", place: "Japan", shape: "wide" },
  { title: "A little green",     category: "Nature",    image: "assets/photos/photo-03.JPG", year: "2026", place: "Japan", shape: "square" },
  { title: "Things left behind", category: "Editorial", image: "assets/photos/photo-04.JPG", year: "2026", place: "Japan", shape: "square" },
  { title: "On the way home",    category: "Street",    image: "assets/photos/photo-05.JPG", year: "2026", place: "Japan", shape: "wide" },
  { title: "Window light",       category: "Portrait",  image: "assets/photos/photo-06.JPG", year: "2026", place: "Japan", shape: "tall" }
];

// 4) Collections — နာမည်က PHOTOS ထဲက category နဲ့ တူရမယ်
const COLLECTIONS = [
  { name: "Portrait",  note: "လူတွေရဲ့ သဘာဝအမူအရာနဲ့ အလင်း" },
  { name: "Events",    note: "အရေးကြီးတဲ့ နေ့တွေရဲ့ အချိန်ကာလ" },
  { name: "Editorial", note: "ဇာတ်လမ်းပါတဲ့ စီစဉ်ထားသော ပုံစံများ" },
  { name: "Fine Art",  note: "အလင်း၊ အရောင်၊ တိတ်ဆိတ်မှု" }
];

// 5) Journal — ခရီးသွားအတွေ့အကြုံ / ဓာတ်ပုံနောက်ကွယ်ပုံပြင်များ
const JOURNAL = [
  { title: "Notes from a slow walk in Tokyo", date: "2026", image: "assets/photos/photo-01.JPG",
    text: "Writing about the streets I keep going back to, and why I stopped hurrying." },
  { title: "Chasing late afternoon light", date: "2026", image: "assets/photos/photo-02.JPG",
    text: "What the hour before sunset teaches about patience and exposure." }
];
