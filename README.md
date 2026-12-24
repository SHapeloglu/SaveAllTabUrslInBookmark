# <img src="icons/icon48.png" width="32" alt=""> Sekmeleri Yer İmlerine Kaydet

Açık olan tüm sekmeleri, adını sizin belirlediğiniz bir yer imi klasörüne kaydeden sade bir Chrome eklentisi.

## Özellikler

- Klasör adını sorar; ad, günün tarihiyle hazır gelir (ör. "Sekmeler 25.12.2026").
- Tüm Chrome pencerelerindeki sekmeleri kaydeder. İsterseniz **Yalnızca bu pencere** seçeneğini işaretleyebilirsiniz.
- Yer imleri çubuğunda aynı adlı klasör varsa sekmeleri ona ekler.
- Klasörde zaten bulunan adresleri ve boş "Yeni sekme" sayfalarını atlar.

## Kurulum

1. Bu sayfada **Code > Download ZIP** ile dosyaları indirip bir klasöre çıkarın.
2. Chrome'da `chrome://extensions` adresini açın.
3. Sağ üstten **Geliştirici modu**'nu açın.
4. **Paketlenmemiş öğe yükle**'ye tıklayıp `manifest.json` dosyasının bulunduğu klasörü seçin.

Chrome eklentiyi bu klasörden çalıştırır; klasörü silmeyin veya taşımayın.

## Kullanım

1. Eklenti simgesine tıklayın veya `Alt+Shift+S` tuşlarına basın.
2. Klasör adını yazın ya da hazır adı bırakın.
3. **Kaydet**'e tıklayın veya Enter'a basın.

Kısayol çalışmıyorsa veya değiştirmek isterseniz `chrome://extensions/shortcuts` sayfasını açın.

Gizli penceredeki sekmeler, eklentiye gizli modda çalışma izni vermediğiniz sürece kaydedilmez.

## İzinler ve gizlilik

| İzin | Neden gerekli |
|---|---|
| `tabs` | Açık sekmelerin adresini ve başlığını okumak için |
| `bookmarks` | Klasörü ve yer imlerini oluşturmak için |

Eklenti hiçbir sunucuya veri göndermez.
