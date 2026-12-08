// 1. Döviz Hesaplama
const dolarHesapla = (tl, kur) => tl / kur;

const soru1 = () => {
  let tl = Number(document.getElementById("s1-tl").value);
  let kur = Number(document.getElementById("s1-kur").value);
  let sonuc = dolarHesapla(tl, kur);

  document.getElementById("sonuc1").innerHTML =
    "Para: " + tl + " TL<br>Dolar kuru: " + kur + " TL<br>Sonuç: " + sonuc.toFixed(2) + " Dolar";
};

// 2. KDV'li Fiyat Hesaplama
const kdvliFiyatHesapla = (fiyat, kdvOrani) => fiyat + (fiyat * kdvOrani) / 100;

const soru2 = () => {
  let fiyat = Number(document.getElementById("s2-fiyat").value);
  let kdv = Number(document.getElementById("s2-kdv").value);
  let sonuc = kdvliFiyatHesapla(fiyat, kdv);

  document.getElementById("sonuc2").innerHTML =
    "Ürün fiyatı: " + fiyat + " TL<br>KDV oranı: %" + kdv + "<br>KDV dahil fiyat: " + sonuc + " TL";
};

// 3. İndirimli Fiyat Hesaplama
const indirimHesapla = (fiyat, oran) => fiyat - (fiyat * oran) / 100;

const soru3 = () => {
  let fiyat = Number(document.getElementById("s3-fiyat").value);
  let oran = Number(document.getElementById("s3-indirim").value);
  let indirim = (fiyat * oran) / 100;
  let odenecek = indirimHesapla(fiyat, oran);

  document.getElementById("sonuc3").innerHTML =
    "Ürün fiyatı: " + fiyat + " TL<br>İndirim oranı: %" + oran + "<br>İndirim miktarı: " + indirim + " TL<br>Ödenecek tutar: " + odenecek + " TL";
};

// 4. Yakıt Maliyeti Hesaplama
const yakitMaliyetiHesapla = (mesafe, tuketim, litreFiyati) => {
  let ihtiyac = (mesafe / 100) * tuketim;
  return ihtiyac * litreFiyati;
};

const soru4 = () => {
  let mesafe = Number(document.getElementById("s4-mesafe").value);
  let tuketim = Number(document.getElementById("s4-tuketim").value);
  let litreFiyati = Number(document.getElementById("s4-fiyat").value);
  let ihtiyac = (mesafe / 100) * tuketim;
  let toplam = yakitMaliyetiHesapla(mesafe, tuketim, litreFiyati);

  document.getElementById("sonuc4").innerHTML =
    "Mesafe: " + mesafe + " km<br>Tüketim: " + tuketim + " litre / 100 km<br>Yakıt fiyatı: " + litreFiyati + " TL<br>Yakıt ihtiyacı: " + ihtiyac + " litre<br>Toplam maliyet: " + toplam + " TL";
};

// 5. Elektrik Faturası Hesaplama
const faturaHesapla = (kwh, ucret) => kwh * ucret;

const soru5 = () => {
  let kwh = Number(document.getElementById("s5-kwh").value);
  let ucret = Number(document.getElementById("s5-ucret").value);
  let toplam = faturaHesapla(kwh, ucret);
  let mesaj = "";

  if (kwh > 250) {
    mesaj = "Yüksek elektrik tüketimi!";
  } else {
    mesaj = "Elektrik tüketiminiz normal.";
  }

  document.getElementById("sonuc5").innerHTML =
    "Toplam fatura: " + toplam + " TL<br>" + mesaj;
};

// 6. Kargo Ücreti Hesaplama
const kargoHesapla = (sepet) => {
  if (sepet >= 1000) {
    return 0;
  } else if (sepet >= 500) {
    return 50;
  } else {
    return 100;
  }
};

const soru6 = () => {
  let sepet = Number(document.getElementById("s6-sepet").value);
  let kargo = kargoHesapla(sepet);
  let toplam = sepet + kargo;

  document.getElementById("sonuc6").innerHTML =
    "Kargo ücreti: " + kargo + " TL<br>Kargo dahil toplam: " + toplam + " TL";
};

// 7. Otopark Ücreti Hesaplama
const otoparkUcretiHesapla = (saat) => {
  if (saat <= 2) {
    return 50;
  } else if (saat <= 5) {
    return 100;
  } else if (saat <= 10) {
    return 150;
  } else {
    return 200;
  }
};

const soru7 = () => {
  let saat = Number(document.getElementById("s7-saat").value);
  let ucret = otoparkUcretiHesapla(saat);

  document.getElementById("sonuc7").innerHTML = "Ödenecek tutar: " + ucret + " TL";
};

// 8. İnternet Paketi Kullanım Kontrolü
const kalanInternetHesapla = (paket, kullanilan) => paket - kullanilan;

const kullanimDurumu = (paket, kullanilan) => {
  let oran = (kullanilan / paket) * 100;
  if (oran < 80) {
    return "İnternet kullanımınız normal.";
  } else if (oran < 100) {
    return "Paketiniz bitmek üzere.";
  } else {
    return "İnternet paketiniz tükendi.";
  }
};

const soru8 = () => {
  let paket = Number(document.getElementById("s8-paket").value);
  let kullanilan = Number(document.getElementById("s8-kullanilan").value);
  let kalan = kalanInternetHesapla(paket, kullanilan);
  let durum = kullanimDurumu(paket, kullanilan);

  document.getElementById("sonuc8").innerHTML =
    "Kalan internet: " + kalan + " GB<br>" + durum;
};

// 9. Taksi Ücreti Hesaplama
const taksiUcretiHesapla = (mesafe) => {
  let ucret = 40 + mesafe * 25;
  if (ucret < 120) {
    return 120;
  }
  return ucret;
};

const soru9 = () => {
  let mesafe = Number(document.getElementById("s9-mesafe").value);
  let ucret = taksiUcretiHesapla(mesafe);

  document.getElementById("sonuc9").innerHTML =
    "Gidilen mesafe: " + mesafe + " km<br>Hesaplanan ücret: " + ucret + " TL";
};

// 10. Restoran Hesap Paylaştırma
const bahsisHesapla = (hesap, oran) => (hesap * oran) / 100;
const toplamHesapla = (hesap, bahsis) => hesap + bahsis;
const kisiBasiHesapla = (toplam, kisi) => toplam / kisi;

const soru10 = () => {
  let hesap = Number(document.getElementById("s10-hesap").value);
  let oran = Number(document.getElementById("s10-bahsis").value);
  let kisi = Number(document.getElementById("s10-kisi").value);

  if (kisi <= 0) {
    document.getElementById("sonuc10").innerHTML = "Hata: Kişi sayısı 0 veya negatif olamaz!";
    return;
  }

  let bahsis = bahsisHesapla(hesap, oran);
  let toplam = toplamHesapla(hesap, bahsis);
  let kisiBasi = kisiBasiHesapla(toplam, kisi);

  document.getElementById("sonuc10").innerHTML =
    "Hesap: " + hesap + " TL<br>Bahşiş: %" + oran + "<br>Kişi sayısı: " + kisi + "<br>Bahşiş tutarı: " + bahsis + " TL<br>Toplam hesap: " + toplam + " TL<br>Kişi başına: " + kisiBasi + " TL";
};