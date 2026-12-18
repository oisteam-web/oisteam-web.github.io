/* js/09-email-templates.js — OIS Centralized Hub V2: EMAIL TEMPLATES.

   Edit the email templates here:
     - IT Helpdesk ............ buildEmailTemplate('helpdesk-email', …)
     - Team members / QA list . const OIS_MEMBERS, const QA_ROSTER
     - Platform Support ....... buildEmailTemplate('platform-support', …)
     - For Quality Check ...... buildEmailTemplate('qa-template', …)
   In each template: formHTML = form fields and labels, onGenerate = the email
   subject and body, sendTo / copyTo / note = the info strip at the top.

   The hub cards and sidebar entries for these templates are in js/07-app.js
   (DEFAULT_TOOLS, "Email Templates"). Loaded after js/07-app.js (uses
   TOOL_MODULES, svgIcon and esc from it) and before js/99-start.js.
   A typo here (missing quote, comma or bracket) can stop the whole hub from
   loading, so test before merging. */

// ─── Shared helpers for email template modules ──────────
async function copyHtmlAndText(html, text) {
  try {
    if (window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) {
      const hb = new Blob([html], { type: 'text/html' });
      const tb = new Blob([text], { type: 'text/plain' });
      await navigator.clipboard.write([new ClipboardItem({ 'text/html': hb, 'text/plain': tb })]);
      return true;
    }
  } catch (e) {}
  try { await navigator.clipboard.writeText(text); return true; } catch (e) {}
  return false;
}

