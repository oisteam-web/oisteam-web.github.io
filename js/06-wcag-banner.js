/* js/06-wcag-banner.js — V3 (modular generator code bundled as one classic script).
   BANNER VERBIAGE: edit the text inside {{[ … ]}} in VARIANTS (default / state)
   below. Keep the {{[ ]}} markers. Button labels are in the same place.
   The form (fields, preview, copy buttons) is in js/10-banner-generator.js.

   Sections, in order:  icons -> utils -> options defaults -> theme -> styles
                        -> banner (VARIANTS + markup) -> GPC script -> globals
   Globals used by js/10-banner-generator.js:
     defaultBannerCon(options)   Default banner HTML
     stateBannerCon(options)     State banner HTML
     WCAG_DEFAULTS               fallback value for every form field
     WCAG_DEFAULT_GRADIENT       default Accept/Decline gradient (placeholder text)
     WCAG_GPC_CODE               static GPC script for the "GPC code" button
   Part of OIS Centralized Hub. Load order is significant. */

(function () {
"use strict";

/* ═══ Icons ═══ */
const icons = (() => {
/**
 * Inline SVG icons used by the banner CSS.
 *
 * Each export is a complete CSS value, e.g. url("data:image/svg+xml,..."),
 * so it can be dropped straight into `background-image: ...;`.
 * Colour arguments must already be URL-safe (see encodeHexColor in utils.js).
 */

const warning = `url("data:image/svg+xml,<svg width=%2215%22 height=%2215%22 viewBox=%220 0 15 15%22 fill=%22none%22 xmlns=%22http://www.w3.org/2000/svg%22><g clip-path=%22url(%23clip0_3992_826)%22><path fill-rule=%22evenodd%22 clip-rule=%22evenodd%22 d=%22M7.5 14.5C6.11553 14.5 4.76215 14.0895 3.61101 13.3203C2.45987 12.5511 1.56266 11.4579 1.03285 10.1788C0.503033 8.8997 0.36441 7.49224 0.634506 6.13437C0.904603 4.7765 1.57129 3.52922 2.55026 2.55026C3.52922 1.57129 4.7765 0.904603 6.13437 0.634506C7.49224 0.36441 8.8997 0.503033 10.1788 1.03285C11.4579 1.56266 12.5511 2.45987 13.3203 3.61101C14.0895 4.76215 14.5 6.11553 14.5 7.5C14.5 9.35652 13.7625 11.137 12.4497 12.4497C11.137 13.7625 9.35652 14.5 7.5 14.5ZM7.5 1.66667C6.34628 1.66667 5.21846 2.00879 4.25918 2.64976C3.29989 3.29074 2.55222 4.20178 2.11071 5.26768C1.66919 6.33358 1.55367 7.50647 1.77876 8.63803C2.00384 9.76958 2.55941 10.809 3.37521 11.6248C4.19102 12.4406 5.23042 12.9962 6.36198 13.2212C7.49353 13.4463 8.66642 13.3308 9.73232 12.8893C10.7982 12.4478 11.7093 11.7001 12.3502 10.7408C12.9912 9.78154 13.3333 8.65373 13.3333 7.5C13.3333 5.95291 12.7188 4.46918 11.6248 3.37521C10.5308 2.28125 9.0471 1.66667 7.5 1.66667ZM7.49996 8.27777C7.34588 8.27576 7.19867 8.21365 7.08971 8.10469C6.98075 7.99573 6.91864 7.84852 6.91663 7.69444V4.97222C6.91663 4.81751 6.97808 4.66914 7.08748 4.55974C7.19688 4.45034 7.34525 4.38889 7.49996 4.38889C7.65467 4.38889 7.80304 4.45034 7.91244 4.55974C8.02183 4.66914 8.08329 4.81751 8.08329 4.97222V7.69444C8.08128 7.84852 8.01917 7.99573 7.91021 8.10469C7.80125 8.21365 7.65404 8.27576 7.49996 8.27777ZM7.08971 10.438C7.19867 10.547 7.34588 10.6091 7.49996 10.6111C7.65404 10.6091 7.80125 10.547 7.91021 10.438C8.01917 10.3291 8.08128 10.1818 8.08329 10.0278V9.63888C8.08329 9.48417 8.02183 9.33579 7.91244 9.2264C7.80304 9.117 7.65467 9.05554 7.49996 9.05554C7.34525 9.05554 7.19688 9.117 7.08748 9.2264C6.97808 9.33579 6.91663 9.48417 6.91663 9.63888V10.0278C6.91864 10.1818 6.98075 10.3291 7.08971 10.438Z%22 fill=%22%23763CAD%22/></g><defs><clipPath id=%22clip0_3992_826%22><rect width=%2214%22 height=%2214%22 fill=%22white%22 transform=%22translate(0.5 0.5)%22/></clipPath></defs></svg>")`;

const accept = () => `url("data:image/svg+xml, <svg width=%2224%22 height=%2224%22 viewBox=%220 0 24 24%22 fill=%22none%22 xmlns=%22http://www.w3.org/2000/svg%22><path d=%22M20.2282 9.55C19.798 9.04 19.1777 8.75 18.5073 8.75H14.4754V6C14.4754 4.48 13.2448 3.25 11.644 3.25C10.9437 3.25 10.3134 3.67 10.0333 4.32L7.49204 10.25H5.62114C4.31051 10.25 3.25 11.31 3.25 12.62V18.39C3.25 19.69 4.32052 20.75 5.62114 20.75H17.1867C18.2772 20.75 19.2077 19.97 19.3978 18.89L20.7184 11.39C20.8285 10.73 20.6484 10.06 20.2182 9.55H20.2282ZM5.62114 19.25C5.14091 19.25 4.75072 18.86 4.75072 18.39V12.62C4.75072 12.14 5.14091 11.75 5.62114 11.75H7.23192V19.25H5.62114ZM17.9271 18.63C17.867 18.99 17.5569 19.25 17.1867 19.25H8.74265V11.15L11.4139 4.9C11.454 4.81 11.544 4.74 11.7341 4.74C12.4244 4.74 12.9747 5.3 12.9747 5.99V10.24H18.5073C18.7375 10.24 18.9376 10.33 19.0776 10.5C19.2177 10.67 19.2777 10.89 19.2377 11.12L17.9171 18.62L17.9271 18.63Z%22 fill=%22currentColor%22 /></svg>")`;

const moreInfo = () => `url("data:image/svg+xml, <svg width=%2224%22 height=%2224%22 viewBox=%220 0 24 24%22 fill=%22none%22 xmlns=%22http://www.w3.org/2000/svg%22><path fill-rule=%22evenodd%22 clip-rule=%22evenodd%22 d=%22M11.2089 20.5762C11.4784 20.6896 11.7676 20.7487 12.06 20.75C12.6447 20.732 13.1998 20.489 13.6097 20.0717C14.0196 19.6544 14.2526 19.0949 14.26 18.51C14.2609 18.4125 14.2872 18.317 14.3363 18.2328C14.3854 18.1486 14.4556 18.0787 14.54 18.03C14.6283 17.9976 14.7239 17.9907 14.8158 18.0102C14.9078 18.0296 14.9924 18.0746 15.06 18.14C15.2662 18.3462 15.5109 18.5098 15.7803 18.6214C16.0497 18.733 16.3384 18.7904 16.63 18.7904C16.9216 18.7904 17.2103 18.733 17.4797 18.6214C17.7491 18.5098 17.9939 18.3462 18.2 18.14C18.4046 17.9316 18.5657 17.6846 18.6739 17.4133C18.782 17.1421 18.8351 16.852 18.83 16.56C18.8253 15.9751 18.5921 15.4152 18.18 15C18.1146 14.9324 18.0696 14.8478 18.0502 14.7558C18.0307 14.6638 18.0376 14.5683 18.07 14.48C18.1122 14.3987 18.1751 14.33 18.2524 14.2809C18.3296 14.2317 18.4185 14.2038 18.51 14.2C18.8015 14.2026 19.0907 14.1478 19.3611 14.0387C19.6315 13.9296 19.8777 13.7682 20.0857 13.5639C20.2937 13.3597 20.4594 13.1164 20.5734 12.848C20.6874 12.5797 20.7474 12.2915 20.75 12C20.732 11.4153 20.489 10.8602 20.0717 10.4503C19.6544 10.0404 19.0949 9.80745 18.51 9.8C18.4105 9.79231 18.3145 9.75994 18.2307 9.70581C18.1469 9.65168 18.0779 9.57751 18.03 9.49C18.0003 9.3965 17.9949 9.29701 18.0141 9.20082C18.0333 9.10463 18.0767 9.01489 18.14 8.94C18.3462 8.73385 18.5098 8.48909 18.6214 8.2197C18.733 7.95032 18.7905 7.66159 18.7905 7.37C18.7905 7.07841 18.733 6.78968 18.6214 6.5203C18.5098 6.25091 18.3462 6.00615 18.14 5.8C17.9341 5.59208 17.6875 5.42883 17.4156 5.32044C17.1438 5.21204 16.8525 5.16083 16.56 5.17C15.9751 5.17467 15.4152 5.40796 15 5.82C14.9324 5.88537 14.8478 5.93036 14.7558 5.94982C14.6639 5.96927 14.5683 5.96241 14.48 5.93C14.3987 5.88781 14.33 5.8249 14.2809 5.74764C14.2317 5.67038 14.2038 5.5815 14.2 5.49C14.2026 5.19846 14.1478 4.90926 14.0387 4.63891C13.9296 4.36855 13.7682 4.12234 13.564 3.91434C13.3597 3.70633 13.1164 3.5406 12.8481 3.42662C12.5797 3.31263 12.2915 3.25261 12 3.25C11.4102 3.2682 10.8506 3.51537 10.4399 3.93912C10.0293 4.36287 9.79973 4.92989 9.80001 5.52C9.79232 5.61947 9.75995 5.71546 9.70582 5.79927C9.65169 5.88308 9.57752 5.95207 9.49001 6C9.39402 6.02574 9.29303 6.02638 9.19672 6.00187C9.10041 5.97735 9.01201 5.9285 8.94001 5.86C8.73385 5.65379 8.4891 5.49021 8.21971 5.3786C7.95033 5.267 7.6616 5.20955 7.37001 5.20955C7.07842 5.20955 6.78969 5.267 6.52031 5.3786C6.25092 5.49021 6.00616 5.65379 5.80001 5.86C5.59539 6.06836 5.4343 6.31538 5.32613 6.58665C5.21797 6.85792 5.1649 7.14801 5.17001 7.44C5.17468 8.02492 5.40797 8.58481 5.82001 9C5.88876 9.07395 5.93402 9.16664 5.95004 9.26633C5.96606 9.36603 5.95213 9.46823 5.91001 9.56C5.87436 9.64294 5.81604 9.71415 5.74175 9.76545C5.66746 9.81675 5.5802 9.84605 5.49001 9.85C5.19847 9.84868 4.90953 9.9048 4.63969 10.0152C4.36984 10.1255 4.12437 10.2879 3.9173 10.4931C3.71022 10.6984 3.5456 10.9424 3.43282 11.2112C3.32004 11.48 3.26132 11.7685 3.26001 12.06C3.27815 12.6481 3.52393 13.2062 3.94554 13.6166C4.36714 14.027 4.93163 14.2577 5.52001 14.26C5.61747 14.2609 5.71301 14.2872 5.79719 14.3363C5.88137 14.3854 5.95128 14.4556 6.00001 14.54C6.02873 14.631 6.0308 14.7283 6.006 14.8205C5.98119 14.9126 5.93053 14.9957 5.86001 15.06C5.6538 15.2662 5.49022 15.5109 5.37861 15.7803C5.26701 16.0497 5.20956 16.3384 5.20956 16.63C5.20956 16.9216 5.26701 17.2103 5.37861 17.4797C5.49022 17.7491 5.6538 17.9938 5.86001 18.2C6.28454 18.6077 6.8514 18.8338 7.44001 18.83C8.02493 18.8253 8.58482 18.592 9.00001 18.18C9.07396 18.1112 9.16665 18.066 9.26634 18.05C9.36604 18.034 9.46824 18.0479 9.56001 18.09C9.64295 18.1257 9.71416 18.184 9.76546 18.2583C9.81676 18.3326 9.84606 18.4198 9.85001 18.51C9.84737 18.8024 9.90252 19.0924 10.0123 19.3634C10.122 19.6344 10.2842 19.881 10.4896 20.0892C10.6949 20.2973 10.9394 20.4628 11.2089 20.5762ZM10.12 16.7C9.87797 16.5915 9.61524 16.5369 9.35001 16.54C8.82451 16.5432 8.3201 16.7471 7.94001 17.11C7.87435 17.1757 7.7964 17.2277 7.71061 17.2633C7.62482 17.2988 7.53287 17.3171 7.44001 17.3171C7.34715 17.3171 7.2552 17.2988 7.16941 17.2633C7.08362 17.2277 7.00567 17.1757 6.94001 17.11C6.87435 17.0443 6.82226 16.9664 6.78673 16.8806C6.75119 16.7948 6.7329 16.7029 6.7329 16.61C6.7329 16.5171 6.75119 16.4252 6.78673 16.3394C6.82226 16.2536 6.87435 16.1757 6.94001 16.11C7.2192 15.8299 7.40907 15.4732 7.48561 15.0852C7.56215 14.6972 7.52192 14.2952 7.37001 13.93C7.20417 13.579 6.94251 13.282 6.6152 13.0732C6.28788 12.8644 5.90823 12.7524 5.52001 12.75C5.3267 12.7531 5.13947 12.6825 4.99641 12.5525C4.85336 12.4224 4.76525 12.2427 4.75001 12.05C4.75781 11.8572 4.84058 11.6752 4.98067 11.5425C5.12077 11.4099 5.30712 11.3372 5.50001 11.34C5.88687 11.3311 6.26284 11.2101 6.58234 10.9918C6.90183 10.7735 7.15113 10.4672 7.30001 10.11C7.45443 9.74673 7.49789 9.34588 7.42493 8.95795C7.35197 8.57002 7.16585 8.21235 6.89001 7.93C6.82435 7.86434 6.77226 7.78639 6.73673 7.7006C6.70119 7.61481 6.6829 7.52286 6.6829 7.43C6.6829 7.33714 6.70119 7.24519 6.73673 7.1594C6.77226 7.07361 6.82435 6.99566 6.89001 6.93C6.95567 6.86434 7.03362 6.81225 7.11941 6.77672C7.2052 6.74118 7.29715 6.72289 7.39001 6.72289C7.48287 6.72289 7.57482 6.74118 7.66061 6.77672C7.7464 6.81225 7.82435 6.86434 7.89001 6.93C8.17537 7.20753 8.53536 7.39598 8.92603 7.47233C9.3167 7.54869 9.72115 7.50966 10.09 7.36C10.4456 7.19605 10.7483 6.93593 10.9639 6.60903C11.1795 6.28212 11.2994 5.90145 11.31 5.51C11.3044 5.31603 11.3742 5.12744 11.5047 4.98385C11.6353 4.84026 11.8164 4.75286 12.01 4.74C12.2001 4.7478 12.3797 4.82951 12.5104 4.96773C12.6412 5.10595 12.7128 5.28976 12.71 5.48C12.7226 5.86351 12.8452 6.2353 13.0632 6.55105C13.2812 6.86679 13.5855 7.11314 13.9397 7.26072C14.2939 7.4083 14.6831 7.45088 15.0608 7.38337C15.4385 7.31587 15.7889 7.14113 16.07 6.88C16.1357 6.81434 16.2136 6.76225 16.2994 6.72672C16.3852 6.69118 16.4772 6.67289 16.57 6.67289C16.6629 6.67289 16.7548 6.69118 16.8406 6.72672C16.9264 6.76225 17.0043 6.81434 17.07 6.88C17.1357 6.94566 17.1878 7.02361 17.2233 7.1094C17.2588 7.19519 17.2771 7.28714 17.2771 7.38C17.2771 7.47286 17.2588 7.56481 17.2233 7.6506C17.1878 7.73639 17.1357 7.81434 17.07 7.88C16.7925 8.16536 16.604 8.52535 16.5277 8.91602C16.4513 9.30669 16.4903 9.71114 16.64 10.08C16.804 10.4356 17.0641 10.7383 17.391 10.9539C17.7179 11.1695 18.0986 11.2894 18.49 11.3C18.684 11.2944 18.8726 11.3642 19.0162 11.4947C19.1597 11.6253 19.2472 11.8064 19.26 12C19.2522 12.1901 19.1705 12.3696 19.0323 12.5004C18.8941 12.6311 18.7103 12.7028 18.52 12.7C18.1353 12.7008 17.759 12.8126 17.4362 13.0218C17.1133 13.2311 16.8577 13.5291 16.7 13.88C16.5469 14.2442 16.505 14.6456 16.5798 15.0336C16.6545 15.4216 16.8425 15.7788 17.12 16.06C17.2526 16.1926 17.3271 16.3725 17.3271 16.56C17.3271 16.7475 17.2526 16.9274 17.12 17.06C16.9874 17.1926 16.8075 17.2671 16.62 17.2671C16.4325 17.2671 16.2526 17.1926 16.12 17.06C15.8399 16.7808 15.4832 16.5909 15.0952 16.5144C14.7072 16.4379 14.3052 16.4781 13.94 16.63C13.589 16.7958 13.292 17.0575 13.0832 17.3848C12.8744 17.7121 12.7624 18.0918 12.76 18.48C12.7632 18.6733 12.6925 18.8605 12.5625 19.0036C12.4324 19.1466 12.2527 19.2348 12.06 19.25C11.8673 19.2422 11.6852 19.1594 11.5525 19.0193C11.4199 18.8792 11.3472 18.6929 11.35 18.5C11.3411 18.1131 11.2202 17.7372 11.0018 17.4177C10.7835 17.0982 10.4772 16.8489 10.12 16.7ZM10.3722 14.4362C10.8541 14.7582 11.4206 14.93 12.0001 14.93C12.7772 14.93 13.5224 14.6213 14.0719 14.0718C14.6214 13.5224 14.9301 12.7771 14.9301 12C14.9301 11.4205 14.7582 10.854 14.4363 10.3722C14.1143 9.89035 13.6567 9.51481 13.1213 9.29304C12.5859 9.07128 11.9968 9.01325 11.4285 9.12631C10.8601 9.23936 10.338 9.51842 9.92825 9.92819C9.51848 10.338 9.23942 10.86 9.12637 11.4284C9.01331 11.9968 9.07134 12.5859 9.2931 13.1213C9.51487 13.6567 9.89041 14.1143 10.3722 14.4362ZM11.2056 10.811C11.4408 10.6539 11.7172 10.57 12.0001 10.57C12.3793 10.57 12.7431 10.7207 13.0112 10.9888C13.2794 11.257 13.4301 11.6207 13.4301 12C13.4301 12.2828 13.3462 12.5593 13.1891 12.7945C13.0319 13.0296 12.8086 13.2129 12.5473 13.3212C12.286 13.4294 11.9985 13.4577 11.7211 13.4025C11.4437 13.3474 11.1889 13.2112 10.9889 13.0112C10.7889 12.8112 10.6527 12.5564 10.5975 12.279C10.5424 12.0016 10.5707 11.7141 10.6789 11.4528C10.7872 11.1915 10.9704 10.9681 11.2056 10.811Z%22 fill=%22currentColor%22 /></svg>")`;

const decline = () => `url("data:image/svg+xml,<svg width=%2224%22 height=%2224%22 viewBox=%220 0 24 24%22 fill=%22none%22 xmlns=%22http://www.w3.org/2000/svg%22><path d=%22M18.3708 3.25H6.80079C5.71079 3.25 4.78079 4.03 4.59079 5.11L3.28079 12.61C3.17079 13.27 3.35079 13.94 3.77079 14.45C4.20079 14.96 4.82079 15.25 5.49079 15.25H9.52079V18C9.52079 19.52 10.7508 20.75 12.3508 20.75C13.0508 20.75 13.6808 20.33 13.9608 19.68L16.5008 13.75H18.3808C19.6908 13.75 20.7508 12.69 20.7508 11.38V5.61C20.7508 4.31 19.6908 3.25 18.3808 3.25H18.3708ZM15.2508 12.85L12.5808 19.1C12.5408 19.19 12.4508 19.26 12.2608 19.26C11.5708 19.26 11.0208 18.7 11.0208 18.01V13.76H5.49079C5.26079 13.76 5.06079 13.67 4.92079 13.5C4.77079 13.33 4.72079 13.11 4.76079 12.88L6.07079 5.38C6.13079 5.02 6.44079 4.76 6.81079 4.76H15.2508V12.85ZM19.2408 11.38C19.2408 11.86 18.8508 12.25 18.3708 12.25H16.7608V4.75H18.3708C18.8508 4.75 19.2408 5.14 19.2408 5.61V11.38Z%22 fill=%22currentColor%22 /></svg>")`;

/** TrustArc "Powered by" logo. `major` / `minor` are hex values without the leading #. */
const taLogo = (major, minor) => `url("data:image/svg+xml,<svg width=%2261%22 height=%2213%22 viewBox=%220 0 61 13%22 fill=%22none%22 xmlns=%22http://www.w3.org/2000/svg%22><g clip-path=%22url(%23clip0_3001_38366)%22><path d=%22M60.0229 9.61513C60.0229 9.61513 58.9648 10.6928 57.5414 10.6928C55.9368 10.6928 54.9112 9.46602 54.9112 8.04133C54.9112 6.61664 55.9205 5.42239 57.4751 5.42239C58.7984 5.42239 59.6751 6.33468 59.6751 6.33468L60.602 4.89237C60.602 4.89237 59.5601 3.63306 57.3601 3.63306C54.5648 3.63306 52.7788 5.65555 52.7788 8.0576C52.7788 10.4596 54.5648 12.4821 57.3601 12.4821C59.6264 12.4821 60.8333 11.1062 60.8333 11.1062L60.0229 9.61513Z%22 fill=%22%23${minor}%22/><path d=%22M48.0257 11.8652L47.9188 12.2773C47.9188 12.2773 47.9188 12.2814 47.9175 12.2827H49.5208V8.93719C49.5208 8.65117 49.5397 8.37735 49.579 8.11572C49.1907 8.79215 48.8565 9.50246 48.5737 10.229C48.3626 10.7672 48.1786 11.3148 48.0257 11.8638%22 fill=%22%23${minor}%22/><path d=%22M49.4384 5.55933V5.77757C49.4384 5.66642 49.4384 5.48748 49.4384 5.29499V3.83777H47.4224V9.76427C47.4305 9.74936 47.4359 9.73445 47.444 9.71954C48.015 8.61611 48.6915 7.55878 49.5561 6.6492C49.9836 6.19373 50.468 5.783 51.0038 5.45224C51.4611 5.17028 51.9726 4.97102 52.4962 4.88562V3.75508C52.4962 3.75508 52.3149 3.72119 52.116 3.72119C50.8266 3.72119 49.8186 4.35017 49.4384 5.55933Z%22 fill=%22%23${major}%22/><path d=%22M0.166748 0.517822V2.35731H4.02015V12.2827H6.15386V2.35731H10.0086V0.517822H0.166748Z%22 fill=%22%23${major}%22/><path d=%22M20.7558 7.70917C20.7558 9.21655 19.9128 10.5599 18.3907 10.5599C17.3489 10.5599 17.0837 9.86451 17.0837 8.83699V3.83228H14.9824V9.26806C14.9824 11.5712 16.1068 12.4821 17.9104 12.4821C19.3486 12.4821 20.4243 11.8951 20.8383 11.0167V12.2842H22.8556V3.83228H20.7544V7.71053L20.7558 7.70917Z%22 fill=%22%23${major}%22/><path d=%22M26.0636 6.18544C26.0636 5.65541 26.5926 5.42361 27.1392 5.42361C28.4286 5.42361 29.2066 6.1529 29.2066 6.1529L29.9833 4.59537C29.9833 4.59537 29.0564 3.63428 27.1555 3.63428C25.2545 3.63428 23.9299 4.54657 23.9299 6.12037C23.9299 8.83826 28.0322 8.67289 28.0322 9.9322C28.0322 10.4297 27.5194 10.694 26.9241 10.694C25.5508 10.694 24.6253 9.76547 24.6253 9.76547L23.666 11.2403C23.666 11.2403 24.8404 12.4834 26.9403 12.4834C29.0402 12.4834 30.1659 11.3569 30.1659 9.94847C30.1659 7.23057 26.0636 7.37968 26.0636 6.18679%22 fill=%22%23${major}%22/><path d=%22M33.037 8.91955V5.6391H34.9556V3.96499H33.037V1.52905H30.9534V9.18524C30.9534 12.0184 33.2684 12.3667 34.4428 12.3667C34.8392 12.3667 35.0882 12.3166 35.0882 12.3166L35.7336 10.4771C35.7336 10.4771 34.9394 10.5096 34.708 10.5096C34.1289 10.5096 33.037 10.3104 33.037 8.9182%22 fill=%22%23${major}%22/><path d=%22M39.8237 7.52741L40.8655 4.37845C41.0969 3.71558 41.3621 2.55523 41.3621 2.55523H41.3946C41.3946 2.55523 41.6422 3.71558 41.8573 4.37845L42.8991 7.52741H39.8224H39.8237ZM42.4864 0.517822H40.254L36.1191 12.2827H38.3192L39.3123 9.26659H43.4309L44.424 12.2827H46.624L46.5157 11.975L42.4864 0.517822Z%22 fill=%22%23${major}%22/><path d=%22M11.1696 5.55933V5.78435C11.1696 5.67455 11.1696 5.49155 11.1696 5.29499V3.83777H9.15356V12.2842H11.2521V8.93873C11.2521 8.4426 11.3022 7.97764 11.4348 7.5642C11.8312 6.30488 12.8392 5.79248 13.7322 5.79248C14.0136 5.79248 14.2274 5.82502 14.2274 5.82502V3.75508C14.2274 3.75508 14.0461 3.72119 13.8472 3.72119C12.5578 3.72119 11.5498 4.35017 11.1696 5.55933Z%22 fill=%22%23${major}%22/></g><defs><clipPath id=%22clip0_3001_38366%22><rect width=%2260.6667%22 height=%2212%22 fill=%22white%22 transform=%22translate(0.166748 0.5)%22/></clipPath></defs></svg>")`;

const close = () => `url("data:image/svg+xml,%3Csvg width='28' height='28' viewBox='0 0 28 28' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M15.0119 14.0093L19.27 9.75116C19.341 9.68501 19.398 9.60524 19.4375 9.51661C19.4769 9.42798 19.4982 9.3323 19.4999 9.23529C19.5016 9.13827 19.4838 9.0419 19.4474 8.95194C19.4111 8.86197 19.357 8.78024 19.2884 8.71163C19.2198 8.64302 19.138 8.58893 19.0481 8.55259C18.9581 8.51625 18.8617 8.4984 18.7647 8.50011C18.6677 8.50182 18.572 8.52306 18.4834 8.56255C18.3948 8.60204 18.315 8.65898 18.2488 8.72997L13.9907 12.9881L9.7325 8.72997C9.59553 8.60234 9.41437 8.53286 9.22718 8.53616C9.03999 8.53946 8.8614 8.61529 8.72901 8.74767C8.59663 8.88006 8.5208 9.05865 8.5175 9.24584C8.5142 9.43303 8.58368 9.61419 8.71131 9.75116L12.9695 14.0093L8.71131 18.2675C8.576 18.403 8.5 18.5866 8.5 18.7781C8.5 18.9696 8.576 19.1532 8.71131 19.2887C8.84679 19.424 9.03043 19.5 9.2219 19.5C9.41338 19.5 9.59702 19.424 9.7325 19.2887L13.9907 15.0305L18.2488 19.2887C18.3843 19.424 18.568 19.5 18.7594 19.5C18.9509 19.5 19.1346 19.424 19.27 19.2887C19.4053 19.1532 19.4813 18.9696 19.4813 18.7781C19.4813 18.5866 19.4053 18.403 19.27 18.2675L15.0119 14.0093Z' fill=%22currentColor%22 /%3E%3C/svg%3E")`;
  return { warning, accept, moreInfo, decline, close, taLogo };
})();

/* ═══ Utils ═══ */
const HEX_COLOR = /^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6}|[A-Fa-f0-9]{8})$/;

