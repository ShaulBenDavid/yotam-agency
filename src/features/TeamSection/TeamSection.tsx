import React from 'react';
import Image, { type StaticImageData } from 'next/image';
import { twMerge } from 'tailwind-merge';
import { Section } from '@/components/Section';
import { SectionHeader } from '@/components/SectionHeader';
import YotamImg from '@/assets/images/team/yotam.jpg';
import NatanelImg from '@/assets/images/team/natanel.jpg';

interface TeamMember {
  name: string;
  role: string;
  text: string;
  image: StaticImageData;
  imageAlt: string;
}

const teamMembers: TeamMember[] = [
  {
    name: 'יותם בן דוד',
    role: 'FlySan · ישראל',
    text: 'מתכנן מסלולים אישיים ובונה כל טיול יחד איתכם, לפי הקצב, הסגנון והתקציב שלכם, ומלווה אתכם באופן אישי לאורך כל הדרך.',
    image: YotamImg,
    imageAlt: 'יותם בן דוד',
  },
  {
    name: 'נתנאל בן דוד',
    role: 'FlySan · יפן',
    text: 'חי ביפן כבר 7 שנים. מתכנן מסלולים אישיים ומביא לכל טיול ידע מקומי עדכני, המלצות מהשטח וזווית שלא מוצאים במדריכים.',
    image: NatanelImg,
    imageAlt: 'נתנאל בן דוד ביפן',
  },
];

interface TeamSectionProps {
  intro?: string;
  tone?: 'plain' | 'surface';
  headingAs?: 'h1' | 'h2';
  priorityImages?: boolean;
  showHeader?: boolean;
  className?: string;
}

export const TeamSection = ({
  intro,
  tone = 'plain',
  headingAs = 'h2',
  priorityImages = false,
  showHeader = true,
  className,
}: TeamSectionProps): JSX.Element => (
  <Section
    className={twMerge(
      tone === 'surface' && 'border-y border-line bg-white',
      className
    )}
  >
    {showHeader && (
      <SectionHeader
        align="start"
        as={headingAs}
        eyebrow="מי אנחנו"
        title="האנשים שמאחורי הטיול שלכם"
        subtitle={intro}
      />
    )}
    <ul className="grid grid-cols-1 gap-8 min-[860px]:grid-cols-2">
      {teamMembers.map(({ name, role, text, image, imageAlt }) => (
        <li
          key={name}
          className="flex h-full flex-col gap-5 sm:flex-row sm:items-center sm:gap-6"
        >
          <Image
            src={image}
            alt={imageAlt}
            width={200}
            height={150}
            unoptimized
            priority={priorityImages}
            className="aspect-[4/3] w-full shrink-0 rounded-[14px] object-cover sm:h-[150px] sm:w-[200px]"
          />
          <div>
            <h3 className="text-[22px] font-extrabold text-ink">{name}</h3>
            <p className="text-[15px] font-semibold text-accent-strong">
              {role}
            </p>
            <p className="mt-3 leading-relaxed text-ink-soft">{text}</p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
);
