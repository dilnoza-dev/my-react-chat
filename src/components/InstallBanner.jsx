import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { IoClose, IoDownloadOutline, IoEllipsisVertical, IoShareOutline, IoArrowDown } from 'react-icons/io5';
import { getPlatform, getSnapshot, isStandalone, promptInstall, subscribe } from '../pwa/installPrompt';
import '../assets/install.scss';

const DISMISS_KEY = 'installBannerDismissedAt';
const DISMISS_DAYS = 7;

function wasDismissed() {
  try {
    const at = Number(localStorage.getItem(DISMISS_KEY));
    return at > 0 && Date.now() - at < DISMISS_DAYS * 24 * 60 * 60 * 1000;
  } catch {
    return false;
  }
}

function PlusSquare() {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
      <path d="M12 8v8M8 12h8" />
    </svg>
  );
}

// "Ilovani o'rnatish" paneli.
// Android/Chrome: tugma tizimning o'rnatish oynasini ochadi.
// iPhone: Apple saytlarga o'zi o'rnatishga ruxsat bermaydi, shuning uchun
// tugma "Ulashish → Bosh ekranga qo'shish" ko'rsatmasini ochadi.
function InstallBanner() {
  const state = useSyncExternalStore(subscribe, getSnapshot);
  const [platform] = useState(getPlatform);
  const [standalone] = useState(isStandalone);
  const [dismissed, setDismissed] = useState(wasDismissed);
  const [guide, setGuide] = useState(false);
  // Android'da brauzer o'rnatish hodisasini yubormasa (masalan Firefox), qisqa kutishdan keyin
  // ko'rsatma bilan panelni baribir ko'rsatamiz
  const [androidFallback, setAndroidFallback] = useState(false);
  const closeRef = useRef(null);

  useEffect(() => {
    if (platform !== 'android' || standalone) return;
    const t = setTimeout(() => setAndroidFallback(true), 2500);
    return () => clearTimeout(t);
  }, [platform, standalone]);

  useEffect(() => {
    if (!guide) return;
    closeRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && setGuide(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [guide]);

  if (standalone || state === 'installed' || dismissed) return null;

  const canPrompt = state === 'ready';
  const visible = canPrompt || platform === 'ios' || (platform === 'android' && androidFallback);
  if (!visible) return null;

  const onInstall = async () => {
    if (canPrompt) await promptInstall();
    else setGuide(true);
  };

  const onDismiss = () => {
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {
      // saqlab bo'lmasa ham panel shu safar yopiladi
    }
    setDismissed(true);
  };

  return (
    <>
      <div className="install-bar" role="region" aria-label="Ilovani o'rnatish">
        <img className="install-bar__icon" src="/pwa-64x64.png" alt="" width="36" height="36" />
        <p className="install-bar__text">
          <b>Chat</b> ilovasini telefoningizga o‘rnating
        </p>
        <button type="button" className="install-bar__btn" onClick={onInstall}>
          <IoDownloadOutline aria-hidden="true" />
          O‘rnatish
        </button>
        <button type="button" className="install-bar__close" onClick={onDismiss} aria-label="Yopish">
          <IoClose aria-hidden="true" />
        </button>
      </div>

      {guide && (
        <div className="install-guide" role="dialog" aria-modal="true" aria-labelledby="install-guide-title" onClick={() => setGuide(false)}>
          <div className="install-guide__card" onClick={(e) => e.stopPropagation()}>
            <button type="button" ref={closeRef} className="install-guide__close" onClick={() => setGuide(false)} aria-label="Yopish">
              <IoClose aria-hidden="true" />
            </button>
            <img className="install-guide__icon" src="/pwa-192x192.png" alt="" width="64" height="64" />
            <h2 id="install-guide-title" className="install-guide__title">Chat ilovasini o‘rnatish</h2>

            {platform === 'ios' ? (
              <ol className="install-guide__steps">
                <li>
                  <span className="install-guide__num">1</span>
                  <span>Ekran pastidagi <b>Ulashish</b> tugmasini bosing <IoShareOutline className="install-guide__ico" aria-label="Ulashish belgisi" /></span>
                </li>
                <li>
                  <span className="install-guide__num">2</span>
                  <span>Ro‘yxatdan <b>Bosh ekranga qo‘shish</b> ni tanlang <span className="install-guide__ico"><PlusSquare /></span></span>
                </li>
                <li>
                  <span className="install-guide__num">3</span>
                  <span>Yuqoridagi <b>Qo‘shish</b> ni bosing — ikonka ekranga chiqadi</span>
                </li>
              </ol>
            ) : (
              <ol className="install-guide__steps">
                <li>
                  <span className="install-guide__num">1</span>
                  <span>Brauzerning yuqori o‘ng burchagidagi <b>menyu</b> tugmasini bosing <IoEllipsisVertical className="install-guide__ico" aria-label="Menyu belgisi" /></span>
                </li>
                <li>
                  <span className="install-guide__num">2</span>
                  <span><b>Ilovani o‘rnatish</b> yoki <b>Bosh ekranga qo‘shish</b> ni tanlang</span>
                </li>
                <li>
                  <span className="install-guide__num">3</span>
                  <span><b>O‘rnatish</b> ni bosing — ikonka ekranga chiqadi</span>
                </li>
              </ol>
            )}

            <p className="install-guide__note">
              {platform === 'ios'
                ? 'Sayt Telegram yoki Instagram ichida ochilgan bo‘lsa, avval uni Safari’da oching.'
                : 'Sayt Telegram yoki Instagram ichida ochilgan bo‘lsa, avval uni Chrome’da oching.'}
            </p>
            <button type="button" className="install-guide__ok" onClick={() => setGuide(false)}>Tushunarli</button>
          </div>

          {platform === 'ios' && !/iPad/.test(navigator.userAgent) && (
            <div className="install-guide__arrow" aria-hidden="true"><IoArrowDown /></div>
          )}
        </div>
      )}
    </>
  );
}

export default InstallBanner;
