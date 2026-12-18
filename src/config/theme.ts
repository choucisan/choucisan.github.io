/**
 * Seasonal & Special-Day Theme Configuration for OneThree.
 *
 * How to switch themes:
 *   Change `ACTIVE_THEME` below to any registered theme ID (e.g. 'default', 'winter',
 *   'spring-festival', 'spring', etc.) and rebuild.
 *
 * How to add a new theme (e.g. Spring Festival / Spring):
 *   1. Add its artwork under `public/assets/themes/<theme-id>/`.
 *   2. Register a new entry in `SITE_THEMES` with its `assets` overrides and `effect`.
 *   3. (Optional) Add CSS variable overrides under `html[data-theme="<theme-id>"]` in `src/styles/global.css`.
 */

export type SiteThemeId = 'default' | 'winter';
export type SeasonalEffectKind = 'none' | 'snow' | 'petals' | 'sparkles';

export interface SiteThemeAssets {
  heroCloud: string;
  archiveCloud: string;
  transitionCloud: string;
  collectionCloud: string;
  branchLeft: string;
  branchRight: string;
  footerIllustration: string;
  gooseLeft: string;
  gooseMain: string;
  gooseRight: string;
  gooseSmall: string;
  doveLarge: string;
  doveSmall: string;
}

export interface SiteThemeConfig {
  id: SiteThemeId;
  name: string;
  themeColor: string;
  effect: SeasonalEffectKind;
  assets: SiteThemeAssets;
}

const DEFAULT_ASSETS: SiteThemeAssets = {
  heroCloud: '/assets/hero/cloud-large.png',
  archiveCloud: '/assets/hero/cloud-large.png',
  transitionCloud: '/assets/scene/pink-cloud.png',
  collectionCloud: '/assets/hero/cloud-large.png',
  branchLeft: '/assets/scene/branch-left.png',
  branchRight: '/assets/scene/branch-right.png',
  footerIllustration: '/assets/footer/footer.png',
  gooseLeft: '/assets/hero/goose-left.png',
  gooseMain: '/assets/hero/goose-main.png',
  gooseRight: '/assets/hero/goose-right.png',
  gooseSmall: '/assets/hero/goose-small.png',
  doveLarge: '/assets/scene/dove-large.png',
  doveSmall: '/assets/scene/dove-small.png'
};

export const SITE_THEMES: Record<SiteThemeId, SiteThemeConfig> = {
  default: {
    id: 'default',
    name: 'Classic',
    themeColor: '#315f56',
    effect: 'none',
    assets: DEFAULT_ASSETS
  },
  winter: {
    id: 'winter',
    name: 'Winter Snow',
    themeColor: '#3b6ea5',
    effect: 'snow',
    assets: {
      ...DEFAULT_ASSETS,
      archiveCloud: '/assets/themes/winter/frost-cloud.png',
      transitionCloud: '/assets/themes/winter/frost-cloud.png',
      branchLeft: '/assets/themes/winter/branch-left.png',
      branchRight: '/assets/themes/winter/branch-right.png',
      footerIllustration: '/assets/themes/winter/footer.png'
    }
  }
};

/** Switch the active site-wide seasonal theme here. */
export const ACTIVE_THEME: SiteThemeId = 'winter';

export const getActiveTheme = (): SiteThemeConfig =>
  SITE_THEMES[ACTIVE_THEME] ?? SITE_THEMES.default;
