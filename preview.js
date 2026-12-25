const el = selector => document.querySelector(selector);
const variants = Array.from(document.querySelectorAll('nav a'));
const sizes = document.querySelectorAll('[data-width]');
const stage = el('#stage');
const motion = el('#motion');
let width = 390;
let still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let selected, frame, table, noticeTimer;
const observer = new ResizeObserver(fit);
observer.observe(el('section'));

function notify(message) {
  const notice = el('#notice');
  notice.textContent = message;
  notice.hidden = false;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { notice.hidden = true; }, 2300);
}

// Render at desktop width even when the physical viewport is narrower.
function fit() {
  if (!frame) return;
  const available = stage.clientWidth;
  const actual = width === 390 ? Math.min(available, width) : width;
  const scale = Math.min(1, available / actual);
  frame.width = actual;
  frame.style.transform = 'scale(' + scale + ')';
  const height = table ? Math.ceil(table.getBoundingClientRect().height) : 900;
  frame.height = height;
  stage.style.height = Math.ceil(height * scale) + 'px';
}

function setMotion() {
  const doc = frame.contentDocument;
  const moving = doc.querySelector('.moving');
  const photo = doc.querySelector('.still');
  if (!moving || !photo) return;
  for (const [img, visible] of [[moving, !still], [photo, still]]) {
    img.style.setProperty('display', visible ? 'block' : 'none', 'important');
    img.style.setProperty('max-height', visible ? 'none' : '0', 'important');
  }
  motion.classList.toggle('still', still);
  motion.querySelector('span').textContent = still ? '看动效' : '静态图';
  motion.title = still ? '播放循环动效' : '切换为静态图';
  motion.hidden = false;
  fit();
}

function prepare(event) {
  if (event.target !== frame) return;
  const doc = frame.contentDocument;
  table = doc?.querySelector('body > table');
  stage.setAttribute('aria-busy', 'false');
  if (!table) {
    el('#error').hidden = false;
    stage.hidden = true;
    return;
  }
  doc.documentElement.style.overflow = 'hidden';
  el('#subject').textContent = doc.title;
  el('#preheader').textContent = doc.querySelector('body > div').textContent.trim();
  // Replace the sample greeting in the viewer only. Keep all source templates intact.
  for (const cell of doc.querySelectorAll('td')) {
    if (cell.childElementCount === 0 && cell.textContent.includes('{{ first_name')) {
      cell.textContent = cell.textContent.replace(/\{\{ first_name.*?\}\}/, 'there');
    }
  }
  for (const link of doc.links) {
    const href = link.getAttribute('href');
    if (href.startsWith('{{')) {
      link.title = href.includes('referral') ? '邀请链接尚未接入' : '预览邮件没有真实退订链接';
      link.setAttribute('href', '#');
      link.addEventListener('click', event => {
        event.preventDefault();
        notify(link.title);
      });
    } else if (href.startsWith('https://')) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
  }
  setMotion();
  observer.observe(table);
  fit();
}

function show() {
  selected = variants.find(link => link.hash === location.hash) ?? variants.at(-1);
  if (table) observer.unobserve(table);
  table = null;
  for (const link of variants) {
    if (link === selected) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  const dir = './emails/' + selected.dataset.folder + '/';
  const title = '方案 ' + selected.textContent;
  document.title = 'KINGYM · ' + title + ' · ' + selected.dataset.name;
  el('#number').textContent = title;
  el('h1').textContent = selected.dataset.name;
  el('#raw').href = dir + 'email.html';
  el('#original').href = dir;
  el('#previous').hidden = selected.hash !== '#v5';
  el('#subject').textContent = '';
  el('#preheader').textContent = '';
  for (const node of [motion, el('#error'), el('#share-url'), el('#notice')]) node.hidden = true;
  stage.setAttribute('aria-busy', 'true');
  stage.hidden = false;
  frame = document.createElement('iframe');
  frame.title = 'KINGYM 欢迎邮件 · ' + title;
  frame.addEventListener('load', prepare);
  frame.src = el('#raw').href;
  stage.replaceChildren(frame);
  fit();
  window.scrollTo(0, 0);
}

motion.addEventListener('click', () => {
  still = !still;
  setMotion();
});
for (const button of sizes) {
  button.addEventListener('click', () => {
    width = Number(button.dataset.width);
    document.documentElement.style.setProperty('--width', width + 'px');
    for (const sibling of sizes) sibling.setAttribute('aria-pressed', sibling === button);
    fit();
  });
}
el('#share').addEventListener('click', async () => {
  const url = selected.href;
  try {
    await navigator.clipboard.writeText(url);
    notify('已复制方案链接');
  } catch {
    const field = el('#share-url');
    field.value = url;
    field.hidden = false;
    field.select();
  }
});
history.scrollRestoration = 'manual';
window.addEventListener('hashchange', show);
show();
