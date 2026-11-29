import './style.css';
import { routes, stops, type Media, type Stop, type Text } from './catalog';
import { AtlasAudio, noteName } from './audio';
import { compass, mapLand, mascot, project } from './art';

const root = document.querySelector<HTMLDivElement>('#atlas')!;
const storageKey = 'transit-tales.music-atlas.v1';
const url = new URL(location.href);
function readSave(): { lang?: unknown; stop?: unknown; visited?: unknown; volume?: unknown } {
  try { return JSON.parse(localStorage.getItem(storageKey) ?? '{}') ?? {}; } catch { return {}; }
}
const saved = readSave();
let lang: keyof Text = url.searchParams.get('lang') === 'en' ? 'en' : url.searchParams.get('lang') === 'zh' ? 'zh' : saved.lang === 'en' ? 'en' : 'zh';
let current = stops.find(stop => stop.id === url.hash.slice(1)) ?? stops.find(stop => stop.id === saved.stop) ?? routes[0].stops[0];
const visited = new Set(Array.isArray(saved.visited) ? stops.filter(stop => (saved.visited as unknown[]).includes(stop.id)).map(stop => stop.id) : []);
let volume = typeof saved.volume === 'number' && saved.volume >= 0 && saved.volume <= 1 ? saved.volume : .7;
const audio = new AtlasAudio();
audio.setVolume(volume);
const panels = ['story', 'listen', 'talk', 'play', 'archive'] as const;
type Panel = typeof panels[number];
let panel: Panel = 'story';
let question = 0;
let echo: number[] = [];
let playing = false;
let timer: number | undefined;

const t = (zh: string, en: string) => lang === 'zh' ? zh : en;
const text = (value: Text) => value[lang];
const escape = (value: string) => value.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const e = (value: Text) => escape(text(value));
const file = (path: string) => `${import.meta.env.BASE_URL}${path}`;
const count = (n: number) => String(n).padStart(2, '0');
const currentRoute = () => routes.find(route => route.stops.includes(current))!;
const mediaKinds = (): Record<Media['kind'], string> => ({
  source: t('史料', 'SOURCE'), photo: t('图像', 'IMAGE'), audio: t('录音', 'RECORDING'), score: t('乐谱', 'SCORE'), video: t('影像', 'VIDEO'),
});
function remember() {
  visited.add(current.id);
  try { localStorage.setItem(storageKey, JSON.stringify({ lang, stop: current.id, visited: [...visited], volume })); } catch { /* Storage may be disabled. */ }
}
function syncLocation() {
  const next = new URL(location.href);
  next.searchParams.set('lang', lang);
  next.hash = current.id;
  history.replaceState(null, '', next);
}
function stopSound() {
  audio.stop();
  window.clearTimeout(timer);
  playing = false;
  const button = root.querySelector<HTMLButtonElement>('[data-action="motif"]');
  if (button) {
    button.textContent = t('▶ 听示范', '▶ Play motif');
    button.setAttribute('aria-pressed', 'false');
  }
}
function stopAll() {
  stopSound();
  root.querySelectorAll('audio').forEach(player => player.pause());
}

