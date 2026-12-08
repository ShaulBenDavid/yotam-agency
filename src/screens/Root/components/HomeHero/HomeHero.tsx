import React from 'react';
import { twMerge } from 'tailwind-merge';
import { FaStar, FaWhatsapp } from 'react-icons/fa';
import HeroImage from '@/assets/images/jpLandImg.jpg';
import { contactLinks } from '@/constants';
import {
  pillBaseClassName,
  pillVariantClassNames,
} from '@/styles/buttonVariants';
import { HOME_CONTACT_ID } from '../HomeContact';

export const HomeHero = (): JSX.Element => (
  <section className="relative isolate flex min-h-[560px] w-full items-center bg-primary-950 text-white tb:min-h-[640px]">
    <div
      aria-hidden
      className="absolute inset-0 -z-10 animate-[heroIn_1.2s_ease-out_forwards] bg-cover bg-[center_40%]"
      style={{ backgroundImage: `url(${HeroImage.src})` }}
    />
    <div
      aria-hidden
      className="absolute inset-0 -z-10"
      style={{ backgroundColor: 'rgba(8, 14, 32, 0.5)' }}
    />
    <div className="ds-container flex justify-start py-14 tb:py-16 min-[860px]:justify-end">
      <div className="max-w-[620px]">
        <p className="text-sm font-semibold tracking-wide text-[#F6D3CC] tb:text-[15px]">
          FlySan · מתכננים חכם, מטיילים רגוע
        </p>
        <h1 className="mt-3 text-[clamp(2.1rem,4.8vw,3.5rem)] font-extrabold leading-[1.12] text-white">
          תכנון טיולים ליפן בהתאמה אישית
        </h1>
        <p className="mt-5 text-base leading-relaxed text-white/90 tb:text-[19px]">
          מסלולים שנבנים מתוך היכרות מעמיקה עם יפן וידע מקומי מהשטח: לינה,
          תחבורה ואטרקציות במקום אחד, וליווי אישי ומלא לאורך כל הטיול ביפן.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={`#${HOME_CONTACT_ID}`}
            className={twMerge(
              pillBaseClassName,
              pillVariantClassNames.onDark,
              'min-h-[52px] px-7 text-base'
            )}
          >
            לתכנון הטיול שלכם
          </a>
          <a
            href={contactLinks.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className={twMerge(
              pillBaseClassName,
              pillVariantClassNames.onDarkOutline,
              'min-h-[52px] px-6 text-base'
            )}
          >
            <FaWhatsapp size={18} aria-hidden />
            שלחו הודעה בוואטסאפ
          </a>
        </div>
        <a
          href="#reviews"
          className="mt-7 inline-flex items-center gap-2.5 text-[15px] text-white/90 hover:text-white"
        >
          <span className="text-lg font-extrabold text-white">5.0</span>
          <span className="flex gap-0.5 text-[#F0B43C]" aria-label="5 כוכבים">
            {[0, 1, 2, 3, 4].map((star) => (
              <FaStar key={star} size={15} aria-hidden />
            ))}
          </span>
          <span className="underline-offset-4 hover:underline">
            ביקורות מטיילים בגוגל
          </span>
        </a>
      </div>
    </div>
  </section>
);