function formatLongDate(s) {
  if (!s) return '';
  const d = new Date(s);
  if (isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

/**
 * Register an email-template native module. Each template plugs into the same shell:
 * meta strip at top, form on the left, sticky preview on the right with Generate/Clear/Copy.
 *
 * opts = {
 *   title, desc, icon,
 *   sendTo, copyTo, note,             // optional meta strip
 *   hasSubject (bool),                // shows a subject line above the preview body
 *   formHTML (string),                // raw form fields HTML; add data-req to a
 *                                     // field to make it required (highlighted
 *                                     // when empty on Generate, if visible)
 *   onGenerate(formEl) → { subject?, body },  // returns the rendered email
 *   applyDefaults(formEl)?,           // called on mount + after clear
 *   onMount(formEl, container)?       // wire up extra interactive bits (dynamic field adds etc.)
 * }
 */
function buildEmailTemplate(slug, opts) {
  TOOL_MODULES[slug] = {
    title: opts.title,
    desc: opts.desc,
    icon: opts.icon || 'mail',
    render(container) {
      container.innerHTML = `
        <div class="tpl-tool">
          ${(opts.sendTo || opts.copyTo || opts.note) ? `
            <div class="tpl-meta">
              ${opts.sendTo ? `<div><span class="tpl-meta-label">Send to</span><code>${opts.sendTo}</code></div>` : ''}
              ${opts.copyTo ? `<div><span class="tpl-meta-label">Copy</span><span>${opts.copyTo}</span></div>` : ''}
              ${opts.note ? `<p class="tpl-meta-note">${opts.note}</p>` : ''}
            </div>
          ` : ''}

          <div class="tpl-grid">
            <form class="tpl-form" data-tpl-form>
              ${opts.formHTML}
              <div class="tpl-actions">
                <button type="button" class="btn" data-tpl-act="clear">Clear fields</button>
                <button type="submit" class="btn btn-primary">Generate email</button>
              </div>
            </form>

            <aside class="tpl-preview">
              <div class="tpl-preview-head">
                <span>Email preview</span>
                <div class="tpl-copy-group">
                  ${opts.hasSubject ? `<button type="button" class="btn-ghost" data-tpl-act="copy-subject" disabled>${svgIcon('link', 14)} Subject</button>` : ''}
                  <button type="button" class="btn-ghost" data-tpl-act="copy-body" disabled>${svgIcon('link', 14)} Body</button>
                </div>
              </div>
              ${opts.hasSubject ? '<div class="tpl-subject" data-tpl-subject></div>' : ''}
              <div class="tpl-preview-body" data-tpl-body>
                <p class="tpl-empty">Fill the form and click <strong>Generate email</strong>.</p>
              </div>
              <div class="tpl-flash" data-tpl-flash></div>
            </aside>
          </div>
        </div>
      `;

      const form         = container.querySelector('[data-tpl-form]');
      const body         = container.querySelector('[data-tpl-body]');
      const subject      = container.querySelector('[data-tpl-subject]');
      const flashEl      = container.querySelector('[data-tpl-flash]');
      const copyBodyBtn  = container.querySelector('[data-tpl-act="copy-body"]');
      const copySubBtn   = container.querySelector('[data-tpl-act="copy-subject"]');
      const clearBtn     = container.querySelector('[data-tpl-act="clear"]');

      let flashTimer = null;
      const flash = (msg) => {
        flashEl.textContent = msg;
        flashEl.classList.add('show');
        clearTimeout(flashTimer);
        flashTimer = setTimeout(() => flashEl.classList.remove('show'), 2200);
      };

      const resetPreview = () => {
        body.innerHTML = `<p class="tpl-empty">Fill the form and click <strong>Generate email</strong>.</p>`;
        if (subject) subject.textContent = '';
        copyBodyBtn.disabled = true;
        if (copySubBtn) copySubBtn.disabled = true;
      };

      // Required fields: anything marked data-req that is visible and empty.
      const fieldOf = el => el.closest('.field') || el.parentElement;
      const clearInvalid = el => {
        fieldOf(el).classList.remove('is-invalid');
        el.removeAttribute('aria-invalid');
      };
      const clearAllInvalid = () => form.querySelectorAll('[data-req]').forEach(clearInvalid);
      const markMissing = () => {
        clearAllInvalid();
        const missing = [...form.querySelectorAll('[data-req]')]
          .filter(el => el.offsetParent !== null && !String(el.value || '').trim());
        missing.forEach(el => {
          fieldOf(el).classList.add('is-invalid');
          el.setAttribute('aria-invalid', 'true');
        });
        return missing;
      };
      // The highlight goes away as soon as the field is filled in.
      const onFill = e => {
        const el = e.target.closest('[data-req]');
        if (el && String(el.value || '').trim()) clearInvalid(el);
      };
      form.addEventListener('input', onFill);
      form.addEventListener('change', onFill);

      form.addEventListener('submit', e => {
        e.preventDefault();
        const missing = markMissing();
        if (missing.length) {
          missing[0].focus();
          flash(missing.length === 1 ? 'Please fill in the highlighted required field.'
                                     : `Please fill in the ${missing.length} highlighted required fields.`);
          return;
        }
        const result = opts.onGenerate(form);
        if (!result) { flash('Please fill in the required fields.'); return; }
        body.innerHTML = result.body || '';
        if (subject && result.subject != null) subject.textContent = result.subject;
        copyBodyBtn.disabled = !result.body;
        if (copySubBtn) copySubBtn.disabled = !result.subject;
        flash('Email generated.');
      });

      clearBtn.addEventListener('click', () => {
        form.reset();
        clearAllInvalid();
        if (opts.applyDefaults) opts.applyDefaults(form);
        resetPreview();
        flash('Fields cleared.');
      });

      copyBodyBtn.addEventListener('click', async () => {
        const ok = await copyHtmlAndText(body.innerHTML, body.innerText);
        flash(ok ? 'Email body copied.' : 'Copy failed — select manually.');
      });

      if (copySubBtn) {
        copySubBtn.addEventListener('click', async () => {
          if (!subject.textContent) return;
          try { await navigator.clipboard.writeText(subject.textContent); flash('Subject copied.'); }
          catch (e) { flash('Copy failed.'); }
        });
      }

      if (opts.applyDefaults) opts.applyDefaults(form);
      if (opts.onMount) opts.onMount(form, container);
    }
  };
}

// ─── Native: IT Helpdesk Email Template ─────────────────
buildEmailTemplate('helpdesk-email', {
  title: 'IT Helpdesk Email Template',
  desc: 'Generate consistent helpdesk replies — fill the form, copy the body, send.',
  icon: 'mail',
  sendTo: 'help@trustarc.on.spiceworks.com',
  copyTo: '@Pearl Navaja · @Mackie',
  note: 'Please put the detailed approval conversation of your superior in the email. (With the superior CC\'d, there is no need to attach approval conversation.)',
  formHTML: `
    <div class="field">
      <label class="field-label" for="hd-name">Name</label>
      <input type="text" id="hd-name" name="name" autocomplete="name" />
    </div>
    <div class="field">
      <label class="field-label" for="hd-department">Department</label>
      <input type="text" id="hd-department" name="department" />
    </div>
    <div class="field">
      <label class="field-label" for="hd-request">Request details</label>
      <textarea id="hd-request" name="request" rows="3" placeholder="(Access / Hardware / Software)"></textarea>
    </div>
    <div class="field">
      <label class="field-label" for="hd-specific">Specific requirements</label>
      <textarea id="hd-specific" name="specific" rows="2" placeholder="(if needed)"></textarea>
    </div>
    <div class="field">
      <label class="field-label" for="hd-justify">Business justifications</label>
      <textarea id="hd-justify" name="justify" rows="3"></textarea>
    </div>
    <div class="field-row">
      <div class="field">
        <label class="field-label" for="hd-date">Date / deadline</label>
        <input type="date" id="hd-date" name="date" />
      </div>
      <div class="field">
        <label class="field-label" for="hd-superior">Immediate superior</label>
        <input type="text" id="hd-superior" name="superior" />
      </div>
    </div>
  `,
  applyDefaults(form) {
    form.querySelector('#hd-department').value = 'Operations Implementation Support';
    form.querySelector('#hd-superior').value = 'Pearl Navaja';
  },
  onGenerate(form) {
    const d = Object.fromEntries(new FormData(form));
    const body = `Hi Team,<br>
<strong>Name:</strong> ${esc(d.name || '')}<br>
<strong>Department:</strong> ${esc(d.department || '')}<br>
<strong>Request Details:</strong> ${esc(d.request || '')}<br>
<strong>Specific Requirements:</strong> ${esc(d.specific || '')}<br>
<strong>Business Justifications:</strong> ${esc(d.justify || '')}<br>
<strong>Date required to fulfill/deadline:</strong> ${esc(formatLongDate(d.date) || '')}<br>
<strong>Immediate Superior:</strong> ${esc(d.superior || '')}<br>`;
    return { body };
  }
});

// ─── Native: Platform Support Template ──────────────────
const OIS_MEMBERS = [
  ['antonio.canillas@trustarc.com', 'AACJ'],
  ['archel.escaro@trustarc.com',    'ASE'],
  ['carlyn.orio@trustarc.com',      'CCMO'],
  ['gerry.lucena@trustarc.com',     'GCL'],
  ['harvey.lagura@trustarc.com',    'HKL'],
  ['jeric.paronda@trustarc.com',    'JLP'],
  ['jess.ocon@trustarc.com',        'JRGO'],
  ['jim.batumalake@trustarc.com',   'JLRB'],
  ['kristian.kawaling@trustarc.com','KJAK'],
  ['marc.pena@trustarc.com',        'MEDP'],
  ['mike.cole@trustarc.com',        'MECMC'],
  ['stephen.terez@trustarc.com',    'SBT'],
];
const QA_ROSTER = [
  ['antonio.canillas@trustarc.com', 'AACJ'],
  ['archel.escaro@trustarc.com',    'ASE'],
  ['carlyn.orio@trustarc.com',      'CCMO'],
  ['jess.ocon@trustarc.com',        'JRGO'],
  ['jim.batumalake@trustarc.com',   'JLRB'],
  ['kristian.kawaling@trustarc.com','KJAK'],
  ['mike.cole@trustarc.com',        'MECMC'],
  ['pearlie.navaja@trustarc.com',   'PLN'],
  ['stephen.terez@trustarc.com',    'SBT'],
];
// TAM / ATAM dropdown. Taken from Salesforce: active users set as TAM or
// Backup TAM on 10+ accounts (December 2026), adjusted by the team.
// Add or remove names here; anyone missing can be typed in with "Other".
const TAM_LIST = [
  'Amit Lath', 'Carmen Chan', 'Cherry Landiza', 'Denner Galhardi',
  'Djanine Tara Tomelden', 'Fayne Bagaipo', 'Gioly Bacang',
  'Glenn Samporna', 'Haissam Yebahi', 'Jade Lagasca', 'Joshua Silao',
  'Junno Mutia', 'Ken Du', 'Kripa Joshi', 'Leticia De Souza',
  'Lucas Monteiro', 'Matthew Dunn', 'Matthew Seiwert', 'Nicole Valle',
  'Nilmark Arcaya', 'Radu Turcu', 'Tavlin Sekhon',
];

// Everyone who can file a request: OIS members plus QAs, no duplicates.
const PS_REQUESTERS = [...OIS_MEMBERS, ...QA_ROSTER]
  .filter(([email], i, all) => all.findIndex(([e]) => e === email) === i)
  .sort((a, b) => a[0].localeCompare(b[0]));
const psPersonOptions = list =>
  list.map(([email, code]) => `<option value="${email}|${code}">${code} — ${email}</option>`).join('');

buildEmailTemplate('platform-support', {
  title: 'Platform Support Template',
  desc: 'OIS access provisioning, URL limit, WCAG template enablement.',
  icon: 'key',
  sendTo: 'support@trustarc.com, TAM',
  copyTo: 'james.montecillo@trustarc.com · ps-oisUG@trustarc.com · TAM Manager',
  hasSubject: true,
  formHTML: `
    <div class="field">
      <label class="field-label" for="ps-subject">Subject</label>
      <select id="ps-subject" name="subject" data-req>
        <option value="">— Select —</option>
        <option value="OIS Access Provision">OIS Access Provision</option>
        <option value="OIS Access Provision India Server">OIS Access Provision India Server</option>
        <option value="Additional Reviewer Access">OIS Access Provision – Additional Reviewer</option>
        <option value="Additional Web Site Url Limit">Additional Web Site URL Limit</option>
        <option value="Enable WCAG Template">Enable WCAG Template</option>
      </select>
    </div>
    <div class="field">
      <label class="field-label" for="ps-product">Case product</label>
      <select id="ps-product" name="product" data-req>
        <option value="CCMAdv">CCM Advanced</option>
        <option value="CCMAdv (Consolidated)">CCM Advanced (Consolidated)</option>
        <option value="SSCCM">CCM Advanced with Self-Service View</option>
        <option value="CCMPro">CCM Professional</option>
      </select>
    </div>
    <div class="field">
      <label class="field-label" for="ps-account">Account name</label>
      <input type="text" id="ps-account" name="account" data-req />
    </div>
    <div class="field" data-ps-row="urlLimit" style="display:none;">
      <label class="field-label" for="ps-urlLimit">Website URL limit</label>
      <input type="number" id="ps-urlLimit" name="urlLimit" data-req min="1" />
    </div>
    <p class="tpl-meta-note ps-note" data-ps-row="accessNote">Request access only for the assigned OIS and the QA of the week. A backup QA or peer reviewer files their own request with the reason, using <strong>OIS Access Provision – Additional Reviewer</strong>.</p>
    <div class="field-row" data-ps-row="oisMember">
      <div class="field">
        <label class="field-label" for="ps-oisMember">Assigned OIS</label>
        <select id="ps-oisMember" name="oisMember" data-req>
          <option value="">— Select —</option>
          ${psPersonOptions(OIS_MEMBERS)}
        </select>
      </div>
      <div class="field">
        <label class="field-label" for="ps-qaWeek">QA of the week</label>
        <select id="ps-qaWeek" name="qaWeek" data-req>
          <option value="">— Select —</option>
          ${psPersonOptions(QA_ROSTER)}
        </select>
      </div>
    </div>
    <div data-ps-row="reviewer" style="display:none;">
      <p class="tpl-meta-note ps-note">For a backup QA or peer reviewer requesting their own access. The reason is included in the email so the extra access is documented.</p>
      <div class="field-row">
        <div class="field">
          <label class="field-label" for="ps-requester">Your name</label>
          <select id="ps-requester" name="requester" data-req>
            <option value="">— Select —</option>
            ${psPersonOptions(PS_REQUESTERS)}
          </select>
        </div>
        <div class="field">
          <label class="field-label" for="ps-role">Role</label>
          <select id="ps-role" name="role" data-req>
            <option value="Backup QA">Backup QA</option>
            <option value="Peer Reviewer">Peer reviewer</option>
          </select>
        </div>
      </div>
      <div class="field-row">
        <div class="field">
          <label class="field-label" for="ps-server">Server</label>
          <select id="ps-server" name="server" data-req>
            <option value="Standard">Standard</option>
            <option value="India Server">India server</option>
          </select>
        </div>
        <div class="field">
          <label class="field-label" for="ps-caseOwner">Assigned OIS</label>
          <select id="ps-caseOwner" name="caseOwner" data-req>
            <option value="">— Select —</option>
            ${psPersonOptions(OIS_MEMBERS)}
          </select>
        </div>
      </div>
      <div class="field">
        <label class="field-label" for="ps-reason">Reason for additional access</label>
        <textarea id="ps-reason" name="reason" data-req rows="3" placeholder="e.g. QA of the week is on leave; covering the QA for this case"></textarea>
      </div>
    </div>
    <div class="field">
      <label class="field-label" for="ps-tam">TAM / ATAM</label>
      <select id="ps-tam" name="tam" data-req>
        <option value="">— Select —</option>
        ${TAM_LIST.map(n => `<option value="${n}">${n}</option>`).join('')}
        <option value="__other">Other (type name)</option>
      </select>
    </div>
    <div class="field" data-ps-row="tamOther" style="display:none;">
      <label class="field-label" for="ps-tamOther">TAM / ATAM name</label>
      <input type="text" id="ps-tamOther" name="tamOther" data-req />
    </div>
  `,
  onMount(form) {
    const sub = form.querySelector('#ps-subject');
    const urlRow = form.querySelector('[data-ps-row="urlLimit"]');
    const oisRow = form.querySelector('[data-ps-row="oisMember"]');
    const noteRow = form.querySelector('[data-ps-row="accessNote"]');
    const revRow = form.querySelector('[data-ps-row="reviewer"]');
    const tamSel = form.querySelector('#ps-tam');
    const tamOtherRow = form.querySelector('[data-ps-row="tamOther"]');
    function refresh() {
      tamOtherRow.style.display = tamSel.value === '__other' ? '' : 'none';
      const v = sub.value;
      const showUrl = v === 'Additional Web Site Url Limit';
      const showOis = v === 'OIS Access Provision' || v === 'OIS Access Provision India Server';
      urlRow.style.display = showUrl ? '' : 'none';
      oisRow.style.display = showOis ? '' : 'none';
      noteRow.style.display = showOis ? '' : 'none';
      revRow.style.display = v === 'Additional Reviewer Access' ? '' : 'none';
    }
    sub.addEventListener('change', refresh);
    tamSel.addEventListener('change', refresh);
    // "Clear fields" resets the subject; hide its extra fields after the reset.
    form.addEventListener('reset', () => setTimeout(refresh));
    refresh();
  },
  onGenerate(form) {
    const d = Object.fromEntries(new FormData(form));
    const subject = d.subject;
    if (!subject) return null;
    const product = d.product || '';
    const account = (d.account || '').trim();
    // Greet the TAM by first name; a name typed under "Other" is used as is.
    const tam = d.tam === '__other' ? (d.tamOther || '').trim() : (d.tam || '').split(' ')[0];
    const urlLimit = (d.urlLimit || '').trim();
    const [oisEmail, oisCode] = (d.oisMember || '').split('|');

    const [qaEmail, qaCode] = (d.qaWeek || '').split('|');
    const person = (email, code) => `- ${esc(email || '')}<br>First Name: OIS Team<br>Last Name: ${esc(code || '')}<br>`;
    const rolesBlock = `If access is not yet granted, kindly assign the following roles and permissions:<br>
Dashboard: Program Manager<br>
Cookie Consent Manager: Super Admin<br>
EU OBA Portal: Super Admin<br>
Cookie Consent Manager Reporting: User<br>
WMM: Internal<br><br>
Hi ${esc(tam)}, for your information.`;

    // Access is requested only for the assigned OIS and the QA of the
    // week. Backup QAs and peer reviewers use "Additional Reviewer Access".
    const accessBody = () => {
      const same = oisEmail === qaEmail;
      const people = same
        ? `<strong>Case Owner / QA of the Week:</strong><br>${person(oisEmail, oisCode)}`
        : `<strong>Case Owner:</strong><br>${person(oisEmail, oisCode)}
<br>---------------------------------<br><br>
<strong>QA of the Week:</strong><br>${person(qaEmail, qaCode)}`;
      return `Hi Platform Support Team,<br><br>
Please confirm whether the following ${same ? 'user currently has' : 'users currently have'} access and the necessary permissions to perform CCM modifications for the <strong>${esc(account)}</strong> account based on the client's requirements.<br><br>
Additionally, please confirm if this is the correct account that we should <strong>switch to</strong> when performing the modifications in the platform.<br><br>
${people}<br>
${rolesBlock}`;
    };

    if (subject === 'OIS Access Provision' || subject === 'OIS Access Provision India Server') {
      if (!oisEmail || !qaEmail) return null;
      return { subject: `${subject} [${product}] – ${account}`, body: accessBody() };
    }
    if (subject === 'Additional Reviewer Access') {
      const [reqEmail, reqCode] = (d.requester || '').split('|');
      const [ownEmail] = (d.caseOwner || '').split('|');
      const reason = (d.reason || '').trim();
      const role = d.role || 'Backup QA';
      if (!reqEmail || !reason) return null;
      const server = d.server === 'India Server' ? ' India Server' : '';
      return {
        subject: `OIS Access Provision${server} – ${role} [${product}] – ${account}`,
        body: `Hi Platform Support Team,<br><br>
I am the <strong>${esc(role)}</strong> for the <strong>${esc(account)}</strong> account${ownEmail ? ` (assigned OIS: ${esc(ownEmail)})` : ''}. Please confirm whether I currently have access and the necessary permissions to perform CCM modifications for this account.<br><br>
<strong>Reason for additional access:</strong> ${esc(reason).replace(/\n/g, '<br>')}<br><br>
Additionally, please confirm if this is the correct account that we should <strong>switch to</strong> when performing the modifications in the platform.<br><br>
<strong>${esc(role)}:</strong><br>${person(reqEmail, reqCode)}<br>
${rolesBlock}`
      };
    }
    if (subject === 'Additional Web Site Url Limit') {
      return {
        subject: `Additional Web Site URL Limit [${product}] – ${account}`,
        body: `Hi Platform Support Team,<br><br>
Kindly add <strong>${esc(urlLimit)}</strong> Web Site URL Limit for the <strong>${esc(account)}</strong> account to perform CCM modifications based on the client's requirements.<br><br>
---------------------------------<br><br>
Hi ${esc(tam)}, for your information.`
      };
    }
    if (subject === 'Enable WCAG Template') {
      return {
        subject: `Enable WCAG Template [${product}] – ${account}`,
        body: `Hi Platform Support Team,<br><br>
Could we request the activation of the WCAG template for <strong>${esc(account)}</strong> account to enable the creation of a new CM using the updated WCAG template?<br><br>
---------------------------------<br><br>
Hi ${esc(tam)}, for your information.`
      };
    }
    return null;
  }
});

// ─── Native: For QA Template ────────────────────────────
buildEmailTemplate('qa-template', {
  title: 'For Quality Check Template',
  desc: 'Hand off a case for QA — case details, mockups, scripts, task summary.',
  icon: 'file-code',
  hasSubject: true,
  formHTML: `
    <div class="field-row">
      <div class="field">
        <label class="field-label" for="qa-checker">QA checker</label>
        <select id="qa-checker" name="qaChecker" data-req>
          <option value="">— Select QA —</option>
          <option value="Archel">Archel Escaro</option>
          <option value="Tony">Antonio Canillas</option>
          <option value="Carlyn">Carlyn Orio</option>
          <option value="Jess">Jess Rey Ocon</option>
          <option value="Jim">Jim Batumalake</option>
          <option value="Kristian">Kristian June Kawaling</option>
          <option value="Elan">Mike Elan Cohn Cole</option>
          <option value="Steph">Stephen Terez</option>
        </select>
      </div>
      <div class="field">
        <label class="field-label" for="qa-product">Case product</label>
        <select id="qa-product" name="ccmProduct">
          <option value="CCMAdv">Cookie Consent Manager Advanced</option>
          <option value="CCMAdv with Self-Service View">CCM Advanced with Self-Service View</option>
          <option value="CCMPro">Cookie Consent Manager Professional</option>
          <option value="MAC">Mobile App Consent Manager</option>
          <option value="Ads">Ads Compliance Manager</option>
        </select>
      </div>
    </div>

    <div class="field">
      <label class="field-label">Tags</label>
      <div class="qa-checks">
        <label><input type="checkbox" name="urgent" /> Urgent</label>
        <label><input type="checkbox" name="topClient" /> Top client</label>
        <label><input type="checkbox" name="quickfix" /> Quickfix</label>
        <label><input type="checkbox" name="scheduled" /> Scheduled</label>
      </div>
    </div>

    <div class="field-row">
      <div class="field">
        <label class="field-label" for="qa-caseNumber">Case #</label>
        <input type="number" id="qa-caseNumber" name="caseNumber" />
      </div>
      <div class="field">
        <label class="field-label" for="qa-sfdcLink">SFDC link</label>
        <input type="url" id="qa-sfdcLink" name="sfdcLink" placeholder="https://..." />
      </div>
    </div>

    <div class="field">
      <label class="field-label" for="qa-client">Account name</label>
      <input type="text" id="qa-client" name="client" />
    </div>

    <div data-qa-section="cm">
      <div data-qa-cm-list></div>
      <button type="button" class="btn-ghost" data-qa-add-cm>${svgIcon('plus', 12)} Add another CM instance</button>
    </div>

    <div data-qa-section="ads" style="display:none;">
      <div class="field-row">
        <div class="field">
          <label class="field-label" for="qa-partnerID">Partner ID</label>
          <input type="text" id="qa-partnerID" name="partnerID" />
        </div>
        <div class="field">
          <label class="field-label" for="qa-advertisingID">Advertising ID</label>
          <input type="text" id="qa-advertisingID" name="advertisingID" />
        </div>
      </div>
    </div>

    <div class="field">
      <label class="field-label">Optional fields</label>
      <div class="qa-checks qa-optional-toggles">
        <label><input type="checkbox" data-qa-toggle="scriptCode" /> Script code</label>
        <label><input type="checkbox" data-qa-toggle="reference" /> Reference</label>
        <label><input type="checkbox" data-qa-toggle="assignedRows" /> Assigned rows</label>
        <label><input type="checkbox" data-qa-toggle="workbook" /> Workbook</label>
        <label><input type="checkbox" data-qa-toggle="notes" /> Notes</label>
      </div>
    </div>

    <div class="field" data-qa-opt="scriptCode" style="display:none;">
      <label class="field-label" for="qa-scriptCode">Script code</label>
      <textarea id="qa-scriptCode" name="scriptCode" rows="4"></textarea>
    </div>
    <div class="field" data-qa-opt="reference" style="display:none;">
      <label class="field-label" for="qa-reference">Reference</label>
      <input type="url" id="qa-reference" name="reference" />
    </div>
    <div class="field-row" data-qa-opt="assignedRows" style="display:none;">
      <div class="field">
        <label class="field-label" for="qa-numRows"># of rows</label>
        <input type="text" id="qa-numRows" name="numRows" />
      </div>
      <div class="field">
        <label class="field-label" for="qa-assignedRows">Assigned rows link</label>
        <input type="url" id="qa-assignedRows" name="assignedRows" />
      </div>
    </div>
    <div class="field" data-qa-opt="workbook" style="display:none;">
      <label class="field-label" for="qa-workbook">CM workbook</label>
      <input type="url" id="qa-workbook" name="workbook" />
    </div>

    <div class="field">
      <label class="field-label" for="qa-changelog">Changelog link</label>
      <input type="url" id="qa-changelog" name="changelog" />
    </div>
    <div class="field">
      <label class="field-label" for="qa-checklist">Implementation checklist</label>
      <input type="url" id="qa-checklist" name="checklist" />
    </div>

    <div class="field">
      <label class="field-label">Task summary</label>
      <div data-qa-task-list></div>
      <div class="qa-task-add">
        <input type="text" data-qa-task-input placeholder="Type a task and press Enter…" />
        <button type="button" class="btn-ghost" data-qa-task-add>${svgIcon('plus', 12)} Add</button>
      </div>
    </div>

    <div class="field" data-qa-opt="notes" style="display:none;">
      <label class="field-label" for="qa-note">Notes to TAM / QA</label>
      <textarea id="qa-note" name="note" rows="3"></textarea>
    </div>

    <div class="field">
      <label><input type="checkbox" name="includeFooter" checked /> Include the standard environment-tested footer</label>
    </div>
  `,
  onMount(form) {
    // CM domain + mockup + per-row links repeater
    const cmList = form.querySelector('[data-qa-cm-list]');
    const isMac = () => form.querySelector('#qa-product').value === 'MAC';
    const addCmRow = () => {
      const row = document.createElement('div');
      row.className = 'qa-cm-row';
      row.innerHTML = `
        <div class="field"><label class="field-label">Consent Manager domain</label><input type="text" data-qa-cm-domain aria-label="Consent Manager domain" /></div>
        <div class="field" data-qa-cm-mockup-wrap><label class="field-label">Mockup link</label><input type="url" data-qa-cm-mockup aria-label="Mockup link" /></div>
        <div class="field" data-qa-cm-mac-wrap style="display:none;"><label class="field-label">Mac preview link</label><input type="url" data-qa-cm-mac /></div>
        <div class="field"><label class="field-label">Script link</label><input type="url" data-qa-cm-script aria-label="Script link" /></div>
        <div class="field"><label class="field-label">Live link</label><input type="url" data-qa-cm-live aria-label="Live link" /></div>
        <div class="field"><label class="field-label">TDP link</label><input type="url" data-qa-cm-tdp aria-label="TDP link" /></div>
        <button type="button" class="btn-ghost qa-row-remove" data-qa-cm-remove aria-label="Remove">${svgIcon('x', 12)}</button>
      `;
      if (isMac()) {
        row.querySelector('[data-qa-cm-mockup-wrap]').style.display = 'none';
        row.querySelector('[data-qa-cm-mac-wrap]').style.display = '';
      }
      cmList.appendChild(row);
    };
    addCmRow();
    form.querySelector('[data-qa-add-cm]').addEventListener('click', addCmRow);
    cmList.addEventListener('click', e => {
      const btn = e.target.closest('[data-qa-cm-remove]');
      if (btn) {
        const row = btn.parentElement;
        if (cmList.children.length > 1) row.remove();
        else flashRow(row);
      }
    });
    function flashRow(row) {
      row.style.transition = 'background 0.4s'; row.style.background = 'var(--accent-glow)';
      setTimeout(() => row.style.background = '', 400);
    }

    // Ads vs CM toggle based on product; MAC swaps mockup→mac-preview per row
    const product = form.querySelector('#qa-product');
    const cmSection = form.querySelector('[data-qa-section="cm"]');
    const adsSection = form.querySelector('[data-qa-section="ads"]');
    function refreshProduct() {
      const isAds = product.value === 'Ads';
      const mac = isMac();
      cmSection.style.display = isAds ? 'none' : '';
      adsSection.style.display = isAds ? '' : 'none';
      cmList.querySelectorAll('.qa-cm-row').forEach(r => {
        r.querySelector('[data-qa-cm-mockup-wrap]').style.display = mac ? 'none' : '';
        r.querySelector('[data-qa-cm-mac-wrap]').style.display = mac ? '' : 'none';
      });
    }
    product.addEventListener('change', refreshProduct);
    refreshProduct();

    // Optional field show/hide
    form.querySelectorAll('[data-qa-toggle]').forEach(cb => {
      cb.addEventListener('change', () => {
        const target = form.querySelector(`[data-qa-opt="${cb.dataset.qaToggle}"]`);
        if (target) target.style.display = cb.checked ? '' : 'none';
      });
    });

    // Task list repeater
    const taskList = form.querySelector('[data-qa-task-list]');
    const taskInput = form.querySelector('[data-qa-task-input]');
    const addTask = () => {
      const v = taskInput.value.trim();
      if (!v) return;
      const row = document.createElement('div');
      row.className = 'qa-task-row';
      row.innerHTML = `<input type="text" value="${esc(v)}" /><button type="button" class="btn-ghost qa-row-remove" aria-label="Remove">${svgIcon('x', 12)}</button>`;
      row.querySelector('button').addEventListener('click', () => row.remove());
      taskList.appendChild(row);
      taskInput.value = '';
      taskInput.focus();
    };
    form.querySelector('[data-qa-task-add]').addEventListener('click', addTask);
    taskInput.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); addTask(); } });
  },
  onGenerate(form) {
    const d = Object.fromEntries(new FormData(form));
    if (!d.qaChecker) return null;
    const tags = [
      d.scheduled ? '[Scheduled]' : '',
      d.urgent ? '[URGENT]' : '',
      d.topClient ? '[Top Client]' : '',
      d.quickfix ? '[Quickfix]' : ''
    ].filter(Boolean).join(' ');
    const ccmProduct = d.ccmProduct || '';
    const caseNumber = d.caseNumber || '';
    const subject = `${tags}${tags ? ' ' : ''}OIS for Quality Check | ${ccmProduct} | Case# ${caseNumber}`.trim();

    let body = `Hi ${esc(d.qaChecker)},<br><br>
Please do a quality check for this <a href="${esc(d.sfdcLink || '#')}" target="_blank">request</a>.<br><br>`;

    if (d.client) body += `<strong>Account Name:</strong> ${esc(d.client)}<br>`;

    const isAds = ccmProduct === 'Ads';
    const isMacProd = ccmProduct === 'MAC';
    if (!isAds) {
      const rows = form.querySelectorAll('.qa-cm-row');
      rows.forEach(r => {
        const dom    = r.querySelector('[data-qa-cm-domain]').value.trim();
        const mock   = r.querySelector('[data-qa-cm-mockup]').value.trim();
        const mac    = r.querySelector('[data-qa-cm-mac]').value.trim();
        const script = r.querySelector('[data-qa-cm-script]').value.trim();
        const live   = r.querySelector('[data-qa-cm-live]').value.trim();
        const tdp    = r.querySelector('[data-qa-cm-tdp]').value.trim();
        if (dom)    body += `<strong>Consent Manager Domain:</strong> ${esc(dom)}<br>`;
        if (!isMacProd && mock) body += `<strong>Mockup:</strong> <a href="${esc(mock)}" target="_blank">${esc(dom || 'Mockup')} Mockup</a><br>`;
        if (isMacProd && mac)   body += `<strong>Mac Preview:</strong> <a href="${esc(mac)}" target="_blank">Mac Preview</a><br>`;
        if (script) body += `<strong>Script Link:</strong> <a href="${esc(script)}" target="_blank">Script</a><br>`;
        if (live)   body += `<strong>Live:</strong> <a href="${esc(live)}" target="_blank">${esc(live)}</a><br>`;
        if (tdp)    body += `<strong>TDP:</strong> <a href="${esc(tdp)}" target="_blank">Tracker Details Page</a><br>`;
        if (dom || mock || mac || script || live || tdp) body += `<br>`;
      });
    } else {
      if (d.partnerID) body += `<strong>PID:</strong> ${esc(d.partnerID)}<br>`;
      if (d.advertisingID) body += `<strong>AID:</strong> ${esc(d.advertisingID)}<br>`;
    }
    if (d.scriptCode)  body += `<strong>Script:</strong><br><pre style="white-space:pre-wrap;font-family:monospace;font-size:12px;margin:6px 0;">${esc(d.scriptCode)}</pre>`;
    if (d.changelog)   body += `<strong>Changelog:</strong> <a href="${esc(d.changelog)}" target="_blank">${esc(d.client || 'Account')} Changelog</a><br>`;
    if (d.reference)   body += `<strong>Reference:</strong> <a href="${esc(d.reference)}" target="_blank">Reference</a><br>`;
    if (d.assignedRows)body += `<strong>Assigned Rows:</strong> <a href="${esc(d.assignedRows)}" target="_blank">[Rows ${esc(d.numRows || '')}] Assigned Link</a><br>`;
    if (d.workbook)    body += `<strong>CM Workbook:</strong> <a href="${esc(d.workbook)}" target="_blank">Workbook</a><br>`;
    if (d.checklist)   body += `<strong>Implementation Checklist:</strong> <a href="${esc(d.checklist)}" target="_blank">${esc(d.client || 'Account')}_${esc(caseNumber)}_Implementation Checklist</a><br>`;

    body += `<br><strong>Task Summary:</strong><br>`;
    const tasks = form.querySelectorAll('.qa-task-row input');
    const safeText = s => String(s).replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
    if (tasks.length) {
      tasks.forEach(t => { if (t.value.trim()) body += `- ${safeText(t.value.trim())}<br>`; });
    } else {
      body += `<em style="color:#888;">(no tasks added)</em><br>`;
    }

    if (d.note) body += `<br><br><strong>Notes to TAM/QA:</strong><br>${esc(d.note)}<br>`;
    if (d.quickfix) body += `<br><strong>Note:</strong> This task is a quick fix; therefore, the implementation checklist and the QA process have been foregone in exchange for quick turnaround.<br>`;

    if (d.includeFooter) {
      body += `<br>---------------------------------------------------------<br>
The recent implementation has been tested in the following environment:<br>
Desktop Browsers: Safari, Chrome, Mozilla Firefox, Edge<br>
Mobile Devices/Emulator: iPhone 17, iPhone 16, iPhone 15, iPad Pro 2025 – Safari and Chrome; Samsung S24, S25 – Firefox and Chrome<br>
<strong>If you don't see the changes, please clear your browser cache and hard reload.</strong>
<p style="font-style: italic; font-size: 12px; margin-top:10px;">Disclaimer: The OIS team implements the cookie consent banner and modal in accordance with the client's request. All aspects related to data privacy laws are subject to thorough review and coordination with the technical account managers.</p>`;
    }

    return { subject, body };
  }
});
