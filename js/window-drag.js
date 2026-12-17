/* 2026-12-07：小窓・浸水条件・号館一覧をタイトルバーから移動 */
(() => {
  'use strict';
  const root = document.getElementById('viewer-windows');
  if (!root) return;
  const headerSelector = '.viewer-window-bar, .flood-scenario-header, .layer-panel-header';
  const panelSelector = '.viewer-window, .flood-scenario-panel, .layer-panel';
  const clamp = (v, a, b) => Math.max(a, Math.min(v, b));
  let dragging = null;
  let order = 100;

  document.addEventListener('pointerdown', event => {
    if (event.button !== 0 || event.target.closest('button, a, input, select, textarea')) return;
    const header = event.target.closest(headerSelector);
    const panel = header?.closest(panelSelector);
    if (!panel || panel.hidden) return;
    const rect = panel.getBoundingClientRect();

    panel.style.left = `${rect.left}px`;
    panel.style.top = `${rect.top}px`;
    panel.style.width = `${rect.width}px`;
    if (panel.classList.contains('viewer-window')) {
      panel.style.height = `${rect.height}px`;
      root.classList.add('window-dragging');
    }
    panel.style.zIndex = String(++order);
    panel.classList.add('is-dragged');
    dragging = {
      panel, header, pointer: event.pointerId,
      mouseX: event.clientX, mouseY: event.clientY,
      left: rect.left, top: rect.top,
      width: rect.width, height: rect.height
    };
    header.setPointerCapture(event.pointerId);
    event.preventDefault();
  });

  document.addEventListener('pointermove', event => {
    const d = dragging;
    if (!d || event.pointerId !== d.pointer) return;
    const maxLeft = Math.max(8, window.innerWidth - d.width - 8);
    const maxTop = Math.max(76, window.innerHeight - Math.min(d.height, 44) - 8);
    d.panel.style.left = `${clamp(d.left + event.clientX - d.mouseX, 8, maxLeft)}px`;
    d.panel.style.top = `${clamp(d.top + event.clientY - d.mouseY, 76, maxTop)}px`;
  });

  function end(event) {
    if (!dragging || event.pointerId !== dragging.pointer) return;
    dragging = null;
    root.classList.remove('window-dragging');
  }
  document.addEventListener('pointerup', end);
  document.addEventListener('pointercancel', end);

  window.addEventListener('resize', () => {
    document.querySelectorAll(`${panelSelector.split(', ').map(s=>s+'.is-dragged').join(', ')}`).forEach(panel => {
      const rect = panel.getBoundingClientRect();
      const width = Math.min(rect.width, window.innerWidth - 16);
      panel.style.width = `${width}px`;
      panel.style.left = `${clamp(rect.left, 8, Math.max(8, window.innerWidth-width-8))}px`;
      panel.style.top = `${clamp(rect.top, 76, Math.max(76, window.innerHeight-44))}px`;
    });
  });
})();
