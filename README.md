# OyunKapında

Oyun ve dijital ürün satışı için Next.js tabanlı e-ticaret vitrini.

**Bu paket Faz 1'dir: yalnızca ana sayfa çalışır.** Kategori, ürün detay,
sepet ve hesap sayfaları henüz yok (bkz. "Bilinen eksikler").

---

## Kurulum

```bash
npm install
npm run dev          # http://localhost:3000
```

Diğer komutlar:

```bash
npm run build        # production derlemesi
npm run start        # derlenmiş sürümü çalıştırır
npm run lint         # ESLint
npx tsc --noEmit     # tip kontrolü
```

Ortam değişkeni gerekmiyor. Backend, veritabanı veya API anahtarı yok —
tüm veri `data/` altındaki statik TypeScript dosyalarından geliyor.

---

## Teknoloji

| Katman | Seçim |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| Dil | TypeScript (strict) |
| Stil | Tailwind CSS v4 (CSS-first, `@theme`) |
| Durum | zustand + localStorage |
| İkon | lucide-react |
| Font | Inter + Sora (npm üzerinden self-host) |

UI kütüphanesi kullanılmadı; primitifler elle yazıldı (`components/ui/`).

---

## Klasör yapısı

```
app/          layout, ana sayfa, tasarım tokenları (globals.css), favicon
components/
  layout/     header, navigasyon, arama, mobil menü, footer, duyuru barı
  home/       hero slider, kampanya bannerları, fırsatlar, platformlar
  product/    ürün kartı, grid, sepete ekle
  ui/         buton, rozet, fiyat, puan, geri sayım, logo, ikon
  admin/      yerel yönetim paneli (yalnızca dev)
  category/   kategori sayfası filtre/sıralama aracı
data/         products.json (katalog verisi) · products.ts (tip + yardımcılar)
              categories.ts · campaigns.ts
lib/          types.ts · store.ts · utils.ts · brand.ts
              product-schema.ts (yazma doğrulaması) · admin-guard.ts
scripts/      gen-art.mjs — ürün kapağı üretici
public/art/   ürün kapakları (üretilmiş SVG veya yüklenmiş görsel)
```

### Marka

Tüm marka bilgisi `lib/brand.ts` içinde. İsim, alan adı, iletişim ve
kurumsal bilgiler oradan okunur — değiştirmek için tek dosya yeterli.

### Ürün görselleri

`public/art/` altındaki kapaklar `scripts/gen-art.mjs` ile üretiliyor
(her slug için deterministik, soyut SVG). Telifli oyun kapağı
kullanılmıyor. Kapağı olmayan yeni ürünler için:

```bash
node scripts/gen-art.mjs
```

Kendi görsellerinizi yüklemek için aşağıdaki yönetim panelini kullanın.

---

## Yönetim paneli (yalnızca yerel)

`npm run dev` çalışırken <http://localhost:3000/yonetim> adresinden
açılır. Buradan ürünlerin kapak görselini, fiyatını, stoğunu, başlığını,
açıklamasını, kategorisini, platformlarını, garantisini, paylaşım
bilgisini ve etiketlerini düzenleyebilir; yeni ürün ekleyip
silebilirsiniz.

Nasıl çalışır:

- Katalog `data/products.json` dosyasında tutulur. **Kaydet**, dosyanın
  tamamını tek seferde yazar — önce `.bak` yedeği alınır, sonra geçici
  dosya üzerinden atomik olarak değiştirilir.
- Görsel yüklediğinizde dosya `public/art/` altına, **ürünün
  slug'ından üretilen** bir adla kaydedilir; aynı ürünün eski kapağı
  (ör. üretilmiş `.svg`) silinir. Dosya adı istemciden alınmaz, bu yüzden
  yol geçişi mümkün değildir.
- Dosya türü, istemcinin bildirdiği content-type'a değil dosyanın ilk
  baytlarındaki imzaya bakılarak belirlenir. PNG, JPG, WebP ve AVIF
  kabul edilir; **SVG kabul edilmez** (betik taşıyabilir). Sınır 5 MB.
- Değişiklikler kaydedildikten sonra git'e girer; canlıya çıkmaları için
  commit edip push etmeniz gerekir.

> **Panel canlıda çalışmaz — bilerek.** Sayfa ve API uçları
> `process.env.NODE_ENV === "development"` kontrolüyle korunuyor
> (`lib/admin-guard.ts`); üretim derlemesinde `/yonetim` ve
> `/api/yonetim/*` 404 döner. Kimlik doğrulaması olmayan bir yazma ucunu
> internete açmak, siteyi herkesin ürün ekleyip silebildiği bir yere
> çevirirdi. Paneli canlıda istiyorsanız önce oturum sistemi, dosya
> depolama (Vercel Blob / S3 / Cloudinary) ve bir veritabanı gerekir.

Yüklediğiniz görsellerin kullanım hakkına sahip olduğunuzdan emin olun;
yayıncıların resmî kapak görselleri telif korumasındadır.

---

## Vercel'e alma

1. Bu klasörü bir GitHub deposuna yükleyin:

   ```bash
   git init
   git add .
   git commit -m "OyunKapında — Faz 1: ana sayfa"
   git branch -M main
   git remote add origin https://github.com/<kullanici>/<depo>.git
   git push -u origin main
   ```

2. [vercel.com/new](https://vercel.com/new) → depoyu içe aktarın.
3. Ayarlara dokunmanıza gerek yok — Vercel Next.js'i otomatik tanır.
   Build komutu `npm run build`, çıktı dizini otomatik.
4. Deploy.

Ortam değişkeni tanımlamanız gerekmiyor. Alan adını bağlarken Vercel'in
Domains sekmesinden `oyunkapinda.com` eklenir ve verilen DNS kayıtları
alan adı sağlayıcınıza girilir.

**Deploy öncesi not:** Ana sayfa dışındaki tüm bağlantılar 404 döner.
Siteyi birine göstermeden önce bunu bilin.

---

## Bilinen eksikler (Faz 2 kapsamı)

- `/kategori/[slug]`, `/urun/[slug]`, `/sepet`, `/hesap`, `/kategoriler`
  route'ları yok — ana sayfadaki ilgili bağlantılar 404 veriyor.
- `?tur=` ve `?platform=ps4|ps5` filtrelerinin veri karşılığı yok.
- `?platform=` kategori altında; platform aslında kategorileri kesen bir
  facet, bu yüzden mevcut bağlantılar eksik sonuç döndürecek.
- `sosyal-medya` kategorisi tanımlı ama ürünsüz.
- `SearchBar` tüm ürün kataloğunu istemci paketine taşıyor. 32 üründe
  sorunsuz, gerçek katalogda mimari sorun — Faz 2'de sunucuya taşınmalı.
- Kurumsal/hukuki sayfalar (KVKK, mesafeli satış, iade) yok. Metinlerin
  avukat onayından geçmesi gerekir.
- Kimlik doğrulama, ödeme ve backend yok.

## Doğrulama durumu

TypeScript 0 hata · ESLint 0 hata · production build başarılı ·
390–1920 px arası 7 viewport'ta yatay taşma yok · 0 runtime hatası ·
0 hidratasyon uyarısı.
