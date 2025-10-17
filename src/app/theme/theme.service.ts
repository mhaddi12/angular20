import { Injectable, signal } from '@angular/core';

export interface ThemeVars {
  bg: string;
  card: string;
  muted: string;
  accent: string;
  accent600: string;
  glass: string;
  radius: string;
  text: string;
  error: string;
}

@Injectable({ providedIn: 'root' })
export class ThemeService {
  // Expose each theme variable as a signal so components can subscribe/react
  bg = signal('#0f1724');
  card = signal('#0b1220cc');
  muted = signal('#94a3b8');
  accent = signal('#7c3aed');
  accent600 = signal('#6d28d9');
  glass = signal('rgba(255,255,255,0.04)');
  radius = signal('12px');
  text = signal('#e6eef8');
  error = signal('#ffb4b4');

  // Return a snapshot object
  get snapshot(): ThemeVars {
    return {
      bg: this.bg(),
      card: this.card(),
      muted: this.muted(),
      accent: this.accent(),
      accent600: this.accent600(),
      glass: this.glass(),
      radius: this.radius(),
      text: this.text(),
      error: this.error()
    };
  }

  // Helper to apply current signals to the document root as CSS variables
  applyToDocument(): void {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    const s = this.snapshot;
    root.style.setProperty('--bg', s.bg);
    root.style.setProperty('--card', s.card);
    root.style.setProperty('--muted', s.muted);
    root.style.setProperty('--accent', s.accent);
    root.style.setProperty('--accent-600', s.accent600);
    root.style.setProperty('--glass', s.glass);
    root.style.setProperty('--radius', s.radius);
    root.style.setProperty('--text', s.text);
    root.style.setProperty('--error', s.error);
  }

  // Convenience: update multiple values
  update(values: Partial<ThemeVars>) {
    if (values.bg) this.bg.set(values.bg);
    if (values.card) this.card.set(values.card);
    if (values.muted) this.muted.set(values.muted);
    if (values.accent) this.accent.set(values.accent);
    if (values.accent600) this.accent600.set(values.accent600);
    if (values.glass) this.glass.set(values.glass);
    if (values.radius) this.radius.set(values.radius);
    if (values.text) this.text.set(values.text);
    if (values.error) this.error.set(values.error);
    this.applyToDocument();
  }
}
