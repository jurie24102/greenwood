const gallery = document.querySelector('.gallery');
const caption = document.getElementById('caption');
const photo = document.getElementById('scene');
const sharp = document.getElementById('sharp');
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
  const sizes = type => ['640', '1040', 'full'].map(size =>
    `img/${file}-${size}.${type} ${size === 'full' ? (file === 'ford' ? 1120 : 1680) : size}w`).join(', ');
  sharp.srcset = sizes('avif');
  photo.srcset = sizes('webp');
  photo.alt = description;
  caption.textContent = title;
});
