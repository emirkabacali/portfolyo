// ===== Mobil menü (tüm sayfalarda) =====
const menuDugmesi = document.querySelector('.menu-dugmesi');
const anaMenu = document.querySelector('.ana-menu');

if (menuDugmesi && anaMenu) {
  menuDugmesi.addEventListener('click', () => {
    const acikMi = anaMenu.classList.toggle('acik');
    menuDugmesi.setAttribute('aria-expanded', String(acikMi)); // ekran okuyucuya menünün durumunu bildirir
  });
}

// ===== Açık/koyu tema (tüm sayfalarda) =====
const temaDugmesi = document.querySelector('.tema-dugmesi');
const TEMA_ANAHTARI = 'temaTercihi'; // localStorage anahtarı

// Temayı uygular ve düğme yazısını bir sonraki seçeneğe göre ayarlar
function temayiUygula(tema) {
  const acikMi = tema === 'acik';
  document.body.classList.toggle('acik-tema', acikMi);
  temaDugmesi.textContent = acikMi ? 'Koyu tema' : 'Açık tema';
}

if (temaDugmesi) {
  temayiUygula(localStorage.getItem(TEMA_ANAHTARI) || 'koyu');
  temaDugmesi.addEventListener('click', () => {
    const yeniTema = document.body.classList.contains('acik-tema') ? 'koyu' : 'acik';
    temayiUygula(yeniTema);
    localStorage.setItem(TEMA_ANAHTARI, yeniTema);
  });
}

// ===== Projeler sayfası: data.json'dan projeleri çekme =====
const durumMesaji = document.querySelector('#durum-mesaji');
const projeKartlari = document.querySelector('#proje-kartlari');
const aramaKutusu = document.querySelector('#arama-kutusu');
const filtreDugmeleri = document.querySelector('#filtre-dugmeleri');
let tumProjeler = [];
let projelerYuklendi = false; // veri gelmeden arama/filtre listeyi değiştirmesin
let seciliTeknoloji = 'Tümü';

// Tek bir proje için article kartı oluşturur (createElement + textContent)
function projeKartiOlustur(proje) {
  const kart = document.createElement('article');
  kart.classList.add('proje-karti');

  const baslik = document.createElement('h2');
  baslik.textContent = proje.ad;
  kart.appendChild(baslik);

  const aciklama = document.createElement('p');
  aciklama.textContent = proje.aciklama;
  kart.appendChild(aciklama);

  const teknolojiListesi = document.createElement('ul');
  teknolojiListesi.classList.add('teknolojiler');
  proje.teknolojiler.forEach((teknoloji) => {
    const teknolojiOgesi = document.createElement('li');
    teknolojiOgesi.textContent = teknoloji;
    teknolojiListesi.appendChild(teknolojiOgesi);
  });
  kart.appendChild(teknolojiListesi);

  if (proje.link) {
    const baglanti = document.createElement('a');
    baglanti.href = proje.link;
    baglanti.textContent = 'Projeyi incele';
    kart.appendChild(baglanti);
  }

  return kart;
}

// Verilen proje dizisini kart olarak ekrana basar
function projeleriGoster(projeler) {
  projeKartlari.replaceChildren();
  if (projeler.length === 0) {
    durumMesaji.textContent = 'Aramanıza uygun proje bulunamadı.';
    return;
  }
  durumMesaji.textContent = '';
  projeler.forEach((proje) => {
    projeKartlari.appendChild(projeKartiOlustur(proje));
  });
}

async function projeleriYukle() {
  durumMesaji.textContent = 'Projeler yükleniyor...';
  try {
    const yanit = await fetch('data.json');
    if (!yanit.ok) {
      throw new Error('Veri alınamadı: ' + yanit.status);
    }
    tumProjeler = await yanit.json();
    projelerYuklendi = true;
    durumMesaji.textContent = '';
    if (filtreDugmeleri) {
      filtreDugmeleriniOlustur();
    }
    listeyiGuncelle(); // yüklenirken kutuya yazılmış bir arama varsa onu da uygular
  } catch (hata) {
    durumMesaji.textContent = 'Projeler yüklenemedi. Lütfen daha sonra tekrar deneyin.';
    console.error(hata);
  }
}

if (durumMesaji && projeKartlari) {
  projeleriYukle();
}

// ===== Projeler sayfası: arama ve teknoloji filtresi =====

// Projenin adında, açıklamasında veya teknolojilerinde aranan metin geçiyor mu?
function projeAramayaUyuyorMu(proje, arananMetin) {
  const birlesikMetin = [proje.ad, proje.aciklama, ...proje.teknolojiler]
    .join(' ')
    .toLocaleLowerCase('tr').replaceAll('ı', 'i');
  return birlesikMetin.includes(arananMetin);
}

// Proje seçili teknolojiyi kullanıyor mu? ("Tümü" seçiliyse her proje uyar)
function projeFiltreyeUyuyorMu(proje) {
  return seciliTeknoloji === 'Tümü' || proje.teknolojiler.includes(seciliTeknoloji);
}

// Arama metnine ve seçili teknolojiye göre listeyi yeniden oluşturur
function listeyiGuncelle() {
  if (!projelerYuklendi) {
    return; // "yükleniyor" veya hata mesajı ekranda kalsın
  }
  const arananMetin = aramaKutusu.value.trim().toLocaleLowerCase('tr').replaceAll('ı', 'i'); // büyük I → ı olunca eşleşme bozulmasın
  const eslesenProjeler = tumProjeler.filter((proje) =>
    projeAramayaUyuyorMu(proje, arananMetin) && projeFiltreyeUyuyorMu(proje)
  );
  projeleriGoster(eslesenProjeler);
}

