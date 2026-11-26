import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import TornFrame from './common/TornFrame';
import { ArrowLink, SectionLabel } from './common/Typography';

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function computeFlipDelta(sourceRect, cardRect, targetPortraitRect) {
  const scale = Math.max(0.35, Math.min(1, sourceRect.width / targetPortraitRect.width));
  const originX = cardRect.left + cardRect.width / 2;
  const targetCenterX = targetPortraitRect.left + targetPortraitRect.width / 2;
  const sourceCenterX = sourceRect.left + sourceRect.width / 2;
  const topPad = targetPortraitRect.top - cardRect.top;

  const dx = sourceCenterX - (originX + (targetCenterX - originX) * scale);
  const dy = sourceRect.top - cardRect.top - topPad * scale;
  return { scale, dx, dy };
}

function isRectNearViewport(rect) {
  return (
    Boolean(rect) &&
    rect.width > 0 &&
    rect.bottom > -200 &&
    rect.top < window.innerHeight + 200
  );
}

function TeamMemberDialogInner({
  members,
  activeIndex,
  initialOriginRect,
  getPortraitRect,
  onChangeIndex,
  onRequestCloseComplete,
}) {
  const backdropRef = useRef(null);
  const cardRef = useRef(null);
  const dialogPortraitRef = useRef(null);
  const bodyRef = useRef(null);
  const isClosingRef = useRef(false);
  const mountedRef = useRef(true);
  const [hasSwitched, setHasSwitched] = useState(false);

  const member = members[activeIndex];
  const count = members.length;

  useEffect(() => {
    mountedRef.current = true;
    document.body.classList.add('dialog-open');
    return () => {
      mountedRef.current = false;
      document.body.classList.remove('dialog-open');
    };
  }, []);

  useLayoutEffect(() => {
    const cardEl = cardRef.current;
    const backdropEl = backdropRef.current;
    const dialogPortraitEl = dialogPortraitRef.current;
    const bodyEl = bodyRef.current;
    if (!cardEl || !backdropEl) return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const animations = [];

    animations.push(
      backdropEl.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: prefersReduced ? 1 : 320,
        easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
        fill: 'both',
      }),
    );

    const cardRect = cardEl.getBoundingClientRect();
    const targetPortraitRect = dialogPortraitEl?.getBoundingClientRect();

    if (
      !prefersReduced &&
      targetPortraitRect &&
      targetPortraitRect.width > 0 &&
      isRectNearViewport(initialOriginRect)
    ) {
      const { scale, dx, dy } = computeFlipDelta(initialOriginRect, cardRect, targetPortraitRect);
      cardEl.style.transformOrigin = '50% 0%';

      animations.push(
        cardEl.animate(
          [
            { transform: `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`, opacity: 0.92 },
            { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1 },
          ],
          {
            duration: 460,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          },
        ),
      );

      if (bodyEl) {
        animations.push(
          bodyEl.animate(
            [
              { opacity: 0, transform: 'translateY(10px)' },
              { opacity: 1, transform: 'translateY(0)' },
            ],
            {
              duration: 320,
              delay: 110,
              easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
              fill: 'both',
            },
          ),
        );
      }
    } else {
      animations.push(
        cardEl.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: prefersReduced ? 1 : 240,
          easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
        }),
      );
    }

    cardEl.focus({ preventScroll: true });

    return () => {
      animations.forEach((anim) => anim.cancel());
    };
  }, [initialOriginRect]);

  const handleClose = useCallback(
    () => {
      if (isClosingRef.current) return;
      isClosingRef.current = true;

      const cardEl = cardRef.current;
      const backdropEl = backdropRef.current;
      const dialogPortraitEl = dialogPortraitRef.current;
      const bodyEl = bodyRef.current;
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

      const sourceRect = getPortraitRect?.(activeIndex);

      const finish = () => {
        if (!mountedRef.current) return;
        onRequestCloseComplete(activeIndex);
      };

      if (!prefersReduced && cardEl && dialogPortraitEl && isRectNearViewport(sourceRect)) {
        const cardRect = cardEl.getBoundingClientRect();
        const targetPortraitRect = dialogPortraitEl.getBoundingClientRect();

        if (targetPortraitRect.width > 0) {
          const { scale, dx, dy } = computeFlipDelta(sourceRect, cardRect, targetPortraitRect);
          cardEl.style.transformOrigin = '50% 0%';

          bodyEl?.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration: 130,
            easing: 'ease-out',
            fill: 'forwards',
          });

          backdropEl?.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration: 260,
            easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
            fill: 'forwards',
          });

          const cardAnim = cardEl.animate(
            [
              { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1 },
              { transform: `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`, opacity: 0.85 },
            ],
            {
              duration: 300,
              easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
              fill: 'forwards',
            },
          );

          cardAnim.finished.then(finish, (err) => {
            if (err?.name !== 'AbortError') finish();
          });
          return;
        }
      }

      finish();
    },
    [activeIndex, getPortraitRect, onRequestCloseComplete],
  );

  const stepSpeaker = useCallback(
    (delta) => {
      if (isClosingRef.current) return;
      setHasSwitched(true);
      onChangeIndex((activeIndex + delta + count) % count);
    },
    [activeIndex, count, onChangeIndex],
  );

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleClose();
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepSpeaker(-1);
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepSpeaker(1);
        return;
      }
      if (e.key === 'Tab') {
        const cardEl = cardRef.current;
        if (!cardEl) return;
        const focusable = Array.from(cardEl.querySelectorAll(FOCUSABLE_SELECTOR));
        if (focusable.length === 0) {
          e.preventDefault();
          cardEl.focus();
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first || document.activeElement === cardEl) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleClose, stepSpeaker]);

  return createPortal(
    <div className="member-dialog-portal" role="presentation">
      <div
        ref={backdropRef}
        className="member-dialog__backdrop"
        onClick={() => handleClose()}
        aria-hidden="true"
      />

      <div
        ref={cardRef}
        className="member-dialog__card texture"
        role="dialog"
        aria-modal="true"
        aria-labelledby="member-dialog-title"
        tabIndex={-1}
      >
        <button
          type="button"
          className="site-modal__close member-dialog__close"
          onClick={() => handleClose()}
          aria-label="Close speaker profile"
        >
          <X size={18} strokeWidth={1.5} />
        </button>

        <div className="member-dialog__media">
          <div ref={dialogPortraitRef} className="member-dialog__portrait">
            <TornFrame
              key={member.id}
              src={member.image}
              alt={`Portrait of ${member.name}`}
              seed={member.seed}
              focus={member.focus}
              zoom={member.zoom}
              origin={member.origin}
            />
          </div>
        </div>

        <div ref={bodyRef} className="member-dialog__body">
          <div
            key={member.id}
            className={`member-dialog__content ${hasSwitched ? 'member-dialog__swap' : ''}`}
          >
            <SectionLabel line={false}>{member.tags.join(' · ')}</SectionLabel>
            <h2 id="member-dialog-title" className="h2 member-dialog__name">
              {member.name}
            </h2>
            <p className="member-dialog__role">{member.role}</p>

            <div className="member-dialog__focus">
              <p className="member-dialog__subhead">Focus Areas</p>
              <ul className="member-dialog__bullets">
                {member.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="member-dialog__actions">
            <div className="member-dialog__nav">
              <button
                type="button"
                className="circle-btn"
                onClick={() => stepSpeaker(-1)}
                aria-label="Previous speaker"
              >
                <ArrowLeft size={15} strokeWidth={1.4} />
              </button>
              <span className="member-dialog__counter" aria-live="polite">
                {activeIndex + 1} / {count}
              </span>
              <button
                type="button"
                className="circle-btn"
                onClick={() => stepSpeaker(1)}
                aria-label="Next speaker"
              >
                <ArrowRight size={15} strokeWidth={1.4} />
              </button>
            </div>
            <ArrowLink href={`/speakers#${member.id}`} className="arrow-link--small">
              Full Profile
            </ArrowLink>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

/** Morphing profile dialog anchored to the speaker cards in Team. */
export default function TeamMemberDialog({
  members,
  activeIndex,
  initialOriginRect,
  getPortraitRect,
  onChangeIndex,
  onRequestCloseComplete,
}) {
  if (activeIndex === null || activeIndex < 0 || activeIndex >= members.length) {
    return null;
  }

  return (
    <TeamMemberDialogInner
      members={members}
      activeIndex={activeIndex}
      initialOriginRect={initialOriginRect}
      getPortraitRect={getPortraitRect}
      onChangeIndex={onChangeIndex}
      onRequestCloseComplete={onRequestCloseComplete}
    />
  );
}
