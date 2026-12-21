# QuaTro Studios web sitesi

quatrostudios.com adresinde yayında. Tüm hakları saklıdır (bkz. LICENSE).

## İçerik güncelleme

Ürün platform durumları, deneme bağlantıları ve sürüm notlarını yalnızca
`data/product-status.json` dosyasından düzenle. Bu veriden site yüzeylerini
yeniden üretmek için repo kökünde `node scripts/build-site.cjs` çalıştır;
oluşan HTML ve JS değişikliklerini de kaydet.

Tarayıcıyla yayın kontrolleri: [test komutları](.github/site-checks/README.md).
