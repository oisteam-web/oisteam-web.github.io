/* 05-legacy-banner.js
   BANNER VERBIAGE: Default banner in legacyDefaultBannerCon, State banner in
   legacyStateBannerCon. Keep the ${…} placeholders. The form is in
   js/10-banner-generator.js.
   Legacy Banner template functions
   Part of OIS Centralized Hub. Safe to edit here (the old single-file build is no longer used).
   Load order is significant. */

/* ─── Legacy Banner template functions (inlined for native module) ─── */
// === legacy defaultBanner ===
function legacyDefaultBannerCon(val1,val2,val3,val4,val5,val6,val7,val8) {
    return `<style>
:root {
  --trusteBannerBgColor: ${val1};
  --trusteBannerTextColor: ${val2};
  --trusteADBtnBgColor: ${val3};
  --trusteADBtnTxtColor: ${val4};
  --trusteManageBtnBgColor: ${val5};
  --trusteMBtnTxtColor: ${val6};
  --trusteBannerlinkColor: ${val7};
}

@font-face{
    font-family:"Source Sans Pro";
    font-weight: normal;
    src:url(https://consent.trustarc.com/get?name=SourceSansPro-Regular.woff2) format("woff2");
}

@font-face{
    font-family:"Source Sans Pro";
    font-weight: 600;
    src:url(https://consent.trustarc.com/get?name=SourceSansPro-SemiBold.woff2) format("woff2");
}


@font-face{
    font-family:"Source Sans Pro";
    font-weight: bold;
    src:url(https://consent.trustarc.com/get?name=SourceSansPro-Bold.woff2) format("woff2")
}

#consent_blackbar {
 z-index: 2147483641!important;
}

#truste-repop-msg element #truste-repop-msg {
    display: none;
}

#truste-consent-track {
    padding: 14px 18px 18px 18px;
    background-color: var(--trusteBannerBgColor);
    direction: {{[ltr]}};
/*    border-radius: 20px 20px 0 0;*/
    border-radius: 0;
    box-shadow: 0px 4px 30px 0px rgba(0, 0, 0, 0.08);
}

#truste-consent-text {
    color: var(--trusteBannerTextColor);
    font-size: 14px;
    margin: 0px 0px 8px 0px;
    font-weight: normal;
    line-height: 26px;
}

#truste-consent-button,
#truste-consent-required {
    background: var(--trusteADBtnBgColor);
    border: 1px solid var(--trusteADBtnBgColor);
    color: var(--trusteADBtnTxtColor);
    padding: 5px 10px;
    border-radius: 100px;
    cursor: pointer;
    min-width: 148px;
    height: auto;
    font-size: 14px;
  font-family: Source Sans Pro, sans-serif;
  font-weight: normal;
}

#truste-show-consent {
    background: var(--trusteManageBtnBgColor);
    border: 1px solid var(--trusteManageBtnBgColor);
    color: var(--trusteMBtnTxtColor);
    padding: 5px 10px;
    border-radius: 100px;
    cursor: pointer;
    min-width: 148px;
    height: auto;
    font-size: 14px;
  font-family: Source Sans Pro, sans-serif;
}

#truste-privacy-button, .truste-cookie-link {
    color: var(--trusteBannerlinkColor);
    text-decoration: underline;
}

#truste-privacy-button:hover, .truste-cookie-link:hover {
    color: var(--trusteBannerlinkColor);
    text-decoration: underline;
}

.do-not-sell-link-banner {
    color: rgba(225, 26, 119, 1);
    text-decoration: underline;
}

.do-not-sell-link-banner:hover {
    color: rgba(225, 26, 119, 1);
    text-decoration: underline;
}

.truste-messageColumn {
    font-family: "Source Sans Pro", sans-serif;
    font-size: 14px;
    color: #fff;
    margin: 15px 0px 15px 0px;
    float: left;
}

.truste-buttonsColumn {
    float: right;
    margin: 10px 0px 0px 0px;
    font-size: 15px;
    font-family: "Source Sans Pro", sans-serif;
}


/*IRM MODAL CSS*/
.truste_irm_box_overlay {
    height: auto !important;
    margin: 70px auto 70px var(--truste-box-overlay-margin-left) !important;
}

.truste_irm_outerdiv{
 position: fixed; 
}

@media only screen and (max-width:920px) {
    .truste_irm_box_overlay {
        width: 80% !important;
    }
}

/* MOBILE ONLY */


@media screen and (min-width: 1px) and (max-width: 500px) {
    .truste-messageColumn {
        float: none;
    }

    .truste-buttonsColumn {
        float: none;
    }

    #truste-show-consent {
        display: block;
        width: 95%;
        margin: 0px auto;
    }

    #truste-consent-button,
    #truste-consent-required {
        display: block;
        width: 95%;
        margin: 5px auto;
    }
}
</style>
<div id="truste-consent-track" style="display:none;position:fixed;left:0;right:0;${val8}z-index:999999;">
    <div id="truste-consent-content" style="overflow: hidden;">
        <div id="truste-consent-text" class="truste-messageColumn">{{[This site uses cookies and related technologies, as described in&nbsp;our&nbsp;]}}<a href="{{[https://trustarc.com/privacy-policy/]}}" target="_blank" id="truste-privacy-button" style="cursor:pointer;" class="truste-privacy-link">{{[privacy&nbsp;policy]}}</a>{{[, for purposes that may include site operation, analytics, enhanced user experience, or advertising. You may choose to consent to our use of these technologies, or manage your own preferences.]}}</div>
        <div id="truste-consent-buttons" class="truste-buttonsColumn">
            <span id="truste-repop-msg" style="padding: 7px 10px; background: #F9EDBE; border:1px solid #F0C36D; margin: 11px 0px 13px; line-height: 16px;color: #AF7501; display:none;"></span>
            <button id="truste-show-consent" type="button">{{[Manage Settings]}}</button>
            <button id="truste-consent-button" type="button">{{[Accept]}}</button>
            <button id="truste-consent-required" type="button">{{[Reject All]}}</button>
        </div>
    </div>
</div>`;
}