const isHexColor = (value) => HEX_COLOR.test(value);

/**
 * Colours are embedded inside `url("data:image/svg+xml,...")`, where a raw "#"
 * would start a URL fragment. Hex values get "#" -> "%23"; named colours
 * (e.g. "white") pass through unchanged.
 */
const encodeHexColor = (value) =>
    isHexColor(value) ? value.replace('#', '%23') : value;

/** Escape a value for use inside a double-quoted HTML attribute. */
const escapeAttr = (value) =>
    String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/* ═══ Option defaults ═══ */
const DEFAULT_POLICY_URL = 'https://trustarc.com/privacy-policy/';

/** Fallbacks used when a text field is left empty. */
const DEFAULTS = {
    bgColor: '#FFFFFF',
    headerTextColor: '#000579',
    textColor: '#1E293B',
    buttonBg: '',                       // empty -> theme.js applies the default gradient
    buttonText: '#FFFFFF',
    moreInfoBd: '#000579',
    moreInfoBg: '#FFFFFF',
    moreInfoText: '#000579',
    closeBd: '#000579',
    closeBg: '#FFFFFF',
    closeText: '#000579',
    linkColor: '#1D4ED8',
    privacyPolicyLink: DEFAULT_POLICY_URL,
    // doNotSellLink: DEFAULT_POLICY_URL,
};

