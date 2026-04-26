export type Locale = 'es' | 'en';

export interface Translation {
	meta: {
		title: string;
		description: string;
	};
	header: {
		logoTagline: string;
		nav: {
			collection: string;
			about: string;
			contact: string;
		};
	};
	hero: {
		pretitle: string;
		titleMain: string;
		titleEmphasis: string;
		subtitle: string;
		cta: string;
	};
	productGrid: {
		section: { pretitle: string; title: string };
		filters: { all: string; bikini: string; onepiece: string };
		sort: {
			default: string;
			priceAsc: string;
			priceDesc: string;
			nameAsc: string;
			nameDesc: string;
		};
		product: { altTemplate: string };
		noResults: string;
		modal: {
			quickView: string;
			close: string;
			galleryNavPrev: string;
			galleryNavNext: string;
			productDescription: string;
			detail: { material: string; care: string; shipping: string };
			values: { lycra: string; handWash: string; freeShipping: string };
			ctaButton: string;
		};
	};
	about: {
		section: { pretitle: string; title: string };
		paragraph1: string;
		paragraph2: string;
		features: {
			love: { label: string; iconTitle: string };
			quality: { label: string; iconTitle: string };
			shipping: { label: string; iconTitle: string };
		};
		imageAlt: string;
	};
	footer: {
		description: string;
		sections: {
			collection: { title: string; bikinis: string; onepieces: string; newArrivals: string };
			help: { title: string; sizes: string; shipping: string; returns: string };
			contact: { title: string; instagram: string; whatsapp: string; email: string };
		};
		copyright: string;
	};
	accessibility: {
		menuToggleOpen: string;
		menuToggleClosed: string;
	};
}
