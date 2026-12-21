const worlds = [
  ['afrika', 'Sahara'], ['sydamerika', 'Junglen'], ['nordamerika', 'Skoven'],
  ['europa', 'Holland og Alperne'], ['asien', 'Neonbyen'], ['australien', 'Outbacken'],
  ['antarktis', 'Isen'], ['rusland', 'Rusland · Den hemmelige base'],
  ['maanen', 'Månen · Kraterne'], ['mars', 'Mars · Den røde ørken']
];
const gallery = document.querySelector('#courses');
const select = gallery.querySelector('select');
const scene = gallery.querySelector('img');
let index = 0;
worlds.forEach(([, name], i) => select.add(new Option((i + 1) + '. ' + name, i)));

function showHole(n) {
  const count = worlds.length * 10;
  index = (n + count) % count;
  select.selectedIndex = Math.floor(index / 10);
  const [id, name] = worlds[select.selectedIndex];
  const hole = index % 10 + 1;
  scene.alt = name + ', hul ' + hole;
  scene.src = 'img/baner/' + id + '-' + hole + '.webp';
  document.querySelector('#position').textContent = 'Hul ' + hole + ' af 10';
}
select.onchange = () => showHole(select.selectedIndex * 10);
document.querySelector('#prev').onclick = () => showHole(index - 1);
document.querySelector('#next').onclick = () => showHole(index + 1);
gallery.onkeydown = event => {
  if (event.target === select) return;
  if (event.key === 'ArrowLeft') showHole(index - 1);
  if (event.key === 'ArrowRight') showHole(index + 1);
};
document.querySelectorAll('[data-open]').forEach(button => {
  const dialog = document.getElementById(button.dataset.open);
  button.onclick = () => {
    if (dialog === gallery) showHole(index);
    dialog.showModal();
  };
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.onclick = event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  };
});
// Vis vejledningen, når download starter, for macOS blokerer spillet ved første åbning.
document.querySelector('.download').addEventListener('click', () => {
  document.querySelector('#install').showModal();
});
