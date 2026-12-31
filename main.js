/*
========================================
MERT ÇÖĞÜRCÜ BLOG
ANA SAYFA İŞLEMLERİ
========================================
*/

document.addEventListener("DOMContentLoaded", function () {

  // SON YAYIMLANAN YAZIYI BUL

  const sonYazi = sonYaziyiGetir();

  const sonYaziButon =
    document.getElementById("son-yazi-buton");

  const sonYaziBaslik =
    document.getElementById("son-yazi-baslik");

  // SON YAZI BUTONUNU GÜNCELLE

  if (sonYazi && sonYaziButon && sonYaziBaslik) {

    sonYaziButon.href = sonYazi.dosya;

    sonYaziBaslik.textContent = sonYazi.baslik;

  }


  // BLOG KARTLARINI OLUŞTUR

  const blogListesi =
    document.getElementById("blog-listesi");

  if (!blogListesi) {
    return;
  }

  const yazilar = yazilariSirala(
    yayimlananYazilariGetir()
  );

  yazilar.forEach(function (yazi) {

    // BLOG KARTI

    const kart = document.createElement("article");

    kart.className = "post-card";


    // FOTOĞRAF BAĞLANTISI

    const fotoLink = document.createElement("a");

    fotoLink.className = "post-image-link";

    fotoLink.href = yazi.dosya;


    // FOTOĞRAF

    const foto = document.createElement("img");

    foto.src = yazi.gorsel;

    foto.alt = yazi.baslik;

    foto.loading = "lazy";

    fotoLink.appendChild(foto);


    // YAZI BİLGİLERİ

    const bilgi = document.createElement("div");

    bilgi.className = "post-info";


    // YAZI BAŞLIĞI

    const baslik = document.createElement("h3");

    const baslikLink = document.createElement("a");

    baslikLink.href = yazi.dosya;

    baslikLink.textContent = yazi.baslik;

    baslik.appendChild(baslikLink);


    // YAZIYI OKU BAĞLANTISI

    const okuLink = document.createElement("a");

    okuLink.className = "read-link";

    okuLink.href = yazi.dosya;

    okuLink.textContent = "Yazıyı Oku →";


    // KARTI TAMAMLA

    bilgi.appendChild(baslik);

    bilgi.appendChild(okuLink);

    kart.appendChild(fotoLink);

    kart.appendChild(bilgi);


    // ANA SAYFAYA EKLE

    blogListesi.appendChild(kart);

  });

});