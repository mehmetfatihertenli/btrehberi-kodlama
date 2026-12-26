// Kodlama sayfasındaki liste buradan gelir.
//
// Yeni bir şey eklemek için:
//   1. Dosyalarını bu depoya bir klasör olarak at. Örnek: ornek-klasor/index.html
//   2. Aşağıdaki köşeli parantezin içine bir kayıt ekle:
//
//   { ad: 'Görünecek ad', aciklama: 'Kısa açıklama', adres: 'ornek-klasor/', konu: '7. sınıf' },
//
// ad ve adres zorunlu. aciklama, konu ve tarih ('2027-01-15') isteğe bağlı.
// Konu yazarsan listenin üstünde filtre düğmeleri çıkar. Tarih yazarsan en yeni kayıt başa gelir.
//
// Kartta resim çıksın istersen klasörüne kapak.jpg koy (1280x800) ve satıra ekle: resim: 'ornek-klasor/kapak.jpg'

window.ICERIK = [
  {ad: "Online kodlama", aciklama: "Blokları diz, arabayı bitiş bayrağına sür. 100 bölüm, altı 3B dünya. Bölüm geçtikçe garajda yeni parçalar açılır.", adres: "online-kodlama/", konu: "Online", resim: "online-kodlama/kapak.jpg"},
  {ad: "Dans eden panda", aciklama: "Panda yürüsün, zıplasın, ritim tutsun. Sıralama ve döngüyle ilk animasyonun. 5. sınıf.", adres: "mblock-dans-eden-panda/", konu: "mBlock", resim: "mblock-dans-eden-panda/kapak.jpg"},
  {ad: "Meyve yakala", aciklama: "Gökten düşen elmaları sepetle yakala, puan topla. Değişken ve rastgele sayı. 5. ve 6. sınıf.", adres: "mblock-meyve-yakala/", konu: "mBlock", resim: "mblock-meyve-yakala/kapak.jpg"},
  {ad: "Labirentten çık", aciklama: "Ok tuşlarıyla labirentte ilerle, duvara değersen başa dön. Koşul ve renk algılama. 6. sınıf.", adres: "mblock-labirent/", konu: "mBlock", resim: "mblock-labirent/kapak.jpg"},
  {ad: "Çarpım yarışı", aciklama: "Panda sana çarpma soruları sorsun, doğru cevapları saysın. Soru, cevap ve işlemler. 6. ve 7. sınıf.", adres: "mblock-carpim-yarisi/", konu: "mBlock", resim: "mblock-carpim-yarisi/kapak.jpg"},
  {ad: "Makineyi eğit: taş, kâğıt, makas", aciklama: "Kameraya elini göster, kendi yapay zekâ modelin tanısın. Makine öğrenmesine ilk adım. 7. ve 8. sınıf.", adres: "mblock-makineyi-egit/", konu: "mBlock", resim: "mblock-makineyi-egit/kapak.jpg"},
  {ad: "Aklımdaki sayı kaç?", aciklama: "Bilgisayar 1 ile 100 arasında bir sayı tutsun, sen en az tahminde bul. Döngü ve koşul. 7. sınıf.", adres: "python-sayi-tahmin/", konu: "Python", resim: "python-sayi-tahmin/kapak.jpg"},
  {ad: "Şifreli mesaj", aciklama: "Sezar’ın 2000 yıllık şifresini Türk alfabesiyle yaz, arkadaşına gizli mesaj gönder. 7. ve 8. sınıf.", adres: "python-sifreli-mesaj/", konu: "Python", resim: "python-sifreli-mesaj/kapak.jpg"},
  {ad: "Kaplumbağa ile desen", aciklama: "Birkaç satır kodla dönen kareler çiz, açıyı değiştirince deseni izle. Turtle ve döngü. 8. sınıf.", adres: "python-kaplumbaga-desen/", konu: "Python", resim: "python-kaplumbaga-desen/kapak.jpg"},
  {ad: "Not grafiği", aciklama: "Notlarını listeye koy, ortalamanı bul, ekrana çubuk grafik çiz. Liste ve fonksiyon. 8. ve 9. sınıf.", adres: "python-not-grafigi/", konu: "Python", resim: "python-not-grafigi/kapak.jpg"},
  {ad: "Kelimeyi bul", aciklama: "Gizli bilişim kelimesini harf harf aç, altı hakkın var. Liste, döngü ve fonksiyon bir arada. 9. sınıf.", adres: "python-kelimeyi-bul/", konu: "Python", resim: "python-kelimeyi-bul/kapak.jpg"},
  {ad: "Trafik ışığı", aciklama: "Üç LED ile gerçek bir trafik ışığı kur. Çıkış pinleri ve zamanlama. 8. ve 9. sınıf.", adres: "arduino-trafik-isigi/", konu: "Arduino", resim: "arduino-trafik-isigi/kapak.jpg"},
  {ad: "Tepki süren kaç milisaniye?", aciklama: "LED yanınca düğmeye bas, süreni ölç, sınıf birincisini bul. Düğme ve millis. 9. sınıf.", adres: "arduino-tepki-suresi/", konu: "Arduino", resim: "arduino-tepki-suresi/kapak.jpg"},
  {ad: "Kendi yanan gece lambası", aciklama: "Oda kararınca LED kendiliğinden yansın. Işık sensörü ve analog okuma. 9. sınıf.", adres: "arduino-gece-lambasi/", konu: "Arduino", resim: "arduino-gece-lambasi/kapak.jpg"},
  {ad: "Park sensörü", aciklama: "Engele yaklaştıkça daha hızlı öten bir sensör yap. Ultrasonik ölçüm ve ses. 9. ve 10. sınıf.", adres: "arduino-park-sensoru/", konu: "Arduino", resim: "arduino-park-sensoru/kapak.jpg"},
  {ad: "Otomatik otopark bariyeri", aciklama: "Araba yaklaşınca kalkan, geçince inen bir bariyer kur. Servo motor ve sensör birlikte. 10. sınıf.", adres: "arduino-otomatik-bariyer/", konu: "Arduino", resim: "arduino-otomatik-bariyer/kapak.jpg"},
];
