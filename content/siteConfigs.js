// Seletores comuns ocultados em todos os sites suportados
var COMMON_SELECTORS_TO_HIDE = [
  "header",
  "aside",
  "footer",
  ".sidebar",
  "[class*=\"newsletter\" i]"
];

// Configuração por site
var FOCUS_SITE_CONFIGS = {
  "g1.globo.com": {
    displayName: "G1",
    selectorsToHide: [
      "header", "footer", "section.mini-home", ".skeleton", ".push-web-container", ".row.glb-mc-banner-top.glb-mc-banner-top--is-sticky",
      ".publicidade-banner_materia_topo", ".newsletter-g1__container", ".mc-column.comments",
      ".mc-column.has-next-article-sticky", ".shadow-video-flow", ".mc-column.mc-column-mais-lidas",
      ".mc-bottom", ".row.shopping", ".glb-share-bar.content__share-bar", ".mc-summary.mc-column",
      "ul.content-unordered-list", ".player-container",
      ".block-podcast", ".mc-column.entities",
      ".content-ads.content-ads--reveal", ".mc-side-item.mc-side-item--right.content-ads.content-ads--side-ad",
      ".preferred-source", ".preferred-source--card", ".cxm-block-video",
      ".fc-dialog-overlay", ".fc-ab-dialog"
    ],
    customCSS: `
      a { color: black !important; }
      .highlight { background-image: linear-gradient(90deg, rgba(255, 255, 255, 0) 50%, #c3ff04 0) !important;  }
      p.content-text__container a { color: black !important; }
      .glb-theme-elem-content-blockquote--box .content-blockquote:before { border: 0px; }
    `
  },
  "noticias.uol.com.br": {
    displayName: "UOL",
    selectorsToHide: [
      "header", "aside", "footer", "header.site-header",
      ".solar-badge.sign-it.bold-subtext.solar-badge-subscribed.solar-badge-subscribed-medium.solar-badge--container",
      ".headline-social-share.mt-100-xs", "aside.col-custom.col-lg-3.row-lg-2",
      ".solar-embed-video.mb-100-xs.mb-150-lg.embed-wrapper.featured-embed", "aside.campaign-container",
      "aside.uolpd-video-inarticle.my-150", ".solar-box-message.mb-200-lg.mt-200-lg.mb-100-xs.mt-100-xs",
      "section.solar-comment", ".article-footer-action.my-300-lg.mt-150-xs.mb-200-xs",
      ".mt-50-lg.mb-250-lg.mb-50-xs.jupiter-ads", "section.solar-ads.main.has-bg.py-150",
      "div#banner-anchor-area", ".mt-50-lg.mb-250-lg.mb-50-xs.jupiter-ads",
      ".jupiter-ads", ".header-top-wrapper", ".solar-header-columnist",
      ".footer", ".header", ".footer-mobile", ".header-top-wrapper",
      ".jupiter-notification.body-container.grid.mt-100-lg", ".newsletter-signup", ".sidebar",
      ".mt-200-lg.mt-100-xs.mb-50-lg.mb-50-xs.sidebar", ".article-footer-action.mb-200-lg.mt-150-xs",
      ".up-floating", ".up-floating", ".footer-mobile", ".header-top-wrapper", ".solar-kicker.is-default.web.regular-text-2"
    ],
    customCSS: `
      .topicText::before { background: black !important; }
      .grid { display: block !important; }
      .mt-100 { display: block !important; }
      .up-floating { width: 0px !important; }
      .tp-modal,
      .header-top-wrapper,
      .solar-header-columnist
      .footer, .header, .footer-mobile,
      .vl-wrapper .header-top-wrapper { display: none !important; }
      .tp-backdrop.tp-active { display: none !important; }
      main { margin-bottom: 200px; }
      .central-column { max-width: 640px; margin: auto; }
    `
  },
  "www.uol.com.br": {
    displayName: "UOL",
    selectorsToHide: [
      "header", "aside", "footer", ".mt-50-lg.mb-250-lg.mb-50-xs.jupiter-ads",
      ".article-footer-action.my-300-lg.mt-150-xs.mb-200-xs",
      ".header-top-wrapper", "player-controls", ".headline-social-share.mt-100-xs",
      "aside.uolpd-video-inarticle.my-150", "section.solar-comment", ".mt-200-lg.mt-100-xs.mb-50-lg.mb-50-xs.sidebar",
      ".jupiter-related"
    ],
    customCSS: `
      main { padding-top: 20px; }
      p iframe { display: none; }
      .solar-embed-video { display: none; }
      .container.grid { display: table; max-width: 640px; }
      html.focus-mode-dark.focus-mode-active { margin: -25px; }
    `
  },
  "www.terra.com.br": {
    displayName: "Terra",
    selectorsToHide: [
      "div#zaz-app-t360-navbar", "ul.breadcrumb", ".app-t360-table__header-exclusive",
      ".article__header", ".article__header__author-wrapper", ".t360-sharebar__wrapper",
      ".article__header__info__comments", "audima-div.audima-wrap", "audima-div.audima-player",
      ".related-news", ".article__video-embed", ".table-news__header", "div#related-videos",
      "div#sva-table-container", "div#app-t360-footer", ".ad-varejo-container.premium-hide-ad",
      "div#table-1649793", "div#social-comments", ".t360-related-content.table-range-flex",
      ".article__header__content__background", "div#column-right-ads", ".t360-google-login__ranges",
      "div#header-full-ad-container", "div#ad-container-s1", "div#ad-container-s2",
      "div#ad-container-s3", "div#ad-container-s4", "div#ad-container-s5",
      "div#ad-container-s7", "div#ad-container-s8", "div#ad-container-s9",
      "navbar__content", "header", "article__content--left",
      ".article-header__wrapper.bg-color-diversao", "div#header-full-ad-container",
      ".article-header.article-header__no-menu", ".article__header__content--audima",
      ".article-header__wrapper.bg-color-noticias",
      ".article__content--credit.article__content--internal", ".t360-tags",
      "div#article-sign-notifications-container", "div#comentarios", "blockquote",
      ".t360-shorts.table-range-flex.table-base__video-table", ".player-module", ".article-header__wrapper"
    ],
    customCSS: `
      article { max-width: 100% !important; }
      .t360-google-login { background: white !important; }
      .article__content { display: flex; justify-content: center !important; }
      .bottom-ad-container { display: none !important; }
      header { display: none !important; }
      footer { display: none !important; }
      .article__content { width: 100%; }
    `
  },
  "www1.folha.uol.com.br": {
    displayName: "Folha de S.Paulo",
    selectorsToHide: [
      "footer", ".banner", ".paywall", "aside", ".l-header__wrapper", ".c-ad", "div#barrauol", ".js-uol-theme",
      ".c-tools-share.c-tools-share--margin-bottom.c-tools-share--bordered-md.toolbar.rs_skip",
      ".c-tools-share.c-tools-share--bordered-md.toolbar.rs_skip", ".c-tools-share", ".js-c-elastic-header",
      ".article-tools", ".c-more-options", ".block.block--pub-super", ".c-topics", ".rs_skip", "ul.c-button-list",
      "section#comentarios", ".block.t-soft.u-no-print", ".block.u-no-print", ".u-only-print", "div#top-signup-close",
      ".c-advertising", ".c-advertising--video-content", ".c-advertising", ".block.block--pub-top", ".js-folha-theme",
      "header.l-header.u-no-print.c-elastic-header"
    ],
    customCSS: `
    article { max-width: 100% !important; }
    main#conteudo { margin-top: -30px; }
    `
  },
  "metropoles.com": {
    displayName: "Metrópoles (NEXT)",
    selectorsToHide: [
      "aside", ".sidebar", "footer", ".share-btns", ".social-media-bar", ".fixed-social-list", ".sticky-social",
      "div#audiomeouca", "div#audiome-player", "div.ad-banner-sticky", "div#m-newsletter", ".m-news-list-content.m-related-news",
      ".m-social-coluna", "div#listComments", "nav"
    ],
    customCSS: `
    article { max-width: 100% !important; }
    `
  },
  "revistaoeste.com": {
    displayName: "Revista Oeste",
    selectorsToHide: [
      "nav.menu-desktop", "aside", ".sidebar", "footer", "header.flex", ".social-share", ".block-buttons",
      "ro-economy-bar.economy-bar", ".ad-loader", "oeste-channel.oeste-channel", "oeste-channel",
      "breadcrumb", ".breadcrumbs span", "div#autozep-anchor",
      "section.alert-blocks", ".ad-wrapper", ".ad-header", "form.content-aside__search-form", ".content-aside__search",
      "columnist-archive.columnist-archive", "newsletter-form.newsletter-side.content-auto", ".comments", "section.see-too",
      "section.cta.container.cta--double.group.block", ".cta.container.cta--double", ".cta", "newsletter-form",
      ".nld-shown-slide.nld-avatar", ".nld-chatbot .nld-shown-middle", ".nld-chatbot", ".nld-chatbot::after",
      ".autozep-ov", "iframe", "div.autozep-outer", "div.autozep-chatbot", ".ad-sidebar.widget-sidebar",
      "nav.share.share--icons-brand", "related-posts"
    ],
    customCSS: `
    .membrana_reward_blur { dysplay: none; }
    .content-aside { display: flex; max-width: 800px; }
    .az-img-overlay { display: none !important; }
    `
  },
  "correiobraziliense.com.br": {
    displayName: "Metrópoles",
    selectorsToHide: [
      "header", "aside", ".sidebar", "footer"
    ],
    customCSS: `
    article { max-width: 100% !important; }
    `
  },
  "cartacapital.com.br": {
    displayName: "Metrópoles",
    selectorsToHide: [
      "header", "aside", ".sidebar", "footer"
    ],
    customCSS: `
    article { max-width: 100% !important; }
    `
  },
  "globo.com": {
    displayName: "Metrópoles",
    selectorsToHide: [
      "header", "nav", "aside", ".sidebar", "footer", "div#barra-globocom",
      "div#ad-container-top-placeholder", "div#ad-container-top-placeholder",
      ".content__share-bar-container", ".content-ads", ".content-ads.content-ads--reveal",
      "section.resumo-irineu", "div#pub-in-text-wrapper", "div#li-recommendation-unit",
      ".mc-column.entities", ".mc-column.comments", ".mc-bottom",
      ".mobiliarioFooter", ".mobiliarioAdblock", ".mobiliarioNaoBarreira", ".mobiliarioSlideBanner",
      ".mobiliarioModalInformativo", ".naoBarreiraOnboarding", "iframe", ".barreiraJornada"
    ],
    customCSS: `
    article { max-width: 100% !important; }
    `
  },
  "valorinveste.globo.com": {
    displayName: "Metrópoles",
    selectorsToHide: [
      "header", "aside", ".sidebar", "footer"
    ],
    customCSS: `
    article { max-width: 100% !important; }
    `
  },
  "bbc.com": {
    displayName: "Metrópoles",
    selectorsToHide: [
      "header", "aside", ".sidebar", "footer"
    ],
    customCSS: `
    article { max-width: 100% !important; }
    `
  },
  "noticias.r7.com": {
    displayName: "Metrópoles",
    selectorsToHide: [
      "header", "aside", ".sidebar", "footer"
    ],
    customCSS: `
    article { max-width: 100% !important; }
    `
  },
  "infomoney.com.br": {
    displayName: "Metrópoles",
    selectorsToHide: [
      "header", "aside", ".sidebar", "footer"
    ],
    customCSS: `
    article { max-width: 100% !important; }
    `
  },
  "poder360.com.br": {
    displayName: "Metrópole",
    selectorsToHide: [
      "header", "aside", ".sidebar", "footer"
    ],
    customCSS: `
    article { max-width: 100% !important; }
    `
  },
  "cnnbrasil.com.br": {
    displayName: "CNN",
    selectorsToHide: [
      "header", "aside", ".sidebar", "footer"
    ],
    customCSS: `
    article { max-width: 100% !important; }
    `
  }
};

function getConfigForHost(host) {
  let config = FOCUS_SITE_CONFIGS[host] || null;

  if (!config) {
    const parts = host.split('.');
    while (parts.length > 2) {
      parts.shift();
      const candidate = parts.join('.');
      if (FOCUS_SITE_CONFIGS[candidate]) {
        config = FOCUS_SITE_CONFIGS[candidate];
        break;
      }
    }
  }

  if (!config) return null;

  return {
    ...config,
    selectorsToHide: Array.from(
      new Set([...COMMON_SELECTORS_TO_HIDE, ...(config.selectorsToHide || [])])
    )
  };
}
