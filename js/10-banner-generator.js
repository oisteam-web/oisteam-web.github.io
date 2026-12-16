/* js/10-banner-generator.js — OIS Centralized Hub V2: BANNER GENERATOR (forms).

   This file is the generator's forms and page: fields, labels, buttons,
   preview and copy.
     - WCAG banner form ............ TOOL_MODULES['wcag-banner']
     - Legacy banner form .......... TOOL_MODULES['legacy-banner']
     - WCAG / Legacy switcher page . TOOL_MODULES['banner-generators']

   The banner CODE and VERBIAGE are not here. Edit them in:
     - js/06-wcag-banner.js   VARIANTS (Default + State verbiage and button
                              labels), styles, theme, GPC script
     - js/05-legacy-banner.js legacyDefaultBannerCon, legacyStateBannerCon

   The hub card and sidebar entry are in js/07-app.js (DEFAULT_TOOLS,
   "Web tools"). Loaded after js/07-app.js (uses TOOL_MODULES, svgIcon and esc
   from it) and before js/11-start.js. A typo here (missing quote, comma or
   bracket) can stop the whole hub from loading, so test before merging. */

// ─── Native: WCAG Banner Generator ──────────────────────
TOOL_MODULES['wcag-banner'] = {
  title: 'WCAG Banner Generator',
  desc: 'Build accessible, brand-compliant consent banners — default + state variants.',
  icon: 'accessible',
  render(container) {
    container.innerHTML = `
      <div class="wcag-tool">
        <div class="tpl-meta">
          <p class="tpl-meta-note">Defaults match the workbook. Leave any field blank to use its default. After generating, drag the divider between code and preview to resize.</p>
        </div>

        <div class="wcag-grid">
          <form class="tpl-form" id="wcag-form">
            <div class="wcag-section">Colors</div>
            <div class="field-row">
              <div class="field"><label class="field-label" for="w-bg">Background</label><input type="text" id="w-bg" /></div>
              <div class="field"><label class="field-label" for="w-header">Header text</label><input type="text" id="w-header" /></div>
            </div>
            <div class="field-row">
              <div class="field"><label class="field-label" for="w-text">Text</label><input type="text" id="w-text" /></div>
              <div class="field"><label class="field-label" for="w-link">Link</label><input type="text" id="w-link" /></div>
            </div>
            <div class="field"><label class="field-label" for="w-ad">Accept / Decline buttons</label><input type="text" id="w-ad" /></div>
            <div class="field"><label class="field-label" for="w-adText">Accept/Decline text</label><input type="text" id="w-adText" /></div>
            <div class="field-row">
              <div class="field"><label class="field-label" for="w-manageBd">Manage Settings border</label><input type="text" id="w-manageBd" /></div>
              <div class="field"><label class="field-label" for="w-manage">Manage Settings bg</label><input type="text" id="w-manage" /></div>
            </div>
            <div class="field"><label class="field-label" for="w-mInfo">Manage Settings text</label><input type="text" id="w-mInfo" /></div>
            <div class="field-row">
              <div class="field"><label class="field-label" for="w-closeBd">Close border</label><input type="text" id="w-closeBd" /></div>
              <div class="field"><label class="field-label" for="w-closeBg">Close bg</label><input type="text" id="w-closeBg" /></div>
            </div>
            <div class="field"><label class="field-label" for="w-closeText">Close text</label><input type="text" id="w-closeText" /></div>

            <div class="wcag-section">Layout</div>
            <div class="field-row">
              <div class="field"><label class="field-label" for="w-pos">Position</label><select id="w-pos"><option value="bottom">Bottom</option><option value="center">Center</option><option value="top">Top</option></select></div>
              <div class="field"><label class="field-label" for="w-logo">TA logo</label><select id="w-logo"><option value="blue">Blue</option><option value="white">White</option><option value="none">None</option></select></div>
            </div>
            <div class="qa-checks">
              <label><input type="checkbox" id="w-noIcon" /> Hide button icon</label>
              <label><input type="checkbox" id="w-overlay" /> Show overlay</label>
            </div>

            <div class="wcag-section">Links</div>
            <div class="field"><label class="field-label" for="w-privacy">Privacy policy link</label><input type="text" id="w-privacy" /></div>

            <div class="tpl-actions">
              <button type="button" class="btn" id="w-clear">Clear fields</button>
              <button type="submit" class="btn btn-primary">Generate template</button>
            </div>
          </form>

          <aside class="wcag-preview">
            <div class="wcag-tabs">
              <button class="wcag-tab active" data-wcag-tab="default">Default banner</button>
              <button class="wcag-tab" data-wcag-tab="state">State banner</button>
              <div class="wcag-actions">
                <button type="button" class="btn-ghost" id="w-copy-gpc" title="Copy the GPC notification script (used by the State banner)">${svgIcon('link', 14)} GPC code</button>
                <button type="button" class="btn-ghost" id="w-copy" disabled>${svgIcon('link', 14)} Copy code</button>
              </div>
            </div>
            <div class="wcag-pane active" data-wcag-pane="default">
              <pre class="wcag-code" id="w-code-default"></pre>
              <iframe class="wcag-iframe" id="w-iframe-default" title="Default banner preview"></iframe>
            </div>
            <div class="wcag-pane" data-wcag-pane="state">
              <pre class="wcag-code" id="w-code-state"></pre>
              <iframe class="wcag-iframe" id="w-iframe-state" title="State banner preview"></iframe>
            </div>
            <div class="tpl-flash" id="w-flash"></div>
          </aside>
        </div>

        <p class="tpl-meta-note" style="margin-top:18px;">
          <strong>Note:</strong> The banner includes a close button. Also include the close-on-click code from
          <a href="https://choices-sb.truste-svc.net/assets/test/ois/Tips_and_Tricks/banner.html#bannerClose" target="_blank" rel="noopener" style="color:var(--accent);">Tips &amp; Tricks · Close banner on Click X</a>.
          For the State banner, use <strong>GPC code</strong> to copy the GPC notification script.
        </p>
      </div>
    `;

    const $ = id => container.querySelector('#' + id);
    let currentTab = 'default';
    let defaultCode = '';
    let stateCode = '';

    // form input id -> option key (keys match WCAG_DEFAULTS in js/06-wcag-banner.js)
    const FIELDS = {
      'w-bg':        'bgColor',
      'w-header':    'headerTextColor',
      'w-text':      'textColor',
      'w-link':      'linkColor',
      'w-ad':        'buttonBg',      // blank -> default gradient
      'w-adText':    'buttonText',
      'w-manageBd':  'moreInfoBd',
      'w-manage':    'moreInfoBg',
      'w-mInfo':     'moreInfoText',
      'w-closeBd':   'closeBd',
      'w-closeBg':   'closeBg',
      'w-closeText': 'closeText',
      'w-privacy':   'privacyPolicyLink'
    };

    // Placeholders always mirror the real defaults
    const placeholders = Object.assign({}, WCAG_DEFAULTS, { buttonBg: WCAG_DEFAULT_GRADIENT });
    Object.keys(FIELDS).forEach(id => { $(id).placeholder = placeholders[FIELDS[id]]; });

    const flashEl = $('w-flash');
    let flashTimer;
    const flash = (msg) => {
      flashEl.textContent = msg;
      flashEl.classList.add('show');
      clearTimeout(flashTimer);
      flashTimer = setTimeout(() => flashEl.classList.remove('show'), 2200);
    };

    async function copyText(text, okMsg) {
      try { await navigator.clipboard.writeText(text); flash(okMsg); }
      catch (e) {
        const ta = document.createElement('textarea');
        ta.value = text; document.body.appendChild(ta); ta.select();
        const ok = document.execCommand('copy'); document.body.removeChild(ta);
        flash(ok ? okMsg : 'Copy failed.');
      }
    }

    function preparePreview(htmlContent) {
      // Force .tc-track visible, strip {{[ and ]}} sentinels from the markup (not the CSS)
      const end = htmlContent.indexOf('</style>');
      if (end === -1) return htmlContent;
      const styles = htmlContent.slice(0, end) + '\n.tc-track { display: block !important; }\n';
      const markup = htmlContent.slice(end).replace(/\{\{\[/g, '').replace(/\]\}\}/g, '');
      return styles + markup;
    }

    function readOptions() {
      const options = {};
      Object.keys(FIELDS).forEach(id => {
        const key = FIELDS[id];
        options[key] = $(id).value.trim() || WCAG_DEFAULTS[key];
      });
      options.hideIcons = $('w-noIcon').checked;
      options.overlay   = $('w-overlay').checked;
      options.position  = $('w-pos').value;
      options.logo      = $('w-logo').value;
      return options;
    }

    function generate() {
      const options = readOptions();
      defaultCode = defaultBannerCon(options);
      stateCode   = stateBannerCon(options);

      $('w-code-default').textContent = defaultCode;
      $('w-code-state').textContent   = stateCode;
      $('w-iframe-default').srcdoc    = preparePreview(defaultCode);
      $('w-iframe-state').srcdoc      = preparePreview(stateCode);
      $('w-copy').disabled = false;
      flash('Template generated.');
    }

    $('wcag-form').addEventListener('submit', e => { e.preventDefault(); generate(); });

    $('w-clear').addEventListener('click', () => {
      $('wcag-form').reset();
      defaultCode = ''; stateCode = '';
      $('w-code-default').textContent = '';
      $('w-code-state').textContent = '';
      $('w-iframe-default').srcdoc = '';
      $('w-iframe-state').srcdoc = '';
      $('w-copy').disabled = true;
      flash('Fields cleared.');
    });

    // Tabs
    container.querySelectorAll('.wcag-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        currentTab = btn.dataset.wcagTab;
        container.querySelectorAll('.wcag-tab').forEach(b => b.classList.toggle('active', b === btn));
        container.querySelectorAll('.wcag-pane').forEach(p => p.classList.toggle('active', p.dataset.wcagPane === currentTab));
      });
    });

    // Copy banner code
    $('w-copy').addEventListener('click', () => {
      const text = currentTab === 'default' ? defaultCode : stateCode;
      if (text) copyText(text, `Copied ${currentTab} banner code.`);
    });

    // Copy GPC script
    $('w-copy-gpc').addEventListener('click', () => copyText(WCAG_GPC_CODE, 'Copied GPC code.'));

    // Show a preview on first load (the standalone generator did this too)
    generate();
  }
};

