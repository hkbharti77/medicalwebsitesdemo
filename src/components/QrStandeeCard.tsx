import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Download, Printer, QrCode, Smartphone } from 'lucide-react';
import { BRANDING_CONFIG } from '../config/branding';

interface QrStandeeCardProps {
  compact?: boolean;
  darkSurface?: boolean;
}

export default function QrStandeeCard({
  compact = false,
  darkSurface = false,
}: QrStandeeCardProps) {
  const [qrUrl, setQrUrl] = useState('');
  const [siteUrl, setSiteUrl] = useState('https://www.gyanvaniai.com');
  const [downloadedNotice, setDownloadedNotice] = useState(false);

  useEffect(() => {
    const deployedUrl =
      typeof window !== 'undefined' && window.location.origin
        ? window.location.origin
        : 'https://www.gyanvaniai.com';
    setSiteUrl(deployedUrl);

    QRCode.toDataURL(deployedUrl, {
      width: 480,
      margin: 2,
      errorCorrectionLevel: 'H',
      color: {
        dark: '#064E3B',
        light: '#FFFFFF',
      },
    })
      .then(setQrUrl)
      .catch(() => {});
  }, []);

  const handleDownloadPng = async () => {
    if (!qrUrl) return;
    // Render branded high-resolution standee PNG on an offscreen canvas
    const canvas = document.createElement('canvas');
    canvas.width = 760;
    canvas.height = 980;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#064E3B';
    ctx.fillRect(0, 0, canvas.width, 165);
    ctx.fillStyle = '#0D9488';
    ctx.fillRect(0, 165, canvas.width, 10);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 34px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(BRANDING_CONFIG.pharmacyName, canvas.width / 2, 82);
    ctx.font = '500 20px sans-serif';
    ctx.fillStyle = '#CCFBF1';
    ctx.fillText('SCAN FOR MEDICINE CATALOGUE & PUBLIC INFORMATION', canvas.width / 2, 128);

    const img = new Image();
    img.onload = () => {
      ctx.drawImage(img, 140, 225, 480, 480);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 26px sans-serif';
      ctx.fillText('Scan. Search. Stay Informed.', canvas.width / 2, 770);
      ctx.fillStyle = '#475569';
      ctx.font = '500 18px monospace';
      ctx.fillText(siteUrl.slice(0, 56), canvas.width / 2, 822);
      ctx.fillStyle = '#64748B';
      ctx.font = '400 16px sans-serif';
      ctx.fillText(
        'Demonstration Pharmacy Portal · GyanVaniAI Technologies',
        canvas.width / 2,
        915,
      );

      const link = document.createElement('a');
      link.download = 'aarogya-pharmacy-qr-standee.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
      setDownloadedNotice(true);
      setTimeout(() => setDownloadedNotice(false), 3000);
    };
    img.src = qrUrl;
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className={`rounded-3xl border p-6 sm:p-8 ${
        darkSurface
          ? 'border-slate-700 bg-slate-900 text-white'
          : 'border-slate-200/80 bg-white text-slate-900 shadow-lg'
      }`}
    >
      <div className={`grid gap-8 ${compact ? 'md:grid-cols-12 items-center' : 'lg:grid-cols-12 items-center'}`}>
        {/* 3D Counter Standee Visual */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-[290px]">
            {/* Translucent Glass Standee Frame */}
            <div className="rounded-3xl border border-teal-200/70 bg-gradient-to-b from-white via-emerald-50/40 to-teal-50/70 p-5 text-center shadow-xl">
              <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-900 text-white">
                <QrCode className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="font-display text-sm font-bold text-emerald-950">
                {BRANDING_CONFIG.pharmacyName}
              </p>
              <p className="mt-0.5 text-xs text-slate-600">
                Scan for Pharmacy Information
              </p>
              <div className="my-4 inline-block rounded-2xl border border-slate-200 bg-white p-3 shadow-inner">
                {qrUrl ? (
                  <img
                    src={qrUrl}
                    alt={`Functional QR code for ${siteUrl}`}
                    className="h-44 w-44"
                  />
                ) : (
                  <div className="flex h-44 w-44 items-center justify-center text-xs text-slate-500">
                    Generating QR...
                  </div>
                )}
              </div>
              <p className="truncate font-mono text-[11px] text-slate-600" title={siteUrl}>
                {siteUrl}
              </p>
            </div>
            {/* Counter Base Pedestal */}
            <div
              className="mx-auto -mt-2 h-4 w-4/5 rounded-b-2xl bg-gradient-to-r from-emerald-950 via-teal-800 to-emerald-950 shadow-md"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Instructions & Actions */}
        <div className="lg:col-span-7 space-y-5">
          <div>
            <p
              className={`text-sm font-semibold ${
                darkSurface ? 'text-teal-300' : 'text-teal-700'
              }`}
            >
              Counter QR Standee · Live Deployed URL
            </p>
            <h3
              className={`mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight ${
                darkSurface ? 'text-white' : 'text-slate-900'
              }`}
            >
              Scan. Search. Stay Informed.
            </h3>
            <p
              className={`mt-2 text-sm sm:text-base leading-relaxed ${
                darkSurface ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              Place this glass standee at your billing or pharmacist counter so
              walk-in visitors can inspect medicine availability, pharmacist
              credentials, and public disclosures directly from their phone.
            </p>
          </div>

          <ol
            className={`grid gap-3 sm:grid-cols-3 text-xs sm:text-sm ${
              darkSurface ? 'text-slate-200' : 'text-slate-700'
            }`}
          >
            <li
              className={`rounded-2xl border p-3.5 ${
                darkSurface
                  ? 'border-slate-800 bg-slate-800/70'
                  : 'border-slate-200 bg-slate-50'
              }`}
            >
              <span className="font-mono text-xs font-semibold text-teal-600">01</span>
              <p className="mt-1 font-medium">Open Camera</p>
              <p className={`mt-0.5 text-xs ${darkSurface ? 'text-slate-400' : 'text-slate-500'}`}>
                Point any smartphone camera at the counter QR code.
              </p>
            </li>
            <li
              className={`rounded-2xl border p-3.5 ${
                darkSurface
                  ? 'border-slate-800 bg-slate-800/70'
                  : 'border-slate-200 bg-slate-50'
              }`}
            >
              <span className="font-mono text-xs font-semibold text-teal-600">02</span>
              <p className="mt-1 font-medium">Search Catalogue</p>
              <p className={`mt-0.5 text-xs ${darkSurface ? 'text-slate-400' : 'text-slate-500'}`}>
                Check brand or generic availability in seconds.
              </p>
            </li>
            <li
              className={`rounded-2xl border p-3.5 ${
                darkSurface
                  ? 'border-slate-800 bg-slate-800/70'
                  : 'border-slate-200 bg-slate-50'
              }`}
            >
              <span className="font-mono text-xs font-semibold text-teal-600">03</span>
              <p className="mt-1 font-medium">Verify Disclosure</p>
              <p className={`mt-0.5 text-xs ${darkSurface ? 'text-slate-400' : 'text-slate-500'}`}>
                View pharmacist hours &amp; public licence details.
              </p>
            </li>
          </ol>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleDownloadPng}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800 whitespace-nowrap"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download QR PNG
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-semibold transition whitespace-nowrap ${
                darkSurface
                  ? 'border-slate-600 bg-slate-800 text-white hover:bg-slate-700'
                  : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
              }`}
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              Print QR Standee
            </button>
            {downloadedNotice && (
              <span
                role="status"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-600"
              >
                <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                PNG standee downloaded
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
