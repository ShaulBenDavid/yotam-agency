import type { StaticImageData } from 'next/image';
import JapanHero from '@/assets/images/destinations/japan-hero.webp';
import JapanHeroMobile from '@/assets/images/destinations/japan-hero-mobile.webp';
import TokyoHero from '@/assets/images/destinations/tokyo-hero.webp';
import TokyoHeroMobile from '@/assets/images/destinations/tokyo-hero-mobile.webp';
import TokyoCard from '@/assets/images/destinations/tokyo-card.webp';
import KyotoHero from '@/assets/images/destinations/kyoto-hero.webp';
import KyotoHeroMobile from '@/assets/images/destinations/kyoto-hero-mobile.webp';
import KyotoCard from '@/assets/images/destinations/kyoto-card.webp';
import OsakaHero from '@/assets/images/destinations/osaka-hero.webp';
import OsakaHeroMobile from '@/assets/images/destinations/osaka-hero-mobile.webp';
import OsakaCard from '@/assets/images/destinations/osaka-card.webp';
import NikkoHero from '@/assets/images/destinations/nikko-hero.webp';
import NikkoHeroMobile from '@/assets/images/destinations/nikko-hero-mobile.webp';
import HakoneHero from '@/assets/images/destinations/hakone-hero.webp';
import HakoneHeroMobile from '@/assets/images/destinations/hakone-hero-mobile.webp';
import HakoneCard from '@/assets/images/destinations/hakone-card.webp';
import KamakuraHero from '@/assets/images/destinations/kamakura-hero.webp';
import KamakuraHeroMobile from '@/assets/images/destinations/kamakura-hero-mobile.webp';
import KamakuraCard from '@/assets/images/destinations/kamakura-card.webp';
import KanazawaHero from '@/assets/images/destinations/kanazawa-hero.webp';
import KanazawaHeroMobile from '@/assets/images/destinations/kanazawa-hero-mobile.webp';
import TakayamaHero from '@/assets/images/destinations/takayama-hero.webp';
import TakayamaHeroMobile from '@/assets/images/destinations/takayama-hero-mobile.webp';
import ShirakawaGoHero from '@/assets/images/destinations/shirakawa-go-hero.webp';
import ShirakawaGoHeroMobile from '@/assets/images/destinations/shirakawa-go-hero-mobile.webp';
import HiroshimaHero from '@/assets/images/destinations/hiroshima-hero.webp';
import HiroshimaHeroMobile from '@/assets/images/destinations/hiroshima-hero-mobile.webp';
import HiroshimaCard from '@/assets/images/destinations/hiroshima-card.webp';
import OkinawaHero from '@/assets/images/destinations/okinawa-hero.webp';
import OkinawaHeroMobile from '@/assets/images/destinations/okinawa-hero-mobile.webp';
import OkinawaCard from '@/assets/images/destinations/okinawa-card.webp';
import KawaguchikoHero from '@/assets/images/destinations/kawaguchiko-hero.webp';
import KawaguchikoHeroMobile from '@/assets/images/destinations/kawaguchiko-hero-mobile.webp';
import KawaguchikoCard from '@/assets/images/destinations/kawaguchiko-card.webp';

export interface HeroImage {
  desktop: StaticImageData;
  mobile: StaticImageData;
  /** CSS object-position for the desktop crop. */
  position?: string;
}

interface DestinationImages {
  hero: HeroImage;
  /**
   * Replaces the CMS card image on the destinations page only.
   * Rule: the card photo must show a different place or angle than the hero.
   */
  card?: StaticImageData;
}

// Photos are stored with the site (no runtime dependency on the source).
// Sources and licences: docs/image-credits.md
export const japanHero: HeroImage = {
  desktop: JapanHero,
  mobile: JapanHeroMobile,
};

// Keys are the city slug in lower case (Sanity slugs mix cases).
export const destinationImages: Record<string, DestinationImages> = {
  tokyo: {
    hero: {
      desktop: TokyoHero,
      mobile: TokyoHeroMobile,
      position: 'center 30%',
    },
    card: TokyoCard,
  },
  kyoto: {
    hero: { desktop: KyotoHero, mobile: KyotoHeroMobile },
    card: KyotoCard,
  },
  osaka: {
    hero: { desktop: OsakaHero, mobile: OsakaHeroMobile },
    card: OsakaCard,
  },
  nikko: { hero: { desktop: NikkoHero, mobile: NikkoHeroMobile } },
  hakone: {
    hero: { desktop: HakoneHero, mobile: HakoneHeroMobile },
    card: HakoneCard,
  },
  kamakura: {
    hero: { desktop: KamakuraHero, mobile: KamakuraHeroMobile },
    card: KamakuraCard,
  },
  kanazawa: { hero: { desktop: KanazawaHero, mobile: KanazawaHeroMobile } },
  takayama: { hero: { desktop: TakayamaHero, mobile: TakayamaHeroMobile } },
  'shirakawa-go': {
    hero: { desktop: ShirakawaGoHero, mobile: ShirakawaGoHeroMobile },
  },
  // New destinations (need a Sanity city doc with these slugs to appear).
  hiroshima: {
    hero: { desktop: HiroshimaHero, mobile: HiroshimaHeroMobile },
    card: HiroshimaCard,
  },
  okinawa: {
    hero: { desktop: OkinawaHero, mobile: OkinawaHeroMobile },
    card: OkinawaCard,
  },
  kawaguchiko: {
    hero: { desktop: KawaguchikoHero, mobile: KawaguchikoHeroMobile },
    card: KawaguchikoCard,
  },
};

export const getDestinationImages = (
  slug: string
): DestinationImages | undefined => destinationImages[slug.toLowerCase()];
