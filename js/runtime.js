// Malé jádro stránek: doplní hodnoty z renderVals() do HTML a po setState() je obnoví.
// data-b-<atribut>="… {{ hodnota }} …"  atribut s proměnnou
// data-on-<událost>="funkce"            obsluha události
// <template data-if="hodnota">          obsah je v DOM jen když platí
class DCLogic {
  constructor() { this.props = {}; this.state = {}; }
  setState(patch) { Object.assign(this.state, patch); this.render(); }
  render() {
    const vals = this.vals = this.renderVals();
    document.querySelectorAll('template[data-if]').forEach((tpl) => {
      const on = !!vals[tpl.dataset.if];
      if (on && !tpl.nodes) { const c = tpl.content.cloneNode(true); tpl.nodes = [...c.childNodes]; tpl.after(c); }
      if (!on && tpl.nodes) { tpl.nodes.forEach((n) => n.remove()); tpl.nodes = null; }
    });
    document.querySelectorAll('*').forEach((el) => {
      if (!el.bound) {
        el.bound = [];
        [...el.attributes].forEach(({ name, value }) => {
          if (name.startsWith('data-b-')) el.bound.push({ attr: name.slice(7), tpl: value, last: null });
          if (name.startsWith('data-on-')) el.addEventListener(name.slice(8), (e) => this.vals[value](e));
        });
      }
      el.bound.forEach((b) => {
        const v = b.tpl.replace(/\{\{\s*(\w+)\s*\}\}/g, (_, k) => vals[k] ?? '');
        if (v === b.last) return;
        if (b.attr === 'class') { // třídy, které mezitím přidal skript, zůstanou
          (b.last || '').split(/\s+/).filter(Boolean).forEach((c) => el.classList.remove(c));
          v.split(/\s+/).filter(Boolean).forEach((c) => el.classList.add(c));
        } else el.setAttribute(b.attr, v);
        b.last = v;
      });
    });
  }
}
function mount(Component) { const c = new Component(); c.render(); if (c.componentDidMount) c.componentDidMount(); }
