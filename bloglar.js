const blogYazilari = [

  {
    id: "vazgecmek",
    baslik: "Şimdi Vazgeçersen Geriye Döneceksin",
    dosya: "blog4.html",
    gorsel: "blog4.png",
    tarih: null,
    sira: 1,
    yayinlandi: true
  },

  {
    id: "baslayamamak",
    baslik: "Başlayamamaktan Nasıl Kurtulurum?",
    dosya: "blog5.html",
    gorsel: "blog5.png",
    tarih: null,
    sira: 2,
    yayinlandi: true
  },

  {
    id: "basarili-olmak",
    baslik: "Nasıl Başarılı Olurum?",
    dosya: "blog6.html",
    gorsel: "blog6.png",
    tarih: null,
    sira: 3,
    yayinlandi: true
  },

  {
    id: "kararsizlik",
    baslik: "Kararsızlıktan Nasıl Kurtulabilirim?",
    dosya: "blog7.html",
    gorsel: "blog7.png",
    tarih: null,
    sira: 4,
    yayinlandi: true
  },

  {
    id: "aliskanliklar",
    baslik: "Alışkanlıklarımdan Nasıl Kurtulurum?",
    dosya: "blog3.html",
    gorsel: "blog3.png",
    tarih: null,
    sira: 5,
    yayinlandi: true
  },

  {
    id: "sanssizlik",
    baslik: "Neden Çok Şanssızım?",
    dosya: "blog2.html",
    gorsel: "blog2.png",
    tarih: null,
    sira: 6,
    yayinlandi: true
  },

  {
    id: "ozguven",
    baslik: "Kendime Nasıl Güvenirim?",
    dosya: "blog1.html",
    gorsel: "blog1.png",
    tarih: null,
    sira: 7,
    yayinlandi: true
  }

];


function yayimlananYazilariGetir() {

  return blogYazilari.filter(function(yazi) {

    return yazi.yayinlandi === true;

  });

}


function yazilariSirala(yazilar) {

  return [...yazilar].sort(function(a, b) {

    return b.sira - a.sira;

  });

}


function sonYaziyiGetir() {

  const yazilar = yazilariSirala(
    yayimlananYazilariGetir()
  );

  if (yazilar.length > 0) {
    return yazilar[0];
  }

  return null;

}
