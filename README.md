# IKD İnsta Kaydedilen Düzenleyicisi: yayın adımları

## 1. GitHub Pages
1. GitHub'da yeni repo aç, adı: `kayit-ayirici` (Public).
2. **Add file → Upload files** ile bu klasördeki 6 dosyayı yükle: `index.html`, `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`, `README.md`.
3. **Commit changes**.
4. **Settings → Pages → Source: Deploy from a branch → Branch: main / (root) → Save**.
5. 1-2 dakika bekle. Adres: `https://KULLANICI_ADIN.github.io/kayit-ayirici/`
6. Telefonda Chrome ile bu adresi aç, çalıştığını gör.

## 2. PWABuilder → APK
1. https://www.pwabuilder.com adresine git, GitHub Pages adresini yapıştır, **Start**.
2. Manifest ve service worker yeşil görünmeli.
3. **Package for stores → Android → Generate package**.
4. Signing key: kendi mevcut anahtarını kullan (diğer uygulamalarındaki gibi).
5. İnen zip içindeki `assetlinks.json` dosyasını repoya `.well-known/assetlinks.json` olarak yükle. Bunu yapmazsan APK'nın üstünde adres çubuğu görünür.
6. Zip içindeki imzalı APK'yı telefona kur.

## 3. İlk kullanım
1. Uygulamayı aç, **İçe aktar**'a bas.
2. Instagram'dan gelen zip'i aç, içinden `saved_posts.json` dosyasını seç.
   (Genelde `your_instagram_activity/saved/saved_posts.json` yolunda olur.)
3. Örnek veriler silinir, senin kayıtların gelir.

## 4. Paylaş menüsü
APK kurulduktan sonra Instagram'da bir gönderide **Paylaş → IKD** seçince link otomatik eklenir.

## Güncelleme yaparken
- `sw.js` içindeki `CACHE_NAME` değerini bir artır: `kayit-ayirici-v6` → `kayit-ayirici-v7`.
- Kayıtların telefonda (localStorage) durur. Güncelleme öncesi **Yedek → Dosya olarak indir** yapmak iyi alışkanlık.
