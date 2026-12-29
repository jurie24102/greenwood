const gallery = document.querySelector('.gallery');
const caption = document.getElementById('caption');
const photo = document.getElementById('scene');
const scenes = [
  ['lodge', caption.textContent, photo.alt],
  ['windmill', 'Windmill yard', 'A timber yard and windmill beside the river'],
  ['glasshouse', 'Orchard glasshouse', 'A glasshouse with a pitched roof beside a timber cottage'],
  ['ford', 'Amber Ford', 'The path over Amber Ford leading up to the watchtower'],
  ['furnace', 'Working hearth', 'A lit campfire and furnaces beside the brook at dusk'],
  ['moonlight', 'After sundown', 'Warm light shining through the lodge windows under the moon']
];

let current = 0;
gallery.hidden = false;
gallery.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  current = (current + Number(button.dataset.step) + scenes.length) % scenes.length;
  const [file, title, description] = scenes[current];
  photo.src = 'img/' + file + '.jpg';
  photo.alt = description;
  caption.textContent = title;
});
