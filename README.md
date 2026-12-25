# El Hareketleri ile Akıllı LED Kontrol Sistemi

Bilgisayarlı görü (Computer Vision) ve Arduino teknolojilerini
bir araya getiren gerçek zamanlı bir el hareketi kontrol sistemidir.

Kamera üzerinden alınan görüntüler MediaPipe Hand Landmarker
modeli ile analiz edilir. Açık parmak sayısı hesaplanarak
Arduino'ya bağlı LED'lerin kontrol edilmesi sağlanır.

## Özellikler

- Gerçek zamanlı el ve parmak noktalarının tespiti
- El üzerindeki 21 referans noktasının görüntülenmesi
- Açık parmak sayısının hesaplanması
- Arduino ile seri port haberleşmesi
- El hareketleriyle 4 adet LED'in kontrol edilmesi
- Anlık parmak sayısı ve LED durumunun görüntülenmesi
- El algılanmadığında LED'lerin otomatik olarak söndürülmesi

## Kullanılan Teknolojiler

| Teknoloji | Kullanım Amacı |
| --- | --- |
| HTML5 & CSS3 | Kullanıcı arayüzü |
| JavaScript | Uygulama ve görüntü analizi |
| MediaPipe Hand Landmarker | El ve parmak noktalarının tespiti |
| TensorFlow Lite | Model çıkarımı |
| Canvas API | Görüntü ve el noktalarının çizilmesi |
| Web Serial API | Arduino ile haberleşme |
| Arduino Uno R3 | Donanım kontrolü |
| C++ | Arduino programlama |

## Çalışma Prensibi

1. Kamera üzerinden gerçek zamanlı görüntü alınır.
2. MediaPipe ile el üzerindeki 21 referans noktası tespit edilir.
3. Parmak uçları ve eklem koordinatları karşılaştırılır.
4. Açık parmak sayısı hesaplanır.
5. Hesaplanan değer LED sayısına göre sınırlandırılır.
6. Web Serial API üzerinden Arduino'ya komut gönderilir.
7. Arduino, gelen komuta göre LED'leri yakar veya söndürür.
8. El algılanmadığında Arduino'ya `0` komutu gönderilir.

## Parmak Sayısı Hesaplama

MediaPipe Hand Landmarker modeli tarafından tespit edilen
el noktalarının koordinatları kullanılır.

- İşaret, orta, yüzük ve serçe parmak için dikey (Y)
  koordinatları karşılaştırılır.
- Başparmak için yatay (X) koordinatları arasındaki
  mesafeler karşılaştırılır.
- Açık olduğu belirlenen her parmak için sayaç artırılır.

Sistemde 4 adet LED bulunduğundan maksimum LED sayısı
`Math.min()` fonksiyonu ile sınırlandırılır.

## LED Kontrolü

| Açık Parmak Sayısı | Yanan LED Sayısı |
| --- | --- |
| 0 | 0 |
| 1 | 1 |
| 2 | 2 |
| 3 | 3 |
| 4 | 4 |
| 5 | 4 |

## Sistem Mimarisi

```mermaid
flowchart TD
    A[Kamera] --> B[MediaPipe Hand Landmarker]
    B --> C[El Noktalarının Tespiti]
    C --> D[Parmak Sayısı Hesaplama]
    D --> E[Web Serial API]
    E --> F[Arduino Uno R3]
    F --> G[LED 1]
    F --> H[LED 2]
    F --> I[LED 3]
    F --> J[LED 4]
```

## Donanım Gereksinimleri

- Arduino Uno R3
- 4 adet LED
- 4 adet 220 ohm direnç
- Breadboard
- Jumper kablolar
- USB kablosu
- Kamera

## Arduino Pin Bağlantıları

| Donanım | Dijital Pin |
| --- | --- |
| LED 1 | 6 |
| LED 2 | 5 |
| LED 3 | 4 |
| LED 4 | 2 |

Seri haberleşme hızı: `9600 baud`

## Kurulum ve Çalıştırma

1. Arduino kodunu Arduino IDE üzerinden karta yükleyin.
2. Arduino Serial Monitor ekranını kapatın.
3. Proje klasöründe terminali açın.
4. Aşağıdaki komutu çalıştırın:

```bash
npx live-server
```

5. Tarayıcı üzerinden proje sayfasını açın.
6. Arduino bağlantısını gerçekleştirin.
7. Kamerayı başlatarak sistemi test edin.

> Web Serial API desteği için Google Chrome veya
> Microsoft Edge kullanılması önerilir.

## Planlanan Geliştirmeler

- Farklı el hareketlerinin tanımlanması
- İki elin eş zamanlı olarak algılanması
- Farklı el açılarında parmak sayma doğruluğunun artırılması
- El hareketleriyle farklı elektronik bileşenlerin kontrol edilmesi
- Görüntü işleme performansının optimizasyonu
- Kullanıcı arayüzünün iyileştirilmesi

## Projenin Amacı

Derin öğrenme, bilgisayarlı görü ve gömülü sistem
teknolojilerini bir araya getirerek gerçek zamanlı,
temassız bir donanım kontrol sistemi geliştirmektir.

Bu proje eğitim ve prototip geliştirme amacıyla
hazırlanmıştır.

## Proje Demosu


https://github.com/user-attachments/assets/16cc9b64-1242-4bd5-ac90-e36761fc5814





