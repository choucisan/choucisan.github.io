import { getCollection, type CollectionEntry, type CollectionKey } from 'astro:content';
import { DEFAULT_LOCALE, NON_DEFAULT_LOCALES, type Locale } from './config';
import { getUiCopy } from './ui';

export type LocalizedEntry<K extends CollectionKey> = {
  slug: string;
  entry: CollectionEntry<K>;
  data: CollectionEntry<K>['data'];
  isTranslated: boolean;
};

const LOCALE_PREFIX_RE = new RegExp(`^(${NON_DEFAULT_LOCALES.join('|')})/(.+)$`);

export const parseContentId = (id: string): { locale: Locale; slug: string } => {
  const match = id.match(LOCALE_PREFIX_RE);
  if (match) {
    return { locale: match[1] as Locale, slug: match[2] };
  }
  return { locale: DEFAULT_LOCALE, slug: id };
};

export async function getLocalizedCollection<K extends CollectionKey>(
  collectionName: K,
  locale: Locale
): Promise<LocalizedEntry<K>[]> {
  const all = await getCollection(collectionName);
  const bySlugAndLocale = new Map<string, Map<Locale, CollectionEntry<K>>>();

  for (const item of all) {
    const { locale: itemLocale, slug } = parseContentId(item.id);
    if (!bySlugAndLocale.has(slug)) {
      bySlugAndLocale.set(slug, new Map());
    }
    bySlugAndLocale.get(slug)!.set(itemLocale, item);
  }

  const copy = getUiCopy(locale);
  const results: LocalizedEntry<K>[] = [];

  for (const [slug, variants] of bySlugAndLocale.entries()) {
    const baseEntry = variants.get(DEFAULT_LOCALE);
    if (!baseEntry || baseEntry.data.draft) continue;

    const localizedEntry = locale !== DEFAULT_LOCALE ? variants.get(locale) : undefined;
    const chosenEntry = localizedEntry && !localizedEntry.data.draft ? localizedEntry : baseEntry;

    let mergedData = {
      ...baseEntry.data,
      ...chosenEntry.data
    };

    if (collectionName === 'publications') {
      const override = copy.catalog.publications[slug];
      if (override) {
        mergedData = { ...mergedData, ...override };
      }
    } else if (collectionName === 'workshops') {
      const override = copy.catalog.workshops[slug];
      if (override) {
        mergedData = { ...mergedData, ...override };
      }
    }

    results.push({
      slug,
      entry: chosenEntry,
      data: mergedData,
      isTranslated: Boolean(localizedEntry && !localizedEntry.data.draft)
    });
  }

  return results.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
