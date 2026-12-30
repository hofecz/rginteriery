class Component extends DCLogic {
  renderVals() {
    const s = this.state || {};
    const accent = this.props.accent ?? '#06827E';
    const open = !!s.menuOpen;
    const close = () => { this.setState({ menuOpen: false }); setTimeout(() => { const t = document.querySelector('[aria-controls="menu"]'); if (t) t.focus(); }, 0); };
    return {
      accent,
      deep: accent.toUpperCase() === '#06827E' ? '#045B61' : accent,
      menuOpen: open,
      menuExpanded: open ? 'true' : 'false',
      openMenu: () => { this.setState({ menuOpen: true }); setTimeout(() => { const c = document.querySelector('#menu button'); if (c) c.focus(); }, 0); },
      closeMenu: close,
      navClose: () => this.setState({ menuOpen: false }),
      menuKey: (e) => { if (e.key === 'Escape') close(); },
    };
  }
}

mount(Component);
