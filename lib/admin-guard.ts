/**
 * Yönetim paneli koruması.
 *
 * Panel ve API uçları YALNIZCA yerel geliştirme ortamında çalışır.
 * Kimlik doğrulaması olmayan bir yazma ucunun canlıda açık olması,
 * siteyi herkesin ürün ekleyip silebildiği bir yere çevirir; bu yüzden
 * üretimde rota hiç yokmuş gibi 404 döner.
 *
 * `NODE_ENV` derleme sırasında sabitlenir: `next build` çıktısında bu
 * kontrol her zaman false tarafına düşer, yani Vercel'e çıkan pakette
 * panel erişilebilir değildir.
 */
export const IS_DEV = process.env.NODE_ENV === "development";
