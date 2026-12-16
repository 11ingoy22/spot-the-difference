import { CANVAS_H, CANVAS_W } from './renderer.js';

/**
 * Unified mouse, touch, scroll-wheel zoom, and keyboard input handler.
 */
export class InputController {
  constructor(leftCanvas, rightCanvas, callbacks) {
    this.leftCanvas = leftCanvas;
    this.rightCanvas = rightCanvas;
    this.callbacks = callbacks;
    this.keys = new Set();

    this.bindCanvas(leftCanvas, 'left');
    this.bindCanvas(rightCanvas, 'right');
    this.bindKeyboard();
  }

  getCanvasCoords(canvas, clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * CANVAS_W;
    const y = ((clientY - rect.top) / rect.height) * CANVAS_H;
    return {
      x: Math.max(0, Math.min(CANVAS_W, x)),
      y: Math.max(0, Math.min(CANVAS_H, y)),
    };
  }

  bindCanvas(canvas, side) {
    canvas.addEventListener('pointermove', (ev) => {
      const { x, y } = this.getCanvasCoords(canvas, ev.clientX, ev.clientY);
      this.callbacks.onMove(x, y, side);
    });

    canvas.addEventListener('pointerleave', () => {
      this.callbacks.onLeave();
    });

    canvas.addEventListener('pointerdown', (ev) => {
      if (ev.button === 2) {
        this.callbacks.onToggleLoupe();
        return;
      }
      const { x, y } = this.getCanvasCoords(canvas, ev.clientX, ev.clientY);
      this.callbacks.onMove(x, y, side);
      this.callbacks.onInspect(x, y, side);
    });

    canvas.addEventListener(
      'wheel',
      (ev) => {
        ev.preventDefault();
        const delta = ev.deltaY < 0 ? 0.25 : -0.25;
        this.callbacks.onAdjustZoom(delta);
      },
      { passive: false }
    );

    canvas.addEventListener('contextmenu', (ev) => {
      ev.preventDefault();
    });
  }

  bindKeyboard() {
    window.addEventListener('keydown', (ev) => {
      const key = ev.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) {
        ev.preventDefault();
      }
      this.keys.add(key);

      if (key === ' ' || key === 'enter') {
        this.callbacks.onKeyboardInspect();
      } else if (key === 'h') {
        this.callbacks.onHint();
      } else if (key === 'z') {
        this.callbacks.onToggleLoupe();
      } else if (key === '=' || key === '+' || key === ']') {
        this.callbacks.onAdjustZoom(0.25);
      } else if (key === '-' || key === '[' || key === '_') {
        this.callbacks.onAdjustZoom(-0.25);
      } else if (key === 'p' || key === 'escape') {
        this.callbacks.onTogglePause();
      } else if (key === 'm') {
        this.callbacks.onToggleMute();
      } else if (key === 'c') {
        this.callbacks.onOpenChapters();
      } else if (key >= '1' && key <= '9') {
        this.callbacks.onSelectChapter(Number(key) - 1);
      } else if (key === '0') {
        this.callbacks.onSelectChapter(9);
      }
    });

    window.addEventListener('keyup', (ev) => {
      this.keys.delete(ev.key.toLowerCase());
    });

    window.addEventListener('blur', () => {
      this.keys.clear();
    });
  }

  updateKeyboardCursor(cursor, dtSec) {
    let dx = 0;
    let dy = 0;
    if (this.keys.has('arrowleft') || this.keys.has('a')) dx -= 1;
    if (this.keys.has('arrowright') || this.keys.has('d')) dx += 1;
    if (this.keys.has('arrowup') || this.keys.has('w')) dy -= 1;
    if (this.keys.has('arrowdown') || this.keys.has('s')) dy += 1;

    if (dx === 0 && dy === 0) return false;
    const len = Math.hypot(dx, dy);
    const speed = this.keys.has('shift') ? 135 : 360;
    cursor.x = Math.max(8, Math.min(CANVAS_W - 8, cursor.x + (dx / len) * speed * dtSec));
    cursor.y = Math.max(8, Math.min(CANVAS_H - 8, cursor.y + (dy / len) * speed * dtSec));
    cursor.visible = true;
    return true;
  }
}