// ─── Native: Legacy Banner Generator ────────────────────
TOOL_MODULES['legacy-banner'] = {
  title: 'Legacy Banner Generator',
  desc: 'Older banner template — simpler 7-color form, same default/state output.',
  icon: 'bookmark',
  render(container) {
    container.innerHTML = `
      <div class="wcag-tool">
        <div class="tpl-meta">
          <p class="tpl-meta-note">Legacy variant of the banner generator. Fewer fields than the WCAG version — colors and position only. Leave a field blank for its default.</p>
        </div>

        <div class="wcag-grid">
          <form class="tpl-form" id="lb-form">
            <div class="wcag-section">Colors</div>
            <div class="field-row">
              <div class="field"><label class="field-label" for="lb-bg">Background</label><input type="text" id="lb-bg" placeholder="#F2F2F2" /></div>
              <div class="field"><label class="field-label" for="lb-text">Text</label><input type="text" id="lb-text" placeholder="#000000" /></div>
            </div>
            <div class="field-row">
              <div class="field"><label class="field-label" for="lb-ad">Accept/Decline bg</label><input type="text" id="lb-ad" placeholder="#008ED7" /></div>
              <div class="field"><label class="field-label" for="lb-adText">Accept/Decline text</label><input type="text" id="lb-adText" placeholder="#FFFFFF" /></div>
            </div>
            <div class="field-row">
              <div class="field"><label class="field-label" for="lb-manage">Manage Settings bg</label><input type="text" id="lb-manage" placeholder="#FFA800" /></div>
              <div class="field"><label class="field-label" for="lb-manageText">Manage Settings text</label><input type="text" id="lb-manageText" placeholder="#FFFFFF" /></div>
            </div>
            <div class="field"><label class="field-label" for="lb-link">Link color</label><input type="text" id="lb-link" placeholder="#004685" /></div>

            <div class="wcag-section">Layout</div>
            <div class="field"><label class="field-label" for="lb-pos">Position</label><select id="lb-pos"><option value="bottom">Bottom</option><option value="center">Center</option><option value="top">Top</option></select></div>

            <div class="tpl-actions">
              <button type="button" class="btn" id="lb-clear">Clear fields</button>
              <button type="submit" class="btn btn-primary">Generate template</button>
            </div>
          </form>

          <aside class="wcag-preview">
            <div class="wcag-tabs">
              <button class="wcag-tab active" data-lb-tab="default">Default banner</button>
              <button class="wcag-tab" data-lb-tab="state">State banner</button>
              <div class="wcag-actions">
                <button type="button" class="btn-ghost" id="lb-copy" disabled>${svgIcon('link', 14)} Copy code</button>
              </div>
            </div>
            <div class="wcag-pane active" data-lb-pane="default">
              <pre class="wcag-code" id="lb-code-default"></pre>
              <iframe class="wcag-iframe" id="lb-iframe-default" title="Default banner preview"></iframe>
            </div>
            <div class="wcag-pane" data-lb-pane="state">
              <pre class="wcag-code" id="lb-code-state"></pre>
              <iframe class="wcag-iframe" id="lb-iframe-state" title="State banner preview"></iframe>
            </div>
            <div class="tpl-flash" id="lb-flash"></div>
          </aside>
        </div>
      </div>
    `;

    const $ = id => container.querySelector('#' + id);
    let currentTab = 'default';
    let defaultCode = '';
    let stateCode = '';

    const flashEl = $('lb-flash');
    let flashTimer;
    const flash = (msg) => {
      flashEl.textContent = msg;
      flashEl.classList.add('show');
      clearTimeout(flashTimer);
      flashTimer = setTimeout(() => flashEl.classList.remove('show'), 2200);
    };

    function generate() {
      const bg         = $('lb-bg').value || '#F2F2F2';
      const text       = $('lb-text').value || '#000000';
      const ad         = $('lb-ad').value || '#008ED7';
      const adText     = $('lb-adText').value || '#FFFFFF';
      const manage     = $('lb-manage').value || '#FFA800';
      const manageText = $('lb-manageText').value || '#FFFFFF';
      const link       = $('lb-link').value || '#004685';
      const pos        = $('lb-pos').value;
      const posResult  = pos === 'bottom' ? 'bottom: 0;' : (pos === 'center' ? 'center' : 'top: 0;');

      defaultCode = legacyDefaultBannerCon(bg, text, ad, adText, manage, manageText, link, posResult);
      stateCode   = legacyStateBannerCon(bg, text, ad, adText, manage, manageText, link, posResult);

      $('lb-code-default').textContent = defaultCode;
      $('lb-code-state').textContent   = stateCode;
      $('lb-iframe-default').srcdoc    = defaultCode;
      $('lb-iframe-state').srcdoc      = stateCode;
      $('lb-copy').disabled = false;
      flash('Template generated.');
    }

    $('lb-form').addEventListener('submit', e => { e.preventDefault(); generate(); });

    $('lb-clear').addEventListener('click', () => {
      $('lb-form').reset();
      defaultCode = ''; stateCode = '';
      $('lb-code-default').textContent = '';
      $('lb-code-state').textContent = '';
      $('lb-iframe-default').srcdoc = '';
      $('lb-iframe-state').srcdoc = '';
      $('lb-copy').disabled = true;
      flash('Fields cleared.');
    });

    // Tabs
    container.querySelectorAll('[data-lb-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        currentTab = btn.dataset.lbTab;
        container.querySelectorAll('[data-lb-tab]').forEach(b => b.classList.toggle('active', b === btn));
        container.querySelectorAll('[data-lb-pane]').forEach(p => p.classList.toggle('active', p.dataset.lbPane === currentTab));
      });
    });

    // Copy
    $('lb-copy').addEventListener('click', async () => {
      const text = currentTab === 'default' ? defaultCode : stateCode;
      if (!text) return;
      try { await navigator.clipboard.writeText(text); flash(`Copied ${currentTab} banner code.`); }
      catch (e) {
        const ta = document.createElement('textarea');
        ta.value = text; document.body.appendChild(ta); ta.select();
        document.execCommand('copy'); document.body.removeChild(ta);
        flash(`Copied ${currentTab} banner code.`);
      }
    });
  }
};

