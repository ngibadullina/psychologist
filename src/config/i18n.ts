/**
 * Языки сайта и подписи интерфейса.
 *
 * Сайт украинский. На английском есть только блог: /en/blog/ и статьи в нём.
 * Компоненты, которые выводятся на страницах обоих языков (шапка, подвал,
 * карточка статьи и т. п.), берут подписи отсюда, а не пишут их в разметке.
 */
import { NAV_LINKS, NAV_LINKS_EN, SITE, SITE_EN } from './site';

export type Lang = 'uk' | 'en';

/** Ссылка на ту же страницу на другом языке: переключатель и hreflang */
export interface Alternate {
  lang: Lang;
  /** Уже с учётом base — через withBase() */
  href: string;
}

const UI = {
  uk: {
    site: SITE,
    nav: NAV_LINKS,
    /** Куда ведёт логотип в шапке */
    homeHref: '/',
    blogHref: '/blog/',
    blogLabel: 'Блог',
    blogLead: 'Статті про емоції, стосунки та турботу про себе.',
    blogEmpty: 'Перші статті з’являться найближчим часом.',
    rssHref: '/rss.xml',
    privacyHref: '/privacy/',
    privacyLabel: 'Конфіденційність',
    dateLocale: 'uk-UA',
    skipLink: 'Перейти до основного вмісту',
    menu: 'Меню',
    mainNav: 'Основна навігація',
    mobileNav: 'Мобільна навігація',
    footerNav: 'Навігація в підвалі',
    breadcrumbs: 'Навігаційний ланцюжок',
    contactHeading: 'Зв’язатися',
    disclaimer:
      'Матеріали сайту мають інформаційний характер і не замінюють очну консультацію спеціаліста.',
    draft: 'Чернетка',
    draftNote: 'Чернетка — у production-збірку не потрапить.',
    updated: 'оновлено',
    tags: 'Теги',
    allArticles: 'Усі статті',
    /** Короткая подпись ссылки на эту версию в переключателе языка */
    langShort: 'UA',
    langName: 'Українською',
    advertisement: 'Реклама',
  },
  en: {
    site: SITE_EN,
    nav: NAV_LINKS_EN,
    homeHref: '/en/blog/',
    blogHref: '/en/blog/',
    blogLabel: 'Blog',
    blogLead: 'Articles on emotions, inner patterns and getting to know yourself.',
    blogEmpty: 'The first articles are coming soon.',
    rssHref: '/en/rss.xml',
    privacyHref: '/en/privacy/',
    privacyLabel: 'Privacy',
    dateLocale: 'en-GB',
    skipLink: 'Skip to main content',
    menu: 'Menu',
    mainNav: 'Main navigation',
    mobileNav: 'Mobile navigation',
    footerNav: 'Footer navigation',
    breadcrumbs: 'Breadcrumbs',
    contactHeading: 'Contact',
    disclaimer:
      'The materials on this site are for information only and do not replace a consultation with a specialist.',
    draft: 'Draft',
    draftNote: 'Draft — will not be included in the production build.',
    updated: 'updated',
    tags: 'Tags',
    allArticles: 'All articles',
    langShort: 'EN',
    langName: 'In English',
    advertisement: 'Advertisement',
  },
} as const;

export type Ui = (typeof UI)[Lang];

export function ui(lang: Lang): Ui {
  return UI[lang];
}
