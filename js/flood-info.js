/*
 * 東京都市大学 3D MAP・号館別浸水情報
 * データは東京都の想定最大規模降雨 (1時間最大153mm / 24時間総690mm) に基づく。
 * 建物の実測水位やリアルタイムの浸水状況ではない。
 */
(() => {
  'use strict';
  const viewer = document.getElementById('campus-model');
  const button = document.querySelector('[data-research-layer="flood"]');
  const windows = document.getElementById('viewer-windows');
  if (!viewer || !button || !windows) return;

  const FILE = 'data/flood-building-2026.json';
  const MODEL = 'models/flood.glb';
  const SOURCE = 'https://www.kensetsu.metro.tokyo.lg.jp/river/chusho_seibi/panhulink/menu/menu02-06-01';
  let active = false;
  let selectedBuildingId = null;
  let waterVisible = true;
  let water = null;
  let loaded = null;
  const loadData = () => {
    if (!loaded) loaded = fetch(FILE, {cache: 'no-cache'}).then(response => {
      if (!response.ok) throw new Error(`浸水データ HTTP ${response.status}`);
      return response.json();
    });
    return loaded;
  };

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  const panel = el('aside', 'flood-scenario-panel');
  panel.id = 'flood-scenario-panel';
  panel.hidden = true;
  panel.setAttribute('aria-label', '浸水情報・降雨条件');
  const header = el('div', 'flood-scenario-header');
  header.append(el('strong', '', '浸水情報｜想定最大規模降雨'));
  const close = el('button', 'flood-scenario-close', '×');
  close.type = 'button';
  close.setAttribute('aria-label', '浸水情報を閉じる');
  header.append(close);
  panel.append(header);
  const body = el('div', 'flood-scenario-body');
  const caption = el('div', 'flood-scenario-subtitle', '野川・仙川・入間川・谷沢川・丸子川流域');
  body.append(caption);
  const rain = el('div', 'flood-scenario-stats');
  const metric = (label, value) => {
    const wrap = el('div', 'flood-scenario-metric');
    wrap.append(el('span', '', label));
    const strong = el('strong', '', value);
    wrap.append(strong);
    return wrap;
  };
  rain.append(metric('1時間最大雨量', '153 mm'), metric('24時間総雨量', '690 mm'));
  body.append(rain);
  const control = el('button', 'flood-scenario-toggle');
  control.type = 'button';
  body.append(control);
  body.append(el('p', 'flood-scenario-hint', '浸水情報を表示した状態で号館をクリックすると、付近の想定浸水深を確認できます。'));
  body.append(el('p', 'flood-scenario-note', '公表済みの浸水想定データに基づく試作です。現在の浸水状況や建物内の水位ではありません。'));
  const sourceLink = el('a', 'flood-scenario-source', '出典：東京都の浸水深・地盤高データ');
  sourceLink.href = SOURCE;
  sourceLink.target = '_blank';
  sourceLink.rel = 'noopener noreferrer';
  body.append(sourceLink);
  const status = el('p', 'flood-scenario-status');
  status.setAttribute('role', 'status');
  body.append(status);
  panel.append(body);
  document.body.append(panel);

  function updateUI() {
    panel.hidden = !active || selectedBuildingId !== null;
    button.setAttribute('aria-pressed', String(active));
    windows.classList.toggle('flood-detail-layout', active);
    control.textContent = waterVisible ? '水の3D表示：ON（クリックでOFF）' : '水の3D表示：OFF（クリックでON）';
    control.setAttribute('aria-pressed', String(waterVisible));
  }

  function removeWater() {
    if (water) water.remove();
    water = null;
  }

  function setWaterVisible(visible) {
    waterVisible = visible;
    removeWater();
    if (active && visible) {
      const extra = document.createElement('extra-model');
      extra.id = 'flood-model';
      extra.setAttribute('src', MODEL);
      extra.addEventListener('error', () => {
        status.textContent = '水のGLBを読み込めません。models/flood.glbを確認してください。';
      });
      viewer.append(extra);
      water = extra;
      status.textContent = '';
    }
    updateUI();
  }

  function hide() {
  active = false;
  selectedBuildingId = null;
  removeWater();
  document.querySelectorAll('.viewer-window.flood-building-window')
    .forEach(win => win.remove());
  updateUI();
}

// 号館選択が解除されたら全体情報に戻す
function showOverview() {
  selectedBuildingId = null;
  document.querySelectorAll('.viewer-window.flood-building-window')
    .forEach(win => win.remove());
  updateUI();
}

  function toggle() {
    if (active) { hide(); return; }
    active = true;
    waterVisible = true;
    setWaterVisible(true);
    loadData().catch(err => {
      status.textContent = '号館の浸水データを読み込めません。Live Serverとdataフォルダを確認してください。';
      console.error('号館別浸水情報:', err);
    });
  }

  function showForBuilding(id, createWindow) {
  if (!active || typeof createWindow !== 'function') return;

  selectedBuildingId = id;

  document.querySelectorAll('.viewer-window.flood-building-window')
    .forEach(win => win.remove());

  updateUI();

    const name = `${String(id).replace(/^building/, '')}号館`; 
    const win = createWindow(`${name}｜浸水情報`);
    win.classList.add('flood-building-window', 'facility-window');
    const content = el('div', 'flood-building-content');
    content.append(el('p', 'flood-building-loading', '浸水深データを確認中…'));
    win.append(content);
    loadData().then(data => {
      if (!win.isConnected) return;
      content.replaceChildren();
      const item = data.buildings?.[id];
      if (!item || !Number.isFinite(item.depth_m)) {
        content.append(el('p', 'flood-building-note', 'この号館の参考データはありません。'));
        return;
      }
      content.append(el('p', 'flood-building-conditional', '想定最大規模降雨｜1時間最大153mm・24時間総690mm'));
      content.append(el('p', 'flood-building-label', '号館付近の想定浸水深（最寄りデータ点）'));
      const measure = el('div', 'flood-building-measure');
      measure.append(el('strong', '', `${Number(item.depth_m).toFixed(3)} m`));
      measure.append(el('span', '', `約${Math.round(item.depth_m * 100)} cm`));
      content.append(measure);
      content.append(el('p', 'flood-building-distance', `参照点まで約${item.nearest_point_distance_m}m`));
      const method = item.position_method === 'gps-measured'
        ? '号館の計測GPS座標に最も近いデータ点を参照。'
        : '号館の位置は3Dマップの建物ラベルから推定。数値は参考値。';
      content.append(el('p', 'flood-building-note', method));
      content.append(el('p', 'flood-building-note', '建物全体・室内の浸水深を表すものではありません。'));
      const link = el('a', 'flood-building-link', '東京都のデータについて');
      link.href = SOURCE; link.target = '_blank'; link.rel = 'noopener noreferrer';
      content.append(link);
    }).catch(err => {
      if (!win.isConnected) return;
      content.replaceChildren(el('p', 'flood-building-note', 'データを読み込めません。Live Serverから開いてください。'));
      console.error('号館別浸水データ:', err);
    });
    return win;
  }

  close.addEventListener('click', hide);
  control.addEventListener('click', () => setWaterVisible(!waterVisible));
  updateUI();
  window.TCUFloodInfo = {
  toggle,
  hide,
  showOverview,
  showForBuilding,
  isActive: () => active
};
})();