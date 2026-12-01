// ===== Mobil menü (tüm sayfalarda) =====
const menuDugmesi = document.querySelector('.menu-dugmesi');
const anaMenu = document.querySelector('.ana-menu');

if (menuDugmesi && anaMenu) {
  menuDugmesi.addEventListener('click', () => {
    anaMenu.classList.toggle('acik');
  });
}
