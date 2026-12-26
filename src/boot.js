// Starts the page: a loading notice while the dog arrives, and a plain message if he cannot be shown.
const $ = (id) => document.getElementById(id), notice = $('notice');
function fail(message) {
  notice.className = 'notice failed'; notice.querySelector('p').textContent = message;
  $('again').hidden = false; $('again').onclick = () => location.reload();
}
try {
  if (!document.createElement('canvas').getContext('webgl2')) throw Object.assign(new Error('No WebGL 2'), { plain: 'This page draws in 3D, and this browser has WebGL turned off or does not support it.' });
  await import('./main.js');
  document.querySelector('canvas').addEventListener('webglcontextlost', () => fail('The graphics stopped. Reload to carry on.'));
  requestAnimationFrame(() => requestAnimationFrame(() => notice.classList.add('done')));   // once the first frame is up
} catch (e) {
  console.error(e); document.body.classList.add('busy'); fail(e.plain ?? 'The dog could not be loaded. Check your connection and try again.');
}
