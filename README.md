# Hand Gesture LED Control

MediaPipe ve Arduino kullanılarak geliştirilen, el hareketleriyle
gerçek zamanlı LED kontrolü sağlayan bir bilgisayarlı görü uygulamasıdır.

## Projenin Amacı

Kamera üzerinden el hareketlerini algılayarak açık parmak sayısını
belirlemek ve Arduino'ya bağlı LED'leri kontrol etmektir.

## Kullanılan Teknolojiler

- HTML / CSS
- JavaScript
- MediaPipe Hand Landmarker
- Web Serial API
- Arduino Uno
- C++

## Çalışma Mantığı

- Kamera üzerinden gerçek zamanlı el tespiti yapılır.
- MediaPipe ile el üzerindeki 21 referans noktası belirlenir.
- Parmak uçları ve eklem koordinatları karşılaştırılarak
  açık parmak sayısı hesaplanır.
- Hesaplanan değer Web Serial API aracılığıyla Arduino'ya gönderilir.
- Arduino, gelen komuta göre LED'leri yakar veya söndürür.

## LED Kontrolü

| Açık Parmak Sayısı | Yanan LED Sayısı |
|--------------------|-----------------|
| 0                  | 0               |
| 1                  | 1               |
| 2                  | 2               |
| 3                  | 3               |
| 4                  | 4               |
| 5                  | 4               |

## Kullanılan Donanımlar

- Arduino Uno
- Breadboard
- 4 adet LED
- 4 adet 220 Ω direnç
- Jumper kablolar
- Bilgisayar kamerası

## Arduino Pin Bağlantıları

| LED   | Dijital Pin |
|-------|-------------|
| LED 1 | 6           |
| LED 2 | 5           |
| LED 3 | 4           |
| LED 4 | 2           |

Seri haberleşme hızı: 9600 baud.

## Projeyi Çalıştırma

1. Arduino kodunu Arduino IDE üzerinden karta yükleyin.
2. Serial Monitor'ü kapatın.
3. Proje klasöründe terminali açın.
4. Aşağıdaki komutu çalıştırın:

    npx live-server

5. Chrome veya Edge üzerinden projeyi açın.
6. Arduino'ya Bağlan butonuna basarak ilgili COM portunu seçin.
7. Kamerayı başlatın ve el hareketleriyle LED'leri kontrol edin.

## Proje Hakkında

Bu proje, bilgisayarlı görü ve gömülü sistem teknolojilerini
bir araya getirmek amacıyla geliştirilmiştir.

Parmak sayma algoritması, elin dik ve avuç içinin kameraya
dönük olduğu durumlar için tasarlanmıştır.
## Proje Demosu


https://github.com/user-attachments/assets/16cc9b64-1242-4bd5-ac90-e36761fc5814





