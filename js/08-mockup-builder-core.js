/* js/08-mockup-builder-core.js
   Shared by the hub's native "Mockup builder" tool (js/07-app.js) and the
   shareable CCM EasyView page (mockup-builder.html), so both always use the
   same language list and the same link format.

   Ported from the OIS CM mockup builder (ois_cm_mockup_builder.html).
   Link parameters are unchanged: domain, country, language, behavior, banner,
   additional_params, execute=1 (auto-execute), hidesettings=1 (stealth).
   Added in V2: text=true|false — adds text=true to the CCM script. On by
   default, including for links that don't carry it. */
(function () {
  'use strict';

  // [value, label] — values are what the CCM notice script expects.
  var LANGUAGES = [
    ['en', 'English'],
    ['es', 'Spanish'],
    ['es_es', 'Continental Spanish'],
    ['es_ar', 'Spanish Argentina'],
    ['es_co', 'Spanish Colombia'],
    ['es_cl', 'Spanish Chile'],
    ['es_la', 'Spanish Latin America (es_la)'],
    ['es_mx', 'Spanish Mexico'],
    ['es_pe', 'Spanish Peru'],
    ['ar', 'Arabic'],
    ['hy', 'Armenian'],
    ['de_at', 'Austria (de_at)'],
    ['bg', 'Bulgarian'],
    ['nl_be', 'Belgium (nl_be)'],
    ['ca', 'Catalan'],
    ['ca_es', 'Catalan (ca_es)'],
    ['zh', 'Chinese (zh)'],
    ['zh_cn', 'Chinese - China (zh_cn)'],
    ['zh_HANT', 'Chinese Traditional (zh_HANT)'],
    ['zh_HANS', 'Chinese Simplified (zh_HANS)'],
    ['zh_hk', 'Chinese Hong Kong'],
    ['zh_tw', 'Chinese Taiwan'],
    ['hr', 'Croatian'],
    ['cs', 'Czech'],
    ['da', 'Danish'],
    ['nl', 'Dutch'],
    ['nl_nl', 'Dutch (nl_nl)'],
    ['et', 'Estonian'],
    ['fi', 'Finnish'],
    ['fr', 'French'],
    ['fr_ca', 'French (fr_ca)'],
    ['de', 'German'],
    ['el', 'Greek'],
    ['he', 'Hebrew'],
    ['hi', 'Hindi'],
    ['hu', 'Hungarian'],
    ['hu_hu', 'Hungarian (hu_hu)'],
    ['is', 'Icelandic'],
    ['id', 'Indonesian'],
    ['it', 'Italian'],
    ['ja', 'Japanese'],
    ['ko', 'Korean'],
    ['kk', 'Kazakh'],
    ['kk_kz', 'Kazakh (kk_kz)'],
    ['lv', 'Latvian'],
    ['lt', 'Lithuanian'],
    ['ms', 'Malay'],
    ['mt', 'Maltese'],
    ['mn', 'Mongolian'],
    ['no', 'Norwegian'],
    ['pl', 'Polish'],
    ['pt', 'Portuguese'],
    ['pt_br', 'Portuguese (pt_br)'],
    ['ro', 'Romanian'],
    ['ro_ro', 'Romanian (ro_ro)'],
    ['ru', 'Russian'],
    ['ru_ru', 'Russian (ru_ru)'],
    ['sr', 'Serbian'],
    ['sk', 'Slovak'],
    ['sl', 'Slovenian'],
    ['sv', 'Swedish'],
    ['th', 'Thai'],
    ['tr', 'Turkish'],
    ['tr_tr', 'Turkish (tr_tr)'],
    ['uk', 'Ukrainian'],
    ['uz', 'Uzbek'],
    ['vi', 'Vietnamese']
  ];

  var BEHAVIORS = [['', 'Default'], ['implied', 'Implied'], ['expressed', 'Expressed']];

  // Leading "&"s are trimmed, as in the original tool.
  function cleanParams(s) { return String(s || '').trim().replace(/^&+/, ''); }

  // Normalised settings object from anything form-like.
  function normalize(o) {
    o = o || {};
    return {
      domain: String(o.domain || '').trim(),
      country: String(o.country || '').trim().slice(0, 2),
      language: o.language || 'en',
      behavior: o.behavior || '',
      banner: String(o.banner) === 'false' ? 'false' : 'true',
      text: String(o.text) === 'false' ? 'false' : 'true',
      additional_params: cleanParams(o.additional_params)
    };
  }

  // Read settings from a query string. Links made by the original tool
  // double-encoded additional_params, so decode once more if it still looks
  // encoded.
  function parse(search) {
    var p = new URLSearchParams(search || '');
    var extra = p.get('additional_params') || '';
    if (/%[0-9A-Fa-f]{2}/.test(extra)) {
      try { extra = decodeURIComponent(extra); } catch (e) { /* keep as is */ }
    }
    var s = normalize({
      domain: p.get('domain'),
      country: p.get('country'),
      language: p.get('language'),
      behavior: p.get('behavior'),
      banner: p.get('banner') || 'true',
      text: p.get('text') || 'true',
      additional_params: extra
    });
    s.execute = p.get('execute') === '1';
    s.hidesettings = p.get('hidesettings') === '1';
    return s;
  }

  // The three shareable links for a settings object.
  function buildLinks(pageUrl, settings) {
    var s = normalize(settings);
    var p = new URLSearchParams();
    p.set('domain', s.domain);
    p.set('country', s.country);
    p.set('language', s.language);
    p.set('behavior', s.behavior);
    p.set('banner', s.banner);
    p.set('text', s.text);
    p.set('additional_params', s.additional_params);
    var base = String(pageUrl).split(/[?#]/)[0];
    var link = base + '?' + p.toString();
    return { link: link, auto: link + '&execute=1', stealth: link + '&execute=1&hidesettings=1' };
  }

  // URL of TrustArc's CCM notice script for a settings object.
  function noticeScriptUrl(settings) {
    var s = normalize(settings);
    var url = 'https://consent.trustarc.com/notice' +
      '?domain=' + encodeURIComponent(s.domain) +
      '&c=teconsent' +
      '&behavior=' + encodeURIComponent(s.behavior) +
      '&country=' + encodeURIComponent(s.country) +
      '&js=nj&noticeType=bb' +
      '&language=' + encodeURIComponent(s.language);
    if (s.additional_params) url += '&' + s.additional_params;
    // text=true checkbox (on by default). Skipped if Additional parameters
    // already sets text=…, so that value wins.
    if (s.text === 'true' && !/(^|&)text=/.test(s.additional_params)) url += '&text=true';
    return url;
  }

  window.MockupBuilder = {
    LANGUAGES: LANGUAGES,
    BEHAVIORS: BEHAVIORS,
    normalize: normalize,
    parse: parse,
    buildLinks: buildLinks,
    noticeScriptUrl: noticeScriptUrl
  };
})();
