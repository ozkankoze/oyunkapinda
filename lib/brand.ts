/**
 * Marka bilgisi tek yerde tutulur.
 * İsim değişirse yalnızca bu dosya güncellenir — kodun geri kalanı
 * her şeyi BRAND üzerinden okur.
 *
 * Doğrulanan: oyunkapinda.com alan adı kayıtsız (Verisign RDAP),
 * aynı isimde geçmiş bir site/marka veya şikâyet kaydı bulunamadı.
 * BEKLEYEN: TÜRKPATENT marka sorgusu ve .com.tr tescil durumu —
 * ikisi de manuel kontrol gerektiriyor.
 */
export const BRAND = {
  name: "OyunKapında",
  /** Konuşma dilindeki kısa hali */
  nameShort: "Kapında",
  /** Logotype'ta iki farklı ağırlıkta gösterilen parçalar */
  nameParts: { first: "Oyun", second: "Kapında" },
  domain: "oyunkapinda.com",
  tagline: "Oyun ve dijital ürünlerde güvenli alışveriş",
  description:
    "PC, PlayStation ve Xbox oyunları, Steam key, e-pin ve dijital yazılım ürünleri. " +
    "Anında teslimat, şeffaf paylaşım bilgisi ve garantili destek.",
  support: {
    email: "destek@oyunkapinda.com",
    whatsapp: "+90 000 000 00 00",
    hours: "7/24",
  },
  social: {
    instagram: "#",
    youtube: "#",
    x: "#",
    discord: "#",
  },
  /** Kurumsal bilgiler — canlıya çıkmadan önce gerçek değerlerle doldurulacak */
  legal: {
    company: "OyunKapında Bilişim Ltd. Şti.",
    taxOffice: "—",
    taxNumber: "—",
    mersis: "—",
  },
} as const;
