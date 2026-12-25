import { FilesetResolver, HandLandmarker } from
    "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision/vision_bundle.mjs";
const vision = await FilesetResolver.forVisionTasks(
    "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
);

const handLandmarker = await HandLandmarker.createFromOptions(
    vision, {
    baseOptions: {
        modelAssetPath: "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",
        delegate: "CPU"
    },
    runningMode: "VIDEO",
    numHands: 1
}
);
let baslat = document.getElementById("baslat")
let video = document.getElementById("kamera")
let durdur = document.getElementById("durdur")
let baglan = document.getElementById("baglan")
let canvas = document.getElementById("tuval")
let elDurumu = document.getElementById("elDurumu")
let parmakSayisi = document.getElementById("parmakSayisi")
let ledDurumu = document.getElementById("ledDurumu")
let arduinoDurumu = document.getElementById("arduinoDurumu")

let baglam = canvas.getContext("2d")
let port = null
let writer = null
let stream = null
let animId = null
//MediaPipe HandLandmarker, bir eli algıladığında 0'dan 20'ye kadar toplam 21 referans noktası döndürüyor.
//MediaPipe önceden bu numaraları indexlemiştir
//Parmak	   Uç noktası	     Orta eklem
//Başparmak	         4	        2 (MCP)
//İşaret parmağı	 8	        6
//Orta parmak	     12           	10
//Yüzük parmağı	    16	            14
//Serçe parmak	    20	            18
//   | | 8 (y=0.2) parmak ucu
//   | | 6  (y=0.4) parmak eklemi -eger 0.4>0.2  --> parmak acık 
//pamark kapalı ise 0.6>0.4  parmak ucu 0.6 (8 degeri aşağıda kalır) 0.4(6 degeri sabit yukarda kalır)            
function parmakSay(el) {
    let sayi = 0;
    const uclar = [8, 12, 16, 20];
    for (const indeks of uclar) {
        if (el[indeks].y < el[indeks - 2].y) { //el[8].(0.2) < el[8-6].(0.4) : 8 < 6 ise : 0.2<0.4 ise parmaka cık
            //if (el[8].y < el[6].y) { 
            //sayi++;
            //}     //Bu işlemi bütün parmaklar için ayrı ayrı yazmamak adına döngü kullanıyoruz.
            sayi++;
        }
    }
    // Başparmak kontrolü
    if (Math.abs(el[4].x - el[17].x) >
        Math.abs(el[3].x - el[17].x)) {
        sayi++;
    }

    return sayi;
}

function ciz() {

    if (!stream || video.videoWidth === 0 || video.videoHeight === 0) {//kamera akısı(stream )yoksa genişlik ve yükseklik yoksa
        animId = requestAnimationFrame(ciz);//ciz fonksiyonunu bir sonraki ekran yenilemesinden önce çalıştırmasını ister.
        return;
    }

    baglam.setTransform(1, 0, 0, 1, 0, 0);//ile koordinat sistemini normal haline getiriyoruz

    baglam.clearRect(0, 0, canvas.width, canvas.height);//önceki goruntuyu temziliyoruz: görüntünün doğru çizilmesini sağlamak. için

    //clear rect ile Sol üst köşeden, yani (0,0) noktasından başlayarak Canvas'ın tamamını temizliyoruz. Böylece önceki yüz kutuları ve noktalar ekranda kalmıyor.

    baglam.setTransform(
        -canvas.width / video.videoWidth, 0, 0,
        canvas.height / video.videoHeight, canvas.width, 0
    );

    baglam.drawImage(video, 0, 0);

    //baglam:cizim aracları

    const sonuc = handLandmarker.detectForVideo(
        video, performance.now()
    );

    if (sonuc.landmarks.length > 0) {

        const el = sonuc.landmarks[0];//İlk elin 21 noktasını alır. 0. indexten başlar 

        baglam.setTransform(1, 0, 0, 1, 0, 0);//aynalama

        for (const nokta of el) {//	Bütün el noktalarını dolaşır.

            const x = canvas.width - nokta.x * canvas.width;
            const y = nokta.y * canvas.height;

            baglam.fillStyle = "lime";
            baglam.fillRect(x - 2, y - 2, 4, 4);//fillrect dikdortgen cizmke için

            //4×4 piksellik bir kare çiziyor. x - 2 ve y - 2 sayesinde karenin merkezinde kalır.
        }
        const sayi = parmakSay(el);// parmak say fonksiyonuna 21 el noktası gönderiyoruz
        elDurumu.textContent = "El algılandı";// parmak sayısı artınca HTML ekranını güncelliyoruz
        parmakSayisi.textContent = sayi;

        const ledSayisi = Math.min(sayi, 4); //4 led oldugu için

        ledDurumu.textContent = ledSayisi + " LED aktif";
        komutGonder(String(ledSayisi));

    } else {

        elDurumu.textContent = "El algılanmadı";//el algılanmadıgında  ekrnadkai degerleri sıfırlıyoruz
        parmakSayisi.textContent = "0";
        ledDurumu.textContent = "Kapalı";

        komutGonder("0");
    }

    animId = requestAnimationFrame(ciz);
}

baslat.addEventListener("click", async () => {

    baslat.disabled = true;

    try {
        stream = await navigator.mediaDevices.getUserMedia({
            video: { width: 640, height: 480, facingMode: "user" },
        });

        // Kamera akışını video elemanına aktarma
        video.srcObject = stream; //kamera akışını aktarma

        // Videoyu oynatma
        //video.style.width = "640px";//video boyutunu 640 genişlik  480 yükseklik olarak ayarla
        //video.style.height = "480px";

        await video.play();

        durdur.disabled = false; // Durdur butonunu etkinleştirme

        ciz();

    } catch (err) {
        console.log(err);

        if (stream) {
            stream.getTracks().forEach((track) => track.stop());
            stream = null;
        }

        video.srcObject = null;
        baslat.disabled = false;
        durdur.disabled = true;
    }
});

durdur.addEventListener("click", () => {

    if (animId !== null) {

        // Animasyonu durdur
        cancelAnimationFrame(animId)
        animId = null;
    }

    // Videoyu duraklat
    video.pause()

    if (stream) {
        stream.getTracks().forEach((track) => track.stop()); // medya kanallarının dizisini getir gettrack ile dizikdeki her medya kanalını sırayla track değişkenine veiri for each ile
        stream = null;
    }

    video.srcObject = null

    baglam.setTransform(1, 0, 0, 1, 0, 0);
    baglam.clearRect(0, 0, canvas.width, canvas.height);

    // Video kaynağını temizle
    // Canvas koordinat sistemini sıfırla
    // Canvas'ı temizle
    // Durdur butonunu pasif yap

    durdur.disabled = true; //durdur butonunu pasif yap
    baslat.disabled = false;

    elDurumu.textContent = "Bekleniyor";
    parmakSayisi.textContent = "0";
    ledDurumu.textContent = "Kapalı";
    komutGonder("0");
});
baglan.addEventListener("click", async () => {
    try {
        port = await navigator.serial.requestPort();

        await port.open({ baudRate: 9600 });

        writer = port.writable.getWriter();

        arduinoDurumu.textContent = "Bağlandı";
        arduinoDurumu.style.color = "lime";

    } catch (err) {
        console.log(err);
    }
});
let sonKomut = null;

async function komutGonder(komut) {
    if (writer === null || sonKomut === komut) {
        return;
    }

    sonKomut = komut;

    try {
        await writer.write(new TextEncoder().encode(komut));

        console.log("Arduino'ya gönderildi:", komut);

    } catch (err) {
        sonKomut = null;
        console.log(err);
    }
}