/* ═══ Theme ═══ */
const DEFAULT_BUTTON_GRADIENT = 'linear-gradient(360deg, #000579 -4.26%, #2025A7 97.87%)';
const DEFAULT_BUTTON_GRADIENT_HOVER = 'linear-gradient(360deg, #2025A7 -4.26%, #000579 97.87%)';

/** A white "More Information" button needs a visible border + a tinted hover/active state. */
const WHITE_VALUES = new Set(['#fff', '#ffffff', '#ffffffff', 'white']);
const WHITE_BUTTON_TINT = 'rgba(245, 249, 255, 1)';

/** Logo colours (hex without "#"). Any other value hides the "Powered by" block. */
const LOGO_THEMES = {
    'blue':      { major: '000579', minor: '3699F1' },
    'white':     { major: 'ffffff', minor: '3699F1' },
};

const POSITIONS = {
    top:    { track: 'top: 0;',    content: '' },
    bottom: { track: 'bottom: 0;', content: '' },
    center: { track: 'top: 50%;',  content: 'transform: translatey(-50%);' },
};

/**
 * Turns the raw form options into the concrete values the stylesheet needs.
 * All "if X then this CSS, otherwise that CSS" decisions live here so the
 * stylesheet itself stays a plain template.
 */
function buildTheme(o) {
    const moreInfoIsWhite = WHITE_VALUES.has(o.moreInfoBg.toLowerCase());
    const closeIsWhite = WHITE_VALUES.has(o.closeBg.toLowerCase());
    const position = POSITIONS[o.position] ?? POSITIONS.top;
    const logo = LOGO_THEMES[o.logo];

    return {
        // Pass-through colours
        bgColor: o.bgColor,
        headerTextColor: o.headerTextColor,
        textColor: o.textColor,
        linkColor: o.linkColor,
        buttonText: o.buttonText,
        moreInfoBd: o.moreInfoBd,
        moreInfoBg: o.moreInfoBg,
        moreInfoText: o.moreInfoText,
        closeBg: o.closeBg,
        closeText: o.closeText,

        // Accept / Decline buttons
        gradient: o.buttonBg || DEFAULT_BUTTON_GRADIENT,
        gradientHover: o.buttonBg || DEFAULT_BUTTON_GRADIENT_HOVER,

        // More Information button
        moreInfoBorder: o.moreInfoBd,
        moreInfoHover: moreInfoIsWhite ? WHITE_BUTTON_TINT : o.moreInfoBg,
        moreInfoActive: moreInfoIsWhite ? WHITE_BUTTON_TINT : o.moreInfoBg,

        // Close button
        closeBorder: o.closeBd,
        closeHover: closeIsWhite ? WHITE_BUTTON_TINT : o.closeBg,
        closeActive: closeIsWhite ? WHITE_BUTTON_TINT : o.closeBg,


        // Layout
        trackPosition: position.track,
        contentTransform: position.content,
        contentPadding: '21px',

        // Visibility toggles
        buttonIconDisplay: o.hideIcons ? 'display: none;' : 'display: inline-block;',
        overlayDisplay: o.overlay ? '' : 'display: none;',
        // closeDisplay: o.showClose ? 'display: block;' : 'display: none;',

        // TrustArc logo
        poweredByDisplay: logo ? 'flex' : 'none',
        logoMajor: (logo ?? LOGO_THEMES.blue).major,
        logoMinor: (logo ?? LOGO_THEMES.blue).minor,
    };
}

