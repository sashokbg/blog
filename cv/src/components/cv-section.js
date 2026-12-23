import {applyStyles} from "./tools.js";

// Titled section. `level="1"` renders a main chapter title (h1); default is a sub-section (h2).
class CVSection extends HTMLElement {
  constructor() {
    super();

    this.attachShadow({mode: 'open'});
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = new URL('./cv-section.css', import.meta.url);
    this.shadowRoot.append(link);
    this.shadowRoot.innerHTML += `
      <h2></h2>
      <div class="card"><slot></slot></div>
    `;
    applyStyles(this);
  }

  static get observedAttributes() {
    return ['title', 'level'];
  }

  attributeChangedCallback(name, _old, value) {
    if (name === 'level') {
      const current = this.shadowRoot.querySelector('h1, h2');
      const heading = document.createElement(value === '1' ? 'h1' : 'h2');
      heading.textContent = current.textContent;
      current.replaceWith(heading);
    }
    if (name === 'title') this.shadowRoot.querySelector('h1, h2').textContent = value || '';
  }
}

customElements.define('cv-section', CVSection);
