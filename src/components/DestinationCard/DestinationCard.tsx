import React from 'react';
import Link from 'next/link';
import { FaArrowLeft } from 'react-icons/fa';
import { twMerge } from 'tailwind-merge';

export interface DestinationCardProps {
  title: string;
  href: string;
  image: string;
  priority?: boolean;
  className?: string;
}

export const DestinationCard = ({
  title,
  href,
  image,
  priority = false,
  className,
}: DestinationCardProps): JSX.Element => (
  <Link
    href={href}
    className={twMerge(
      'group relative isolate flex aspect-[3/4] overflow-hidden rounded-card bg-primary-950 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lift tb:aspect-[4/3]',
      className
    )}
  >
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      src={image}
      alt=""
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
    <span
      aria-hidden
      className="absolute inset-0 -z-10 bg-gradient-to-t from-primary-950/85 via-primary-950/15 to-transparent"
    />
    <span className="mt-auto flex w-full items-end justify-between gap-3 p-4 text-white tb:p-6">
      <span className="flex flex-col">
        <span className="text-[20px] font-extrabold leading-tight tb:text-[26px]">
          {title}
        </span>
        <span className="mt-1 text-sm font-semibold text-white/80 max-tb:hidden">
          לגלות את {title}
        </span>
      </span>
      <span
        aria-hidden
        className="mb-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm transition group-hover:bg-white group-hover:text-primary-950 max-tb:hidden"
      >
        <FaArrowLeft size={13} />
      </span>
    </span>
  </Link>
);
