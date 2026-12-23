// Skills list grouped by category
import {applyStyles} from "./tools.js";

class CVSkills extends HTMLElement {
  set data(skills) {
    this._data = Array.isArray(skills) ? skills : [];
    this._render();
  }

  connectedCallback() {
    this.attachShadow({mode: 'open'});
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = new URL('./cv-skills.css', import.meta.url);
    this.shadowRoot.append(link);
    this._render();
  }

  _render() {
    if (!this.shadowRoot) return;
    const groups = (this._data || []).map(g => `
      <div class="group">
        <span class="cat">${g.category}</span>
        <span class="items">${(g.items || []).join(', ')}</span>
      </div>
    `).join('');
    this.shadowRoot.innerHTML = `<div class="grid">${groups}</div>`;

    applyStyles(this);
  }

}

customElements.define('cv-skills', CVSkills);
