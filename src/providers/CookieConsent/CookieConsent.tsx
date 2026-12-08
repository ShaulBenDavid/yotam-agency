'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import ConsentModal, {
  getCookieConsentValue,
} from 'react-cookie-consent';
import { Button, ButtonVariants } from '@/components/Button';

const DECLINE_BUTTON_ID = 'rcc-decline-button';

const updateConsent = (state: 'granted' | 'denied'): void => {
  if (window.gtag) {
    window.gtag('consent', 'update', {
      ad_storage: state,
      ad_user_data: state,
      ad_personalization: state,
      analytics_storage: state,
    });
  }
};

type ConsentButtonProps = {
  id?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  children: React.ReactNode;
};

const ConsentButton = ({
  id,
  onClick,
  children,
}: ConsentButtonProps): JSX.Element => {
  const isDecline = id === DECLINE_BUTTON_ID;

  return (
    <Button
      type="button"
      onClick={onClick}
      variant={isDecline ? ButtonVariants.SECONDARY : ButtonVariants.PRIMARY}
      className={
        isDecline
          ? 'min-h-10 w-auto px-4 text-[13px] font-medium'
          : 'min-h-10 w-auto px-5 text-[13px]'
      }
    >
      {children}
    </Button>
  );
};

export const CookieConsent = (): JSX.Element | null => {
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    // A declined choice is kept (180 days) like an accepted one, so the
    // banner no longer reappears on every page for visitors who declined.
    if (getCookieConsentValue() === 'true') {
      updateConsent('granted');
    }
  }, []);

  if (!isMounted) {
    return null;
  }

  return (
    <ConsentModal
      disableStyles
      enableDeclineButton
      expires={180}
      buttonText="אישור הכול"
      declineButtonText="דחיית הכול"
      ariaAcceptLabel="אישור כל העוגיות"
      ariaDeclineLabel="דחיית עוגיות שאינן חיוניות"
      containerClasses="fixed inset-x-0 bottom-0 z-[1000] flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-line bg-white px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-sheet motion-safe:animate-[enterInSideTabs_0.25s_ease-out] sm:inset-x-auto sm:bottom-5 sm:right-5 sm:max-w-[420px] sm:rounded-card sm:border sm:pb-3 sm:shadow-lift"
      contentClasses="flex-1 basis-56 text-[13px] leading-5 text-ink-soft"
      buttonWrapperClasses="flex items-center gap-2"
      onAccept={() => {
        updateConsent('granted');
        router.refresh();
      }}
      onDecline={() => updateConsent('denied')}
      ButtonComponent={ConsentButton}
    >
      <p>
        האתר משתמש בעוגיות לשיפור הגלישה ולמדידת פרסום.{' '}
        <Link
          href="/privacy-policy"
          className="font-semibold text-primary-950 underline underline-offset-2 hover:text-accent-strong"
        >
          מדיניות הפרטיות
        </Link>
      </p>
    </ConsentModal>
  );
};
