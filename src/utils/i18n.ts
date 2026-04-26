import type { Translation, Locale } from '../types/i18n';
import es from '../i18n/es.json';
import en from '../i18n/en.json';

const translations: Record<Locale, Translation> = {
	es: es as Translation,
	en: en as Translation,
};

export function getTranslation(locale: Locale = 'es'): Translation {
	return translations[locale];
}