// ─── Native: Banner Generators (wraps WCAG + Legacy in sub-tabs) ──────
TOOL_MODULES['banner-generators'] = {
  title: 'Banner Generator',
  desc: 'WCAG-compliant or legacy banner templates — pick a tab below.',
  icon: 'accessible',
  render(container) {
    container.innerHTML = `
      <div class="bg-controls">
        <div class="bg-switcher">
          <button class="bg-tab active" data-bg-variant="wcag">${svgIcon('accessible', 14)} WCAG Template</button>
          <button class="bg-tab" data-bg-variant="legacy">${svgIcon('bookmark', 14)} Legacy Template</button>
        </div>
        <div class="bg-layout-toggle" role="group" aria-label="Layout">
          <button class="bg-layout-btn active" data-bg-layout="split" title="Side by side">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="8" height="16" rx="1"/><rect x="13" y="4" width="8" height="16" rx="1"/></svg>
            Split
          </button>
          <button class="bg-layout-btn" data-bg-layout="stacked" title="Stacked">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="7" rx="1"/><rect x="3" y="13" width="18" height="7" rx="1"/></svg>
            Stack
          </button>
        </div>
      </div>
      <div class="bg-body" id="bg-body"></div>
    `;
    const body       = container.querySelector('#bg-body');
    const tabs       = container.querySelectorAll('.bg-tab');
    const layoutBtns = container.querySelectorAll('.bg-layout-btn');
    const LAYOUT_KEY = 'ois-banner-layout';

    function show(variant) {
      tabs.forEach(t => t.classList.toggle('active', t.dataset.bgVariant === variant));
      body.innerHTML = '';
      const slug = variant === 'legacy' ? 'legacy-banner' : 'wcag-banner';
      TOOL_MODULES[slug].render(body);
    }
    function applyLayout(layout) {
      body.classList.toggle('stacked', layout === 'stacked');
      layoutBtns.forEach(b => b.classList.toggle('active', b.dataset.bgLayout === layout));
      localStorage.setItem(LAYOUT_KEY, layout);
    }

    tabs.forEach(t => t.addEventListener('click', () => show(t.dataset.bgVariant)));
    layoutBtns.forEach(b => b.addEventListener('click', () => applyLayout(b.dataset.bgLayout)));

    // Restore saved layout preference
    applyLayout(localStorage.getItem(LAYOUT_KEY) || 'split');
    show('wcag');
  }
};