function map() {
  const route = currentRoute();
  const line = (from: Stop, to: Stop) => {
    const [x, y] = project(from.location), [xx, yy] = project(to.location);
    return `M ${x} ${y} Q ${(x + xx) / 2} ${Math.min(y, yy) - Math.min(55, Math.abs(x - xx) / 3 + 8)} ${xx} ${yy}`;
  };
  const path = routes.flatMap(r => r.stops.slice(1).map((stop, i) => `<path d="${line(r.stops[i], stop)}" class="track ${r === route ? 'active-track' : ''}" style="--ink:${r.color}"/>`)).join('');
  const crossing = current.cross && stops.find(stop => stop.id === current.cross?.to);
  const points = [...stops.filter(stop => stop !== current), current].map(stop => {
    const [x, y] = project(stop.location);
    return `<g transform="translate(${x} ${y})" class="${stop === current ? 'here' : route.stops.includes(stop) ? 'along' : 'away'}">
      ${stop === current ? `<circle r="12" class="halo"/><circle r="19" class="halo outer"/>` : ''}<circle r="${stop === current ? 5 : 3.4}"/>
      ${stop === current ? `<text y="-24" text-anchor="${x > 620 ? 'end' : x < 175 ? 'start' : 'middle'}">${e(stop.place)}</text>` : ''}</g>`;
  }).join('');
  return `<div class="chart" aria-hidden="true">
    <div class="chart-head"><span><i></i>${t('时空地图', 'THE WORLD IN SOUND')}</span><span>${t('示意图 · 无政区界线', 'SCHEMATIC · NO POLITICAL BORDERS')}</span></div>
    <svg class="world" viewBox="0 0 800 330"><defs><pattern id="chart-grid" width="40" height="36" patternUnits="userSpaceOnUse"><path d="M40 0H0v36" fill="none" stroke="#8dbaa9" stroke-opacity=".22" stroke-width=".8"/></pattern></defs><rect x="20" y="10" width="760" height="304" rx="6" fill="url(#chart-grid)"/><g class="land">${mapLand}</g>
    <path class="equator" d="M20 187h760"/><text class="ocean" x="328" y="159">${t('大 西 洋', 'ATLANTIC')}</text><text class="ocean" x="69" y="205">${t('太 平 洋', 'PACIFIC')}</text><text class="ocean" x="505" y="240">${t('印 度 洋', 'INDIAN OCEAN')}</text>${path}${crossing ? `<path d="${line(current, crossing)}" class="track crossing"/>` : ''}${points}</svg>
    <div class="chart-bottom"><span>✧ &nbsp; ${t('沿时间线观看各站', 'Follow the timeline to travel')}</span>${compass}</div>
  </div>`;
}

