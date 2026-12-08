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
  className?: string;
}

export const TeamSection = ({
  intro,
  tone = 'plain',
  headingAs = 'h2',
  priorityImages = false,
  className,
}: TeamSectionProps): JSX.Element => (
  <Section
    className={twMerge(
      tone === 'surface' && 'border-y border-line bg-white',
      className
    )}
  >
    <SectionHeader
      as={headingAs}
      eyebrow="מי אנחנו"
      title="האנשים שמאחורי הטיול שלכם"
      subtitle={intro}
    />
    <ul className="grid grid-cols-1 gap-6 tb:grid-cols-2 tb:gap-8">
      {teamMembers.map(({ name, role, text, image, imageAlt }) => (
        <li
          key={name}
          className="ds-card flex h-full flex-col gap-5 p-5 tb:p-6 md:flex-row md:items-center"
        >
          <Image
            src={image}
            alt={imageAlt}
            width={200}
            height={150}
            unoptimized
            priority={priorityImages}
            className="aspect-[4/3] w-full shrink-0 rounded-card object-cover md:w-[200px]"
          />
          <div>
            <h3 className="text-xl font-extrabold text-ink">{name}</h3>
            <p className="text-[15px] font-semibold text-accent-strong">
              {role}
            </p>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
              {text}
            </p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
);