/* ═══ Styles ═══ */
/**
 * Builds the <style> block for the banner.
 * `t` is the derived theme from buildTheme() in theme.js.
 * Everything here is shared by the Default and State banners.
 */
function buildStyles(t) {
    return `<style>
@font-face {
    font-family: "Source Sans Pro";
    src: url(https://consent.trustarc.com/get?name=SourceSansPro-Regular.woff2) format("woff2");
}

:root {
    --tc-btn-shadow-color: #00000033;
    --tc-main-color: ${t.moreInfoText};
    --tc-bg-color: ${t.bgColor};
    --tc-gradient-color: ${t.gradient};
    --tc-gradient-hover-color: ${t.gradientHover};
    --tc-ad-button-text-color: ${t.buttonText};
    --tc-more-info-btn-bg-color: ${t.moreInfoBg};
    --tc-more-info-btn-bg-hover-color: ${t.moreInfoHover};
    --tc-more-info-btn-bg-active-color: ${t.moreInfoActive};
    --tc-more-info-btn-border-color: ${t.moreInfoBorder};
    --tc-close-btn-bg-color: ${t.closeBg};
    --tc-close-btn-bg-hover-color: ${t.closeHover};
    --tc-close-btn-bg-active-color: ${t.closeActive};
    --tc-close-btn-border-color: ${t.closeBorder};
    --tc-blue: #3699F1;
    --tc-blue-50: rgba(245, 249, 255, 1);
    --tc-blue-100: rgba(208, 225, 253, 1);
    --tc-surface-600: rgba(117, 117, 117, 1);
    --tc-text-color: ${t.textColor};
    --tc-link-color: ${t.linkColor};
    --tc-head-color: ${t.headerTextColor};
    --tc-repop-bg-color: #E9E9FF;
    --tc-repop-color: #763CAD;
    --tc-button-border-radius: 40px;
    --tc-font-family: "Source Sans Pro", sans-serif;
}


.tc-track {
    padding: 20px;
    position: fixed;
    ${t.trackPosition}
    left: 0;
    right: 0;
    z-index: 999999;
    max-height: 100dvh;
}

.tc-track>* {
    font-family: var(--tc-font-family);
    font-style: normal;
    font-weight: 600;
    font-size: 14px;
    line-height: 1.5;
    color: var(--tc-text-color);
}

.tc-content {
    display: flex;
    flex-wrap: wrap;
    position: relative;
    z-index: 9999999;
    background: var(--tc-bg-color);
    box-shadow: 0px 2px 12px 2px rgba(0, 0, 0, 0.25);
    border-radius: 32px;
    padding: ${t.contentPadding};
    ${t.contentTransform}
}

.tc-repop-msg {
    align-items: center;
    background: var(--tc-repop-bg-color);
    border-radius: 6px;
    color: var(--tc-repop-color);
    display: flex;
    flex-basis: 100%;
    gap: 14px;
    margin: 0 0 14px 0;
    padding: 10.5px;
}

.tc-repop-msg>p {
    margin: 0;
}

.tc-left-2 {
    flex: 1;
    min-width: 0;
    overflow-y: auto;
    mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 1) 90%, rgba(0, 0, 0, 0) 100%);
    -webkit-mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 1) 90%, rgba(0, 0, 0, 0) 100%);
    min-height: 102px;
    max-height: calc(100vh - 184px);
}

#tc-verbiage>p {
    margin: 0px;
}

#tc-verbiage h2 {
    color: var(--tc-head-color);
    font-size: 21px;
    line-height: 1.5;
    margin: 0 0 3.5px;
    font-weight: 600;
}

.tc-right {
    display: flex;
    flex-direction: column;
    width: 250px;
    margin-left: 28px;
    gap: 7px;
}

.tc-icon {
    width: 24px;
    height: 24px;
    display: inline-block;
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
}

button .tc-icon {
    ${t.buttonIconDisplay}
}

.tc-warning {
    width: 15px;
    height: 15px;
    display: inline-block;
    flex-shrink: 0;
    background-image: ${icons.warning};
}

.tc-icon-accept,
.tc-icon-decline,
.tc-icon-more-info,
.tc-icon-close {
    background-color: currentColor;
    -webkit-mask-size: contain;
    mask-size: contain;
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
    -webkit-mask-position: center;
    mask-position: center;
}

.tc-icon-accept {
    -webkit-mask-image: ${icons.accept()};
    mask-image: ${icons.accept()};
}

.tc-icon-more-info {
    -webkit-mask-image: ${icons.moreInfo()};
    mask-image: ${icons.moreInfo()};
}

.tc-icon-decline {
    -webkit-mask-image: ${icons.decline()};
    mask-image: ${icons.decline()};
}

.tc-icon-close { 
    -webkit-mask-image: ${icons.close()};
    mask-image: ${icons.close()};
}

.tc-ta-icon {
    min-width: 61px;
    min-height: 13px;
    background-image: ${icons.taLogo(t.logoMajor, t.logoMinor)};
}

.tc-content a[href] {
    font-size: 14px;
    line-height: 1.5;
    cursor: pointer;
    color: var(--tc-link-color);
}

.tc-content a[href]:hover {
    text-decoration: none;
}

.tc-content a[href]:focus-visible {
    outline: none;
    border: 1px solid #fff;
    border-radius: 4px;
    box-shadow: 0px 0px 0px 1px rgba(255, 255, 255, 1),
        0px 0px 0px 4px var(--tc-blue);
}


.tc-btn-icon {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    gap: 7px;
}

.tc-btn-primary {
    outline: none;
    border: none;
    padding: 3.5px;
    font-size: 14px;
    background: var(--tc-gradient-color);
    color: var(--tc-ad-button-text-color);
    font-family: var(--tc-font-family);
    font-weight: 600;
    box-shadow: 0px 2px 3px -2px var(--tc-btn-shadow-color);
    border-radius: var(--tc-button-border-radius);
    cursor: pointer;
}

.tc-btn-primary:hover {
    background: var(--tc-gradient-hover-color);
}

.tc-btn-primary:active {
    background: var(--tc-gradient-hover-color);
}

.tc-btn-primary:disabled {
    background: var(--tc-surface-600);
    box-shadow: none;
    cursor: not-allowed;
}

.tc-btn-primary.loading {
    box-shadow: 0px 2px 3px 0px rgba(0, 0, 0, 0.2);
    background: var(--tc-surface-600);
    cursor: wait;
}

.tc-btn-secondary {
    outline: none;
    border: 1px solid var(--tc-more-info-btn-border-color);
    padding: 3.5px;
    background: var(--tc-more-info-btn-bg-color);
    font-size: 14px;
    color: var(--tc-main-color);
    font-family: var(--tc-font-family);
    font-weight: 600;
    box-shadow: 0px 2px 3px 0px rgba(0, 0, 0, 0.2);
    border-radius: var(--tc-button-border-radius);
    cursor: pointer;
}

.tc-btn-secondary:hover {
    background-color: var(--tc-more-info-btn-bg-hover-color);
}

.tc-btn-secondary:active {
    background: var(--tc-more-info-btn-bg-active-color);
}

.tc-btn-secondary:disabled {
    background-color: #fff;
    color: var(--tc-surface-600);
    border-color: var(--tc-surface-600);
    box-shadow: none;
    cursor: not-allowed;
}

.tc-btn-secondary.loading {
    box-shadow: 0px 2px 3px 0px rgba(0, 0, 0, 0.2);
    background-color: #fff;
    color: var(--tc-surface-600);
    border-color: var(--tc-surface-600);
    cursor: wait;
}

#truste-consent-close {
    border: 1px solid var(--tc-close-btn-border-color);
    background: var(--tc-close-btn-bg-color);
    color: ${t.closeText};
}

#truste-consent-close:hover {
    background: var(--tc-close-btn-bg-hover-color);
}

#truste-consent-close:active {
    background: var(--tc-close-btn-bg-active-color);
}

.tc-btn-primary:focus,
.tc-btn-primary:focus-visible,
.tc-btn-secondary:focus,
.tc-btn-secondary:focus-visible {
    box-shadow: 0px 0px 0px 1px rgba(255, 255, 255, 1),
        0px 0px 0px 4px var(--tc-blue);
}

.tc-btn-primary.loading:focus,
.tc-btn-primary.loading:focus-visible,
.tc-btn-secondary.loading:focus-visible,
.tc-btn-secondary.loading:focus {
    box-shadow: 0px 2px 3px 0px rgba(0, 0, 0, 0.2);
}

.tc-powered-by {
    display: ${t.poweredByDisplay};
    flex-direction: row;
    align-items: center;
    gap: 3.5px;
    font-weight: 600;
    align-self: center;
}

div.tc-hide {
    display: none;
}

.tc-show-flex {
    display: flex;
}

.tc-overlay {
    ${t.overlayDisplay}
    background-color: rgb(0, 0, 0);
    height: 100%;
    left: 0px;
    opacity: 0.3;
    overflow: hidden;
    position: fixed;
    top: 0px;
    width: 100%;
    z-index: 1000000;
}

/* GPC */
.truste-gpc-signal { 
    position: relative;
    display: flex;
    align-items: center;
    justify-content: left;
    width: auto;
    margin-top: 16px;
    margin-bottom: 16px;
}

.truste-gpc-signal:before {
    content: "";
    height: 12px;
    width: 12px;
    background-color: red;
    display: inline-block; 
    border-radius: 50%; 
    margin-right: 5px;
}

.truste-gpc-signal.truste-active-red:before {
    background-color: red;
}

.truste-gpc-signal.truste-active-green:before {
    background-color: green;
}
/* End GPC */

@media (max-width: 768px) {
    .tc-content {
        flex-direction: column;
    }

    .tc-right {
        width: 100%;
        margin-left: 0px;
        margin-top: 28px;
    }

    .tc-left-2 {
        min-height: 24px;
        max-height: calc(100vh - 250px);
    }
}

</style>`;
}