function motif() {
  return `<div class="motif"><button class="primary" data-action="motif" aria-pressed="false">${t('▶ 听示范', '▶ Play motif')}</button><small>${t('为本游戏创作的短句，使用合成音色，并非史料录音。', 'An original exercise in a synthesized timbre, not an archival performance.')}</small></div>`;
}
function mediaCard(item: Media) {
  const url = item.local ? file(item.url) : item.url;
  const usePlayer = item.kind === 'audio' && item.local;
  return `<li class="artifact"><span class="artifact-kind">${mediaKinds()[item.kind]}</span><div><strong>${e(item.label)}</strong><p>${e(item.credit)}</p>
    ${usePlayer ? `<audio controls preload="none" src="${escape(url)}" aria-label="${e(item.label)}"></audio>` : ''}
    ${item.kind === 'photo' && item.local ? `<img class="archive-image" src="${escape(url)}" alt="${e(item.label)}" loading="lazy">` : ''}</div>${usePlayer ? '' : `<a href="${escape(url)}" target="_blank" rel="noopener noreferrer" aria-label="${e(item.label)} · ${t('在新标签页打开', 'Open in a new tab')}">↗</a>`}</li>`;
}
function exhibit() {
  switch (panel) {
    case 'story': {
      const cross = current.cross;
      const destination = stops.find(stop => stop.id === cross?.to);
      return `<div class="story"><p>${e(current.story)}</p><p class="instrument"><span>♫ ${t('这一站的乐器', 'INSTRUMENT AT THIS STOP')}</span><strong>${e(current.instrument)}</strong></p></div>
        ${cross && destination ? `<div class="junction"><strong>⇄ ${t('两路交汇', 'CROSSROADS')}</strong><p>${e(cross.story)}</p><button class="secondary" data-action="travel:${destination.id}">${t('换乘至', 'Transfer to')} ${e(destination.title)} →</button></div>` : ''}`;
    }
    case 'listen': {
      const items = current.media.filter(item => item.kind === 'audio' || item.kind === 'video');
      return `<div class="exhibit-copy"><h3>${t('先听，再读', 'Listen before you read')}</h3><p>${t('历史录音、后世演奏和游戏示范各不相同，请留意每条资料的说明。', 'Archival recordings, later performances and game demonstrations are different things. Check each item’s credit.')}</p></div>${items.length ? `<ul class="artifacts">${items.map(mediaCard).join('')}</ul>` : `<p>${t('本站没有可提供的实录。下面可以试听游戏示范。', 'No recording is available at this stop. Try the game demonstration below.')}</p>`}${motif()}`;
    }
    case 'talk': {
      const dialog = current.dialogue[question];
      return `<div class="talk"><div class="portrait">${current.portrait ? `<img src="${escape(file(current.portrait))}" alt="${e(current.figure)}">` : mascot}</div><div><h3>${e(current.figure)}</h3><small>${current.portrait ? '' : `${t('小狐狸为旅行向导，并非人物肖像', 'The fox is your guide, not a portrait')} · `}${t('情境演绎 · 以下回答不是历史人物原话', 'Dramatization · Answers are not historical quotations')}</small></div></div>
        <div class="questions" aria-label="${t('选一个问题', 'Choose a question')}">${current.dialogue.map((item, i) => `<button class="secondary" aria-pressed="${i === question}" data-action="question:${i}">${e(item.question)}</button>`).join('')}</div>
        ${dialog ? `<p class="answer" aria-live="polite">${e(dialog.answer)}</p>` : ''}`;
    }
    case 'play': {
      const keys = [...new Set(current.motif)].sort((a, b) => a - b);
      return `<div class="exhibit-copy"><h3>${t('听一遍，弹回来', 'Hear it, then play it back')}</h3><p>${t('试听后，点下方琴键；也可以在本页按数字键。按对整段顺序，就能完成回声挑战。', 'Listen, then tap the keys or use the number keys. Repeat the whole phrase in order to complete the echo challenge.')}</p></div>${motif()}
        <div class="keys">${keys.map((note, i) => `<button data-action="note:${note}" aria-label="${noteName(note)} · ${i + 1}"><kbd>${i + 1}</kbd><strong>${noteName(note)}</strong></button>`).join('')}</div>
        <div class="echo"><progress aria-label="${t('复奏进度', 'Echo progress')}" max="${current.motif.length}" value="${echo.length}"></progress><p id="echo-status" role="status">${t('准备好了就开始。', 'Start whenever you’re ready.')}</p><button class="secondary" data-action="reset">${t('重来', 'Reset')}</button></div>`;
    }
    case 'archive':
      return `<div class="exhibit-copy"><h3>${t('打开档案袋', 'Open the archive')}</h3><p>${t('本地资料保留来源和权利说明。未获明确转载许可的影像、录音或乐谱只提供外链；请以原网站标注为准。', 'Hosted items show their source and rights credits. Media without clear republication permission is linked rather than copied; follow the source site’s terms.')}</p></div><ul class="artifacts">${current.media.map(mediaCard).join('')}</ul>`;
  }
}