// Projelerdeki teknolojilerden (tekrarsız) filtre düğmelerini oluşturur
function filtreDugmeleriniOlustur() {
  const teknolojiler = ['Tümü', ...new Set(tumProjeler.flatMap((proje) => proje.teknolojiler))];
  filtreDugmeleri.replaceChildren();
  teknolojiler.forEach((teknoloji) => {
    const dugme = document.createElement('button');
    dugme.type = 'button';
    dugme.classList.add('filtre-dugmesi');
    dugme.classList.toggle('secili', teknoloji === seciliTeknoloji);
    dugme.setAttribute('aria-pressed', String(teknoloji === seciliTeknoloji));
    dugme.dataset.teknoloji = teknoloji;
    dugme.textContent = teknoloji;
    filtreDugmeleri.appendChild(dugme);
  });
}

if (aramaKutusu) {
  aramaKutusu.addEventListener('input', listeyiGuncelle);
}

// Filtre düğmesine tıklanınca o teknolojiyi seçer (tek dinleyici, olay yetkilendirme)
if (filtreDugmeleri) {
  filtreDugmeleri.addEventListener('click', (event) => {
    const tiklanan = event.target.closest('.filtre-dugmesi');
    if (!tiklanan) {
      return;
    }
    seciliTeknoloji = tiklanan.dataset.teknoloji;
    filtreDugmeleri.querySelectorAll('.filtre-dugmesi').forEach((dugme) => {
      const seciliMi = dugme === tiklanan;
      dugme.classList.toggle('secili', seciliMi);
      dugme.setAttribute('aria-pressed', String(seciliMi));
    });
    listeyiGuncelle();
  });
}

// ===== İletişim sayfası: form doğrulama =====
const iletisimFormu = document.querySelector('#iletisim-formu');
const basariMesaji = document.querySelector('#basari-mesaji');
const TASLAK_ANAHTARI = 'iletisimTaslagi'; // localStorage anahtarı

// Bir alan için hata mesajını döndürür; alan geçerliyse boş metin döndürür
function hataMesajiBul(alan) {
  const deger = alan.value.trim();
  if (alan.required && deger === '') {
    return 'Bu alan boş bırakılamaz.';
  }
  if (alan.minLength > 0 && deger.length < alan.minLength) {
    return 'En az ' + alan.minLength + ' karakter girmelisiniz.';
  }
  if (alan.validity.typeMismatch) {
    return 'Lütfen geçerli bir e-posta adresi girin.';
  }
  return '';
}

// Alanı kontrol eder, mesajı alanın altındaki öğeye yazar
function alaniDogrula(alan) {
  const hataOgesi = document.querySelector('#' + alan.id + '-hata');
  const mesaj = hataMesajiBul(alan);
  hataOgesi.textContent = mesaj;
  if (mesaj) {
    alan.classList.add('hatali');
    alan.setAttribute('aria-invalid', 'true');
    return false;
  }
  alan.classList.remove('hatali');
  alan.removeAttribute('aria-invalid');
  return true;
}

// Formdaki tüm alanları kontrol eder; hepsi geçerliyse true döndürür
function formuDogrula() {
  let formGecerli = true;
  iletisimFormu.querySelectorAll('input, textarea').forEach((alan) => {
    if (!alaniDogrula(alan)) {
      formGecerli = false;
    }
  });
  return formGecerli;
}

if (iletisimFormu && basariMesaji) {
  iletisimFormu.addEventListener('submit', (event) => {
    event.preventDefault();
    basariMesaji.textContent = '';
    if (formuDogrula()) {
      basariMesaji.textContent = 'Teşekkürler! Mesajınız başarıyla alındı.';
      iletisimFormu.reset();
      localStorage.removeItem(TASLAK_ANAHTARI);
    }
  });

  // Hatalı bir alan düzeltilince hata mesajı hemen temizlensin
  iletisimFormu.addEventListener('input', (event) => {
    if (event.target.classList.contains('hatali')) {
      alaniDogrula(event.target);
    }
  });
}

// ===== İletişim sayfası: form taslağını localStorage'da saklama =====

// Formdaki değerleri nesne olarak localStorage'a kaydeder
function taslagiKaydet() {
  const taslak = {
    ad: iletisimFormu.ad.value,
    eposta: iletisimFormu.eposta.value,
    mesaj: iletisimFormu.mesaj.value
  };
  localStorage.setItem(TASLAK_ANAHTARI, JSON.stringify(taslak));
}

// Kayıtlı taslak varsa alanlara geri yazar
function taslagiYukle() {
  const kayitliTaslak = localStorage.getItem(TASLAK_ANAHTARI);
  if (!kayitliTaslak) {
    return;
  }
  try {
    const taslak = JSON.parse(kayitliTaslak);
    iletisimFormu.ad.value = taslak.ad || '';
    iletisimFormu.eposta.value = taslak.eposta || '';
    iletisimFormu.mesaj.value = taslak.mesaj || '';
  } catch (hata) {
    // Kayıt bozulmuşsa sil; form boş başlar ve taslak kaydı çalışmaya devam eder
    localStorage.removeItem(TASLAK_ANAHTARI);
    console.error(hata);
  }
}

if (iletisimFormu) {
  taslagiYukle();
  iletisimFormu.addEventListener('input', taslagiKaydet);
}