/* ═══ Banner (verbiage + markup) ═══ */
/**
 * The only things that differ between the two banners:
 *  - the verbiage paragraph
 *  - which link option it uses
 *  - the label on the "More Information" button
 *
 * Add a new banner type by adding an entry here (and a view in main.js).
 */
const VARIANTS = {
    default: {
        linkOption: 'privacyPolicyLink',
        acceptLabel: 'Accept All',
        declineLabel: 'Reject Optional',
        moreInfoLabel: 'Manage Settings',
        verbiage: (href) =>
            `<p>{{[We use cookies and other tracking technologies for site functionality, analytics, and advertising purposes, as detailed in our&nbsp;]}}<a href="{{[${href}]}}" target="_blank" id="truste-privacy-button">{{[Privacy Notice]}}</a>{{[. Click &quot;Reject Optional&quot; to opt-out of the use of non-essential cookies and other tracking technologies, including those for analytics and advertising. We will continue to use necessary cookies and tracking technologies for website operation. Click &quot;Manage Settings&quot; to customize your preferences.]}}</p>`,
    },
    state: {
        // linkOption: 'doNotSellLink',
        acceptLabel: 'Accept',
        declineLabel: 'Opt-out',
        moreInfoLabel: 'Manage Choices',
        verbiage: (href) =>
            `<p>{{[Some U.S. state privacy laws offer their residents specific consumer privacy rights, which we respect as described in our Privacy Policy. To opt-out of our making available to third parties information relating to cookies and similar technologies for advertising purposes, select &quot;Opt-Out&quot;.]}}</p><span id="truste-gpc-signal" class="">{{[]}}</span>`,
    },
};

