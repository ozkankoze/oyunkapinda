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

### Ortam değişkenleri

```bash
cp .env.example .env.local     # ADMIN_PASSWORD değerini doldurun
vercel link && vercel env pull # Blob kimliklerini almak için (opsiyonel)
```

`ADMIN_PASSWORD` olmadan panel açılmaz (404); vitrin normal çalışır.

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
data/         products.json (TOHUM) · products.ts (async okuma + önbellek)
              categories.ts (statik) · campaigns.ts
lib/          types.ts · store.ts · utils.ts · brand.ts
              blob.ts (store çözümleme) · catalog-store.ts · image-store.ts
              admin-auth.ts · product-schema.ts · catalog-stats.ts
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

## Yönetim paneli

Canlıda `oyunkapinda.com/yonetim`, yerelde `http://localhost:3000/yonetim`.
Ürünlerin kapak görselini, fiyatını, stoğunu, başlığını, açıklamasını,
kategorisini, platformlarını, garantisini, paylaşım bilgisini ve
etiketlerini düzenleyebilir; yeni ürün ekleyip silebilirsiniz.

### Giriş

Şifre `ADMIN_PASSWORD` ortam değişkeninden okunur — kodda yazılı
değildir. Başarılı girişte 8 saat geçerli, `HttpOnly` + `Secure` +
`SameSite=Lax` bir çerez yazılır. Çerez yalnızca imzalı bir süre damgası
taşır; şifre ya da şifrenin özeti içinde yer almaz. İmza anahtarı
şifreden türetildiği için **şifreyi değiştirmek tüm oturumları düşürür**.

`ADMIN_PASSWORD` tanımlı değilse `/yonetim` ve `/api/yonetim/*` **404**
döner — panelin varlığı bile sızdırılmaz.

Koruma sayfanın ve her API ucunun kendi içindedir; middleware
kullanılmıyor, çünkü tek bir bypass tüm korumayı düşürürdü.

### Veri nerede duruyor

| Ne | Nerede |
|---|---|
| Katalog | **Private** Vercel Blob → `katalog/products.json` |
| Yedekler | Aynı store → `katalog/yedek/<zaman>.json` (her kayıtta) |
| Kapak görselleri | **Public** Vercel Blob → `urun/<slug>-<rastgele>.<uzantı>` |

**Ortam değişkeni adları.** Vercel, store'u projeye bağlarken verdiğiniz
öneki varsayılan `BLOB_` önekinin *yerine* koyar: `GORSEL_` öneki
`GORSEL_STORE_ID` üretir, öneksiz bağlanan store ise `BLOB_STORE_ID`
olarak kalır. `lib/blob.ts` her iki biçimi de tanır. **Görsel store'u
mutlaka önekli bağlanmalı** — öneksiz `BLOB_*` değişkenleri katalog
store'una ait sayılır; ikisi aynı store'a çözülürse görsel deposu
"yapılandırılmamış" kabul edilir (kapakların private katalog deposuna
yazılmasını önlemek için).

> **`data/products.json` artık gerçeğin kaynağı değil, yalnızca
> TOHUM.** Blob boşken ilk okumada oraya yazılır. Canlıda panelden
> yaptığınız değişiklikler **Git'e yansımaz**; sürüm geçmişi Blob'daki
> yedeklerde tutulur.

Kaydetme koşulludur: panel okuduğu ETag'i geri gönderir, depodaki sürüm
o ETag'den beri değiştiyse **hiçbir şey yazılmaz** ve panel çakışma
uyarısı gösterir. İki sekme ya da bayat bir sekme kimsenin değişikliğini
ezemez.

Kayıttan sonra `revalidateTag(..., { expire: 0 })` ve `revalidatePath`
çağrılır; ana sayfa, kategori sayfaları ve ürün sayfaları bir sonraki
istekte güncel veriyle üretilir. Yeni eklenen ürünün sayfası deploy
gerekmeden açılır.

### Görsel yükleme

Sürükle-bırak veya dosya seçme. PNG, JPG, WebP, AVIF; **en fazla 4 MB**
(Vercel'in fonksiyon gövde sınırı 4,5 MB). SVG kabul edilmez — betik
taşıyabilir. Dosya türü, istemcinin bildirdiği content-type'a değil
dosyanın ilk baytlarındaki imzaya bakılarak belirlenir. Dosya adı
istemciden alınmaz, ürünün slug'ından üretilir.

Her yükleme yeni bir URL üretir (önbellek bayatlığı olmasın diye) ve
**eski görsel yalnızca katalog kaydı başarıyla tamamlandıktan sonra**
silinir.

### Blob olmadan çalıştırmak

Yerelde Blob bağlamadan da geliştirebilirsiniz: kimlik bulunamazsa panel
`.data/products.json` dosyasını kullanır (gitignore'da) ve görselleri
`public/art/` altına yazar. Bu sürücü **yalnızca üretim dışında**
devreye girer. Üretimde Blob yapılandırılmamışsa katalog salt okunur
olur ve kaydetme `503` döner — dosya sistemine yazma yolu yoktur.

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