// === legacy stateBanner ===
function legacyStateBannerCon(val1,val2,val3,val4,val5,val6,val7,val8) {
    return `<style>
:root {
  --trusteBannerBgColor: ${val1};
  --trusteBannerTextColor: ${val2};
  --trusteADBtnBgColor: ${val3};
  --trusteADBtnTxtColor: ${val4};
  --trusteManageBtnBgColor: ${val5};
  --trusteMBtnTxtColor: ${val6};
  --trusteBannerlinkColor: ${val7};
}

@font-face{
    font-family:"Source Sans Pro";
    font-weight: normal;
    src:url(https://consent.trustarc.com/get?name=SourceSansPro-Regular.woff2) format("woff2");
}

@font-face{
    font-family:"Source Sans Pro";
    font-weight: 600;
    src: url(https://consent.trustarc.com/get?name=SourceSansPro-SemiBold.woff2) format("woff2");
}


@font-face{
    font-family:"Source Sans Pro";
    font-weight: bold;
    src:url(https://consent.trustarc.com/get?name=SourceSansPro-Bold.woff2) format("woff2");
}

#consent_blackbar {
 z-index: 2147483641!important;
}

#truste-repop-msg element #truste-repop-msg {
    display: none;
}

#truste-consent-track {
    padding: 14px 18px 18px 18px;
    background-color: var(--trusteBannerBgColor);
    direction: {{[ltr]}};
/*    border-radius: 20px 20px 0 0;*/
    border-radius: 0;
    box-shadow: 0px 4px 30px 0px rgba(0, 0, 0, 0.08);
}

#truste-consent-text {
    color: var(--trusteBannerTextColor);
    font-size: 14px;
    margin: 0px 0px 8px 0px;
    font-weight: 300;
    line-height: 26px;
}

#truste-consent-button,
#truste-consent-required {
    background: var(--trusteADBtnBgColor);
    border: 1px solid var(--trusteADBtnBgColor);
    color: var(--trusteADBtnTxtColor);
    padding: 5px 10px;
    border-radius: 100px;
    cursor: pointer;
    min-width: 148px;
    height: auto;
    font-size: 14px;
    font-family: Source Sans Pro, sans-serif;
    font-weight: normal;
}

#truste-show-consent {
    background: var(--trusteManageBtnBgColor);
    border: 1px solid var(--trusteManageBtnBgColor);
    color: var(--trusteBannerlinkColor);
    padding: 5px 10px;
    border-radius: 100px;
    cursor: pointer;
    min-width: 148px;
    height: auto;
    font-size: 14px;
    font-family: Source Sans Pro, sans-serif;
    font-weight: normal;
}

a#do-not-sell-link {
    color: var(--trusteBannerlinkColor);
}

#truste-privacy-button, .truste-cookie-link {
    color: var(--trusteBannerlinkColor);
    text-decoration: underline;
}

#truste-privacy-button:hover, .truste-cookie-link:hover {
    color: var(--trusteBannerlinkColor);
    text-decoration: underline;
}

.do-not-sell-link-banner {
    color: rgba(225, 26, 119, 1);
    text-decoration: underline;
}

.do-not-sell-link-banner:hover {
    color: rgba(225, 26, 119, 1);
    text-decoration: underline;
}

.truste-messageColumn {
    font-family: Source Sans Pro, sans-serif;
    font-weight: normal;
    font-size: 14px;
    color: #fff;
    margin: 15px 0px 15px 0px;
    float: left;
}

.truste-buttonsColumn {
    float: right;
    margin: 10px 0px 0px 0px;
    font-size: 15px;
    font-family: Source Sans Pro, sans-serif;
    font-weight: normal;
}


/*IRM MODAL CSS*/
.truste_irm_box_overlay {
    height: auto !important;
    margin: 70px auto 70px var(--truste-box-overlay-margin-left) !important;
}

.truste_irm_outerdiv{
 position: fixed; 
}

@media only screen and (max-width:920px) {
    .truste_irm_box_overlay {
        width: 80% !important;
    }
}

/* MOBILE ONLY */


@media screen and (min-width: 1px) and (max-width: 500px) {
    .truste-messageColumn {
        float: none;
    }

    .truste-buttonsColumn {
        float: none;
    }

    #truste-show-consent {
        display: block;
        width: 95%;
        margin: 0px auto;
    }

    #truste-consent-button,
    #truste-consent-required {
        display: block;
        width: 95%;
        margin: 5px auto;
    }
}
</style>
<div id="truste-consent-track" style="display:none;position:fixed;left:0;right:0;${val8}z-index:999999;">
    <div id="truste-consent-content" style="overflow: hidden;">
        <div id="truste-consent-text" class="truste-messageColumn">{{[Some U.S. state privacy laws offer their residents specific consumer privacy rights, which we respect as described in our&nbsp;]}}{{[Privacy Policy]}}{{[. To opt-out of our making available to third parties information relating to cookies and similar technologies for advertising purposes, select &quot;Decline All&quot;. To exercise other rights you may have related to cookies, select &quot;More Info&quot; or see this&nbsp;]}}<a href="https://trustarc.com/privacy-policy/" target="_blank" id="do-not-sell-link">"{{[Do Not Sell or Share My Personal Information]}}"</a> {{[link.]}}</div>
        <div id="truste-consent-buttons" class="truste-buttonsColumn">
            <span id="truste-repop-msg" style="padding: 7px 10px; background: #F9EDBE; border:1px solid #F0C36D; margin: 11px 0px 13px; line-height: 16px;color: #AF7501; display:none;"></span>
            <button id="truste-consent-button" type="button">{{[Accept All]}}</button>
      <button id="truste-consent-required" type="button">{{[Decline All]}}</button>
      <button id="truste-show-consent" type="button">{{[More Info]}}</button>
        </div>
    </div>
</div>`;
}

