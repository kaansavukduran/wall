# Taş ve arşiv

Kullanıcı kararı **CONFIRMED**. WALL, konuya ilk kez yaklaşan oyuncuyu Türkçe, İngilizce, İbranice veya Azerbaycanca tarihsel bir sahneye alır. Piksel sahne mekânı, arşiv yüzeyi de belgenin bağlamını gösterir. Masaüstünde sahne ve görev yan yana durur. Telefonda görev başlığı, sahne ve okuma sırasıyla açılır. Ton sakin, tarihsel ve okunaklıdır.

| Parça | Karar ve gerekçe | Elenen seçenek | Dar ekran |
|---|---|---|---|
| Yükleyici | Fragaria çileği ve piksel marka yazısı. Yerelleştirilmiş durum satırında sistem yazısı kullanılır. | Dilde eksik glife düşen yerelleştirilmiş piksel yazı. | Mevcut dikey ve kısa yatay yerleşim. |
| Üst bant | WALL, zaman çizelgesi, öğrenim evi, dil ve ayarlar. Ana eylemler yerel düğmedir. | Başlıkları simgeye indirgemek. | Etiketler ve ikinci satır gerektiğinde görünür. |
| Açılış ve görev | Açılışta başla/devam et. Bölümde tarih, başlık, sıradaki iş ve kanıt düğmesi. Bir görev için tek vurgulu eylem. | Görsel afiş, süs etiketi ve yinelenen çağrı. | Görev başlığı sahneden önce, yanıtlar alt alta. |
| Sahne ve HUD | Mevcut piksel varlıklar, doğal görüntü oranı ve odak çizgisi. Hareket ve inceleme kontrolleri 128 CSS piksel alt sınırını kullanır. | Yeniden çizilmiş tarihî tasvir veya kayan kaplama. | Yerel keşif disclosure’ı gerekli olduğunda genişler. |
| Belge ve kaynak | Başlığın altında düz arşiv alanı, metinde 65ch üst sınırı, yönü izleyen sol/sağ kenar çizgisi. İddia seçenekleri başlıklı alan gruplarıdır. | İç içe kartlar veya renk ile tek başına tür belirtme. | Uzun metin ve düğmeler satıra geçer. Yazıt yolu sıralı liste olarak aşağı akar. |
| Diyalog ve ayarlar | Yuvarlaklık, yüzey ve çizgi ortak. Tarih kartları ve ayarlar kendi başlığıyla açılır. | Cam yüzey, parlama, gezinmeden kopan yüzen ayar. | Tam metin kaydırılabilir. Kapatma ve klavye odağı korunur. |
| Hata ve geri bildirim | Yüklenme ve başarısızlık metinle görünür. Yanlış yanıtta tekrar yolu, doğru yanıtta kaynak gerekçesi var. | Başarıyı yalnız simge, renk veya gösteriş animasyonu ile bildirmek. | Geri bildirim yanıtın altında, yeni satırda. |

## Değişkenler

- Gövde ve yerelleştirilmiş başlıklar `--font-text` ile sistem yazısı kullanır. `--font-display` Pixelify Sans’ı WALL, Fragaria ve sürüm numarasıyla sınırlar. Gövde kök ayarına bağlıdır, satır yüksekliği 1,55 ve belge satırı en fazla 65ch. Pixelify’nin dağıtılan dosyasında Türkçe **ğüşıöçİĞŞ** doğrulandı. Aynı dosyanın İbranice ve Azerbaycanca **Ə/ə** glifleri kapsam dışı, bu nedenle yerelleştirilmiş metinler sistem yazısında.
- Koyu modda zemin `#181715`, yüzey `#2c251c`, arşiv `#352c21`, metin `#fff2db`, ikincil metin `#d2c3ae`, çizgi `#94846d`, vurgu `#f5c46f`. Açık ve yüksek kontrast modları aynı rol adlarıyla `style.css` içinde tanımlıdır. Doğru, yanlış ve bekleme ayrımını açıklama metni taşır.
- `--space-1`–`--space-4` kök ölçekte 4, 8, 12, 16 piksel. Kenar çizgisi 1 piksel, belge ayrımı 2 piksel, klavye odağı 3 piksel. `--radius-control` 4, `--radius-dialog` 8 piksele karşılık gelir.
- Varlıkları ve simgeleri aynı ölçekte kullan. Yön okları mevcut metin kontrolleridir. Yeni ikon paketi, gölge veya belge geçiş animasyonu eklenmez. Oyun hareketi azalma tercihiyle çalışır. Geniş sahne düzeni 52em üstünde açılır, üst bant 30rem altında sıkılaşır. `--hit` en az 44 piksel, `--game-min` 128 piksel.
- Tarayıcı, çevrimdışı HTML ve paketlenmiş oyun ortak değişkenleri kullanır.

## Referans ve varlık kararı

v0.8.54’ün Türkçe masaüstü ve İbranice mobil sahnelerine gerçek tarayıcı ekranından bakıldı. Başlığın, sahnenin ve yanıtların sırası korunarak taş yüzey ile belge alanının tonu ayrıldı. W3C’nin başlık seviyeleri rehberi, bölüm başlığının altında arşiv alt başlıklarına aynı seviye verilmesine dayanak oldu. Google Fonts’taki lisans dosyası dağıtılan Pixelify lisansıyla aynı baytlara sahip. Platforma ait Windows veya Android arayüzü taklit edilmedi. [W3C başlıklar](https://www.w3.org/WAI/tutorials/page-structure/headings/) · [Pixelify OFL](https://github.com/google/fonts/blob/main/ofl/pixelifysans/OFL.txt)

Ayırt edici müze logosu, hazır müze sayfası düzeni, yayımlanmış çeviri ve lisans izni doğrulanmamış yazıt fotoğrafı alınmadı. Telif ve dağıtım bilgileri [CREDITS](../CREDITS.md) ve [varlık kayıtlarında](../assets/PROVENANCE.md) tutulur.
