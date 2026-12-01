// ===== Mobil menü (tüm sayfalarda) =====
const menuDugmesi = document.querySelector('.menu-dugmesi');
const anaMenu = document.querySelector('.ana-menu');

if (menuDugmesi && anaMenu) {
  menuDugmesi.addEventListener('click', () => {
    anaMenu.classList.toggle('acik');
  });
}

// ===== Projeler sayfası: data.json'dan projeleri çekme =====
const durumMesaji = document.querySelector('#durum-mesaji');
const projeKartlari = document.querySelector('#proje-kartlari');
let tumProjeler = [];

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
    durumMesaji.textContent = '';
    projeleriGoster(tumProjeler);
  } catch (hata) {
    durumMesaji.textContent = 'Projeler yüklenemedi. Lütfen daha sonra tekrar deneyin.';
    console.error(hata);
  }
}

if (durumMesaji && projeKartlari) {
  projeleriYukle();
}

// ===== Projeler sayfası: arama =====
const aramaKutusu = document.querySelector('#arama-kutusu');

// Projenin adında, açıklamasında veya teknolojilerinde aranan metin geçiyor mu?
function projeAramayaUyuyorMu(proje, arananMetin) {
  const birlesikMetin = [proje.ad, proje.aciklama, ...proje.teknolojiler]
    .join(' ')
    .toLocaleLowerCase('tr');
  return birlesikMetin.includes(arananMetin);
}

if (aramaKutusu) {
  aramaKutusu.addEventListener('input', () => {
    const arananMetin = aramaKutusu.value.trim().toLocaleLowerCase('tr');
    const eslesenProjeler = tumProjeler.filter((proje) =>
      projeAramayaUyuyorMu(proje, arananMetin)
    );
    projeleriGoster(eslesenProjeler);
  });
}