function buildMarkup({ verbiage, acceptLabel, declineLabel, moreInfoLabel }) {
    return `<div id="truste-consent-track" class="tc-track tc-hide" role="banner">
    <div id="trustarc-banner-overlay" class="tc-overlay"></div>
    <div id="truste-consent-content" class="tc-content">
        <div id="truste-consent-text" class="tc-left-2">
            <div class="tc-repop-msg tc-hide">
                <i class="tc-warning"></i>
                <p id="truste-repop-msg"></p>
            </div>
            <div id="tc-verbiage">
                <h2 role="heading" aria-level="2">{{[WE VALUE YOUR PRIVACY]}}</h2>
                ${verbiage}
            </div>
        </div>
        <div id="truste-consent-buttons" class="tc-right">
            <button id="truste-consent-button" class="tc-btn-primary tc-btn-icon" type="button">
                <i class="tc-icon tc-icon-accept"></i>
                <span>{{[${acceptLabel}]}}</span>
            </button>
            <button id="truste-consent-required" class="tc-btn-primary tc-btn-icon" type="button">
                <i class="tc-icon tc-icon-decline"></i>
                <span>{{[${declineLabel}]}}</span>
            </button>
            <button id="truste-show-consent" class="tc-btn-secondary tc-btn-icon"
                aria-haspopup="true" type="button">
                <i class="tc-icon tc-icon-more-info"></i>
                <span>{{[${moreInfoLabel}]}}</span>
            </button>
            <button id="truste-consent-close" class="tc-btn-secondary tc-btn-icon" type="button">
                <i class="tc-icon tc-icon-close"></i>
                <span>{{[Close]}}</span>
            </button>
            <div id="truste-powered-by" class="tc-powered-by">
                <span>{{[Powered by]}}</span>
                <i class="tc-icon tc-ta-icon" role="img" aria-label="TrustArc"></i>
            </div>
        </div>
    </div>
</div>`;
}

