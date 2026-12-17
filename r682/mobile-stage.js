export function startMobileStage() {
  if (window === top && navigator.maxTouchPoints && matchMedia('(max-width:1000px), (max-height:540px)').matches) {
    const stage = document.createElement('div');
    stage.className = 'standalone-stage';
    const frame = document.createElement('iframe');
    frame.title = '玉石雕刻';
    const url = new URL(location.href);
    url.searchParams.set('stage', '1');
    frame.src = url.href;
    stage.append(frame);
    document.body.replaceChildren(stage);
    return false;
  }
  document.addEventListener('pointerdown', event => {
    const canvas = event.target;
    if (event.pointerType !== 'touch' || canvas.id !== 'gpu-canvas') return;
    if (!event.isPrimary) {
      event.stopImmediatePropagation();
      return;
    }
    const torch = document.querySelector('#torch[aria-pressed="true"]');
    if (!torch) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    canvas.dispatchEvent(new PointerEvent('pointerdown', {
      bubbles:true, cancelable:true, pointerType:'mouse', pointerId:event.pointerId,
      button:2, buttons:2, clientX:event.clientX, clientY:event.clientY, isPrimary:true
    }));
  }, true);
  return true;
}