const panelName = (key: Panel) => ({ story: t('故事', 'Story'), listen: t('聆听', 'Listen'), talk: t('对话', 'Talk'), play: t('试奏', 'Play'), archive: t('档案', 'Archive') })[key];
function render(focus?: string) {
  document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : 'en';
  document.title = `${t('循声而行', 'Music Atlas')} · Transit Tales`;
  const route = currentRoute();
  const index = route.stops.indexOf(current);
  const next = route.stops[index + 1];
  const previous = route.stops[index - 1];
  root.innerHTML = `<header class="topbar">
    <a class="home" href="index.html">← <span>Transit Tales</span></a><span class="edition">✧ ${t('世界音乐旅行手记', 'A FIELD GUIDE TO MUSIC HISTORY')}</span>
    <div class="settings"><button data-action="language" aria-label="${t('切换为英语', 'Switch to Chinese')}">${t('EN', '中文')}</button><button data-action="fullscreen" ${document.fullscreenEnabled ? '' : 'hidden'} aria-label="${t('切换全屏', 'Toggle fullscreen')}">⛶</button>
      <label class="volume"><span aria-hidden="true">♫</span><input type="range" min="0" max="100" value="${Math.round(volume * 100)}" aria-label="${t('音量', 'Volume')}"></label></div>
  </header>
  <main class="layout">
    <aside class="itinerary" aria-label="${t('旅行路线', 'Journey routes')}">
      <div class="brand"><div class="eyebrow"><i></i>${t('听见时间 · 卷一', 'SOUND & TIME · VOL. 01')}</div><h1>${t('循声而行', 'Music Atlas')}</h1><p>${t('循着声音去旅行。看看一种音乐，怎样在旅途中变成另一种。', 'Travel by ear and discover how music changes as it moves.')}</p></div>
      <div class="route-head"><span>${t('选择旅行路线', 'CHOOSE A ROUTE')}</span><span>${count(routes.length)}</span></div>
      <div class="routes">${routes.map((r, i) => `<button class="route" style="--route-ink:${r.color}" data-action="route:${r.id}" aria-pressed="${r === route}"><span class="route-index">${count(i + 1)}</span><span><strong>${e(r.title)}</strong><small>${e(r.subtitle)}</small></span><span aria-hidden="true">${r === route ? '◆' : '◇'}</span></button>`).join('')}</div>
      <div class="passport">${mascot}<div><strong>${t('旅行手记', 'Travel journal')}</strong><p>${t('已到访', 'Stops visited')} <b>${count(visited.size)} / ${count(stops.length)}</b></p></div></div>
    </aside>
    <div class="journey">
      ${map()}
      <nav class="timeline" aria-label="${t('路线时间线', 'Route timeline')}">${route.stops.map((stop, i) => `<button data-action="travel:${stop.id}" ${stop === current ? 'aria-current="step"' : ''}><span class="timeline-dot"></span><span><small>${e(stop.date)}</small><strong>${e(stop.place)}</strong></span><span class="timeline-number" aria-hidden="true">${count(i + 1)}</span></button>`).join('')}</nav>
      <article class="station" aria-labelledby="station-title">
        <div class="station-head"><div><div class="eyebrow"><i></i>${t('第', 'STOP')} ${count(index + 1)} / ${count(route.stops.length)} <span class="sep">·</span> ${e(current.date)}</div><h2 id="station-title" tabindex="-1">${e(current.title)}</h2><p>${e(current.place)}</p></div><div class="stamp" aria-hidden="true">${compass}</div></div>
        <nav class="panels" aria-label="${t('本站展区', 'Stop exhibits')}">${panels.map(key => `<button data-action="panel:${key}" aria-pressed="${panel === key}">${panelName(key)}</button>`).join('')}</nav>
        <div class="exhibit">${exhibit()}</div>
        <div class="pager">${previous ? `<button class="secondary" data-action="step:${previous.id}">← ${t('上一站', 'Previous stop')}</button>` : '<span></span>'}${next ? `<button class="primary" data-action="step:${next.id}">${t('前往下一站', 'Next stop')} →</button>` : `<span class="arrival">✧ ${t('已到终点 · 可选择另一条路线', 'End of the route · Choose another to keep exploring')}</span>`}</div>
      </article>
    </div>
  </main><footer>${t('循声而行 · 地图只呈现自然地理与故事地点，不对应历史政区。', 'Music Atlas · The map shows physical geography and story locations, not historical political boundaries.')}</footer>`;
  root.querySelectorAll('audio').forEach(player => {
    player.volume = volume;
    player.addEventListener('play', stopSound);
  });
  if (focus === 'station') document.querySelector<HTMLElement>('#station-title')?.focus();
  else if (focus) root.querySelector<HTMLElement>(`[data-action="${CSS.escape(focus)}"]`)?.focus({ preventScroll: true });
}
function travel(stop: Stop, focus: string) {
  stopAll();
  current = stop;
  panel = 'story';
  question = 0;
  echo = [];
  remember();
  syncLocation();
  render(focus);
}
function updateEcho(message: string) {
  const progress = root.querySelector('progress');
  if (progress) progress.value = echo.length;
  const status = root.querySelector('#echo-status');
  if (status) status.textContent = message;
}
function warn() {
  const feedback = root.querySelector('#audio-warning');
  if (feedback) feedback.remove();
  const message = document.createElement('p');
  message.id = 'audio-warning';
  message.setAttribute('role', 'status');
  message.textContent = t('无法播放示范。请检查浏览器的声音权限。', 'Could not play the demonstration. Check your browser’s audio permissions.');
  root.querySelector('.motif')?.after(message);
}
function playKey(note: number) {
  stopAll();
  void audio.play([note], current.voice).catch(warn);
  if (echo.length === current.motif.length) echo = [];
  if (note !== current.motif[echo.length]) {
    echo = note === current.motif[0] ? [note] : [];
    updateEcho(t('这次没跟上，试着从头再弹。', 'Not quite. Try the phrase again from the beginning.'));
  } else {
    echo.push(note);
    updateEcho(echo.length === current.motif.length ? t('整段都弹对了！', 'You played back the whole phrase!') : `${echo.length} / ${current.motif.length}`);
  }
}
root.addEventListener('input', event => {
  if (!(event.target instanceof HTMLInputElement) || event.target.type !== 'range') return;
  volume = Number(event.target.value) / 100;
  audio.setVolume(volume);
  root.querySelectorAll('audio').forEach(player => { player.volume = volume; });
  remember();
});
root.addEventListener('click', event => {
  const button = (event.target as Element).closest<HTMLButtonElement>('[data-action]');
  if (!button) return;
  const action = button.dataset.action!;
  const [name, value] = action.split(':');
  if (name === 'language') {
    stopAll(); lang = lang === 'zh' ? 'en' : 'zh'; remember(); syncLocation(); render(action);
  } else if (name === 'fullscreen') {
    const operation = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
    void operation.catch(() => { button.title = t('当前浏览器无法进入全屏', 'Fullscreen is unavailable in this browser'); });
  } else if (name === 'route') {
    const route = routes.find(item => item.id === value);
    if (route) travel(route.stops[0], action);
  } else if (name === 'travel' || name === 'step') {
    const stop = stops.find(item => item.id === value);
    if (stop) travel(stop, name === 'step' || button.closest('.junction') ? 'station' : action);
  } else if (name === 'panel' && panels.includes(value as Panel)) {
    if (panel === value) return;
    stopAll(); panel = value as Panel; echo = []; render(action);
  } else if (name === 'question' && current.dialogue[Number(value)]) {
    question = Number(value); render(action);
  } else if (name === 'motif') {
    if (playing) { stopAll(); return; }
    stopAll();
    playing = true;
    button.textContent = t('■ 停止示范', '■ Stop motif');
    button.setAttribute('aria-pressed', 'true');
    void audio.play(current.motif, current.voice).catch(() => { stopSound(); warn(); });
    timer = window.setTimeout(stopSound, current.motif.length * 370 + 500);
  } else if (name === 'note') {
    playKey(Number(value));
  } else if (name === 'reset') {
    echo = []; updateEcho(t('准备好了就开始。', 'Start whenever you’re ready.'));
  }
});
window.addEventListener('keydown', event => {
  if (panel !== 'play' || event.altKey || event.ctrlKey || event.metaKey || event.repeat || (event.target as Element | null)?.closest?.('input, textarea, select')) return;
  if (!/^[1-9]$/.test(event.key)) return;
  const key = root.querySelectorAll<HTMLButtonElement>('.keys button')[Number(event.key) - 1];
  if (key) { event.preventDefault(); key.focus({ preventScroll: true }); key.click(); }
});
window.addEventListener('hashchange', () => {
  const stop = stops.find(item => item.id === location.hash.slice(1));
  if (stop && stop !== current) travel(stop, 'station');
});
window.addEventListener('pagehide', stopAll);
remember();
render();