/** Returns the full <style> + markup string for one banner variant. */
function buildBanner(options, variant) {
    const theme = buildTheme(options);
    const href = variant.linkOption ? escapeAttr(options[variant.linkOption]) : '';

    return `${buildStyles(theme)}\n${buildMarkup({
        verbiage: variant.verbiage(href),
        acceptLabel: variant.acceptLabel,
        declineLabel: variant.declineLabel,
        moreInfoLabel: variant.moreInfoLabel,
    })}`;
}

/* ═══ GPC script ═══ */
/** Static GPC script copied by the "GPC Code" button (copied verbatim). */
const GPC_CODE = String.raw`/* GPC Notification */
(function () {
    try {
        function checkElement() {
            try {
                var elem = document.getElementById("truste-gpc-signal");

                if (!elem || !window.truste || !truste.eu) {
                    return false;
                }

                var gpcValue = navigator.globalPrivacyControl === true;
                var dntValue = navigator.doNotTrack === "1";
                var hasSignal = gpcValue || dntValue;

                if (hasSignal) {
                    elem.textContent = "GPC opt-out preference honored.";
                    elem.classList.add("truste-active-green");
                } else {
                    elem.textContent = "GPC signal not detected.";
                    elem.classList.add("truste-active-red");
                }

                elem.classList.add("truste-gpc-signal");

                return true;
            } catch (error) {
                console.error("GPC signal check error:", error);
                return false;
            }
        }

        function initialize() {
            try {
                var _i_ = setInterval(function () {
                    try {
                        // Clear ONLY after successful render.
                        if (checkElement()) {
                            clearInterval(_i_);
                        }
                    } catch (error) {
                        console.error("GPC initialization error:", error);
                        clearInterval(_i_);
                    }
                }, 300);
            } catch (error) {
                console.error("Interval initialization error:", error);
            }
        }

        // If document.body is already available, initialize immediately.
        if (document.body) {
            initialize();
        } else {
            // Wait for document.body to become available.
            var bodyObserver = new MutationObserver(function () {
                try {
                    if (document.body) {
                        bodyObserver.disconnect();
                        initialize();
                    }
                } catch (error) {
                    console.error("Body observer error:", error);
                    bodyObserver.disconnect();
                }
            });

            bodyObserver.observe(document.documentElement, {
                childList: true,
                subtree: true
            });
        }
    } catch (error) {
        console.error("GPC script error:", error);
    }
})();




// Support GPC Recognition Notice for Cookie Preferences link
(function () {
  "use strict";

  let iconRef = {};

  Object.defineProperty(truste.eu, "icon", {
    configurable: false,
    enumerable: true,

    get() {
      return iconRef;
    },

    set(newIcon) {
      if (typeof newIcon === "object" && newIcon !== null) {
        iconRef = newIcon;

        // Re-inject and lock gpcMessage
        Object.defineProperty(iconRef, "gpcMessage", {
          value: function () {
            let b = truste.eu.bindMap;
      let caIcon = truste.eu.caIcon;
      if (caIcon && b.feat.gpc) {
          var existingGpcIcon = self.document.getElementById('truste-gpc-icon');
          if (truste.util.isGPCHonored()) { 
              // Check if GPC icon already exists to prevent duplicates
              if (!existingGpcIcon) {
                  var gpcIcon = self.document.createElement('img');
                  gpcIcon.id = 'truste-gpc-icon';
                  gpcIcon.src = (b.assetServerUrl ?? 'https://consent.trustarc.com/asset/') + 'gpc-check.svg';
                  gpcIcon.alt = 'Global Privacy Control opt-out preference honored.';
                  gpcIcon.title = 'Global Privacy Control opt-out preference honored.';
                  gpcIcon.style.cursor = 'pointer';
                  gpcIcon.style.marginLeft = '5px';
                  gpcIcon.style.height = '12px';
                  gpcIcon.style.width = '12px';
                  caIcon.appendChild(gpcIcon);
              }
          } else {
              if (existingGpcIcon) {
                  existingGpcIcon.remove();
              }
          }
      }
          },
          writable: false,
          configurable: false
        });
      }
    }
  });

  // Initialize once
  truste.eu.icon = {};
})();`;


/* ═══ Globals for the hub ═══ */
window.defaultBannerCon = (options) => buildBanner(options, VARIANTS.default);
window.stateBannerCon   = (options) => buildBanner(options, VARIANTS.state);
window.WCAG_DEFAULTS = DEFAULTS;
window.WCAG_DEFAULT_GRADIENT = DEFAULT_BUTTON_GRADIENT;
window.WCAG_GPC_CODE = GPC_CODE;

})();
