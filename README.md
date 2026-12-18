# SANDI PHOTOGRAPHY — V4

## Folder structure
```
sandi-photography/
  index.html        Website structure
  css/style.css     Design & colors
  js/photos.js      ← ဓာတ်ပုံစာရင်း၊ email၊ Journal ကို ဒီမှာပြင်မယ်
  js/script.js      Gallery functions (မပြင်လည်းရ)
  assets/photos/    ဓာတ်ပုံအားလုံး
  assets/logo/
```

## ဓာတ်ပုံအသစ်ထည့်နည်း
1. ဓာတ်ပုံကို `assets/photos/` ထဲထည့်ပါ (ဥပမာ `quiet-tokyo.jpg`)
2. `js/photos.js` ထဲက `PHOTOS` စာရင်းအောက်ဆုံးမှာ ထပ်ထည့်ပါ
```js
{ title: "Quiet Tokyo", category: "Street", image: "assets/photos/quiet-tokyo.jpg", year: "2026", place: "Tokyo, Japan" },
```
3. Save လုပ်ပြီး browser ကို refresh လုပ်ပါ။ HTML ပြင်စရာမလိုပါ။

## ပထမဆုံး ပြင်ရမယ့်အရာများ (`js/photos.js`)
- `SITE.email` နဲ့ `SITE.instagram`
- `IMAGES.hero` နဲ့ `IMAGES.about` ပုံများ
- ပုံ ၁၅–၂၀ ခန့်နဲ့ စပါ (ပုံအရွယ် long edge 1400px+)

## GitHub Pages
```bash
git add .
git commit -m "SANDI PHOTOGRAPHY V4"
git push origin main
```
`.git` folder နဲ့ မူရင်းဓာတ်ပုံတွေကို မဖျက်ပါနဲ့။
