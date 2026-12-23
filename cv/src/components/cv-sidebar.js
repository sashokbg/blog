import './cv-section.js';
import {applyStyles} from "./tools.js";

// Secondary info: education, trainings, career, personal projects, languages, hobbies.
// Rendered as plain text inside the same cv-section used by every other section.
class CVSidebar extends HTMLElement {
  set data(payload) {
    this._data = payload || {};
    this._render();
  }

  connectedCallback() {
    this.attachShadow({mode: 'open'});
    this._render();
  }

  // One paragraph per item (for entries that are full sentences)
  _lines(arr) {
    return (arr || []).map(i => `<p class="text">${i}</p>`).join('');
  }

  // All items in a single paragraph, separated by dots
  _inline(arr) {
    return `<p class="text">${(arr || []).join(' <span class="sep">·</span> ')}</p>`;
  }

  _career(timeline) {
    const steps = (timeline || [])
      .slice()
      .sort((a, b) => (a.year || 0) - (b.year || 0))
      .map(i => `<span class="step">${i.role} <span class="year">(${i.year})</span></span>`);
    return `<p class="text">${steps.join(' <span class="arrow">→</span> ')}</p>`;
  }

  _block(title, body) {
    return `<cv-section title="${title}">${body}</cv-section>`;
  }

  _render() {
    if (!this.shadowRoot) return;
    const payload = this._data || {};
    const d = payload.identity || {};
    const languages = (d.languages || []).map(l => `${l.language} (${l.level})`);
    this.shadowRoot.innerHTML = `
      ${this._block('Career', this._career(payload.timeline))}
      ${this._block('Education', this._lines(d.education))}
      ${this._block('Trainings', this._lines(d.trainings))}
      ${this._block('Personal Projects', this._inline(d.personal_projects))}
      ${this._block('Languages', this._inline(languages))}
      ${this._block('Hobbies', this._inline(d.hobbies))}
    `;

    applyStyles(this);
  }
}

customElements.define('cv-sidebar', CVSidebar);
