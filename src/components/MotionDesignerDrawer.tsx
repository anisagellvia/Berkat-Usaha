import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Code2, Copy, Eye, RotateCcw, Sliders, X } from 'lucide-react';
import {
  generatePhpAnimationSnippet,
  HoverStyle,
  MOTION_PRESETS,
  MotionConfig,
  MotionPresetId,
} from '../types/motion';

interface MotionDesignerDrawerProps {
  open: boolean;
  onClose: () => void;
  config: MotionConfig;
  onChangeConfig: (next: MotionConfig) => void;
  onReplay: () => void;
}

export function MotionDesignerDrawer({
  open,
  onClose,
  config,
  onChangeConfig,
  onReplay,
}: MotionDesignerDrawerProps) {
  const [activeTab, setActiveTab] = useState<'controls' | 'code'>('controls');
  const [copied, setCopied] = useState(false);

  const phpSnippet = generatePhpAnimationSnippet(config);

  const handleSelectPreset = (presetId: MotionPresetId) => {
    const preset = MOTION_PRESETS[presetId];
    onChangeConfig({
      ...preset.defaultConfig,
      showInspectorOverlay: config.showInspectorOverlay,
    });
    onReplay();
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(phpSnippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#39251d]/40 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Panel Desainer Animasi Berkat Usaha"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-[#fffdf9] border-l border-[#e9e1d7] shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#e9e1d7]">
              <div>
                <h2 className="text-base font-bold text-[#39251d]" style={{ fontFamily: '"Playfair Display", serif' }}>
                  Studio Animasi Web
                </h2>
                <p className="text-xs text-[#776d63]">
                  Atur ritme animasi Berkat Usaha &amp; salin kode CSS/JS
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup panel animasi"
                className="p-2 text-[#776d63] hover:text-[#39251d] hover:bg-[#f5ebdd] rounded-md transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-6 pt-4">
              <div className="grid grid-cols-2 gap-1 p-1 bg-[#f5ebdd] rounded-lg">
                <button
                  type="button"
                  onClick={() => setActiveTab('controls')}
                  className={`flex items-center justify-center gap-2 py-2 px-3 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    activeTab === 'controls'
                      ? 'bg-[#fffdf9] text-[#39251d] shadow-sm'
                      : 'text-[#713b27] hover:text-[#39251d]'
                  }`}
                >
                  <Sliders className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Atur Animasi</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('code')}
                  className={`flex items-center justify-center gap-2 py-2 px-3 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    activeTab === 'code'
                      ? 'bg-[#fffdf9] text-[#39251d] shadow-sm'
                      : 'text-[#713b27] hover:text-[#39251d]'
                  }`}
                >
                  <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Salin ke style.css / script.js</span>
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              {activeTab === 'controls' ? (
                <>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-[#39251d]">
                        Karakter Gerak Situs
                      </span>
                      <button
                        type="button"
                        onClick={onReplay}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#713b27] hover:text-[#39251d] transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Putar Ulang</span>
                      </button>
                    </div>
                    <div className="space-y-2">
                      {(Object.keys(MOTION_PRESETS) as MotionPresetId[]).map((id) => {
                        const preset = MOTION_PRESETS[id];
                        const isActive = config.presetId === id;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => handleSelectPreset(id)}
                            className={`w-full text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                              isActive
                                ? 'border-[#713b27] bg-[#f5ebdd]/70'
                                : 'border-[#e9e1d7] bg-white hover:border-[#d99a45]'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-semibold text-[#39251d]">
                                {preset.label}
                              </span>
                              <span className="text-[11px] font-mono text-[#776d63]">
                                {id === 'reduced'
                                  ? '0ms'
                                  : `${Math.round(580 * preset.defaultConfig.durationMultiplier)}ms`}
                              </span>
                            </div>
                            <p className="mt-1 text-xs text-[#776d63] leading-relaxed">
                              {preset.summary}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#e9e1d7] space-y-4">
                    <div>
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <label htmlFor="slider-speed" className="font-medium text-[#39251d]">
                          Pengali Durasi Transisi
                        </label>
                        <span className="font-mono tabular-nums text-[#713b27]">
                          {config.durationMultiplier.toFixed(2)}×
                        </span>
                      </div>
                      <input
                        id="slider-speed"
                        type="range"
                        min={0.4}
                        max={1.8}
                        step={0.05}
                        value={config.durationMultiplier}
                        onChange={(e) =>
                          onChangeConfig({
                            ...config,
                            durationMultiplier: parseFloat(e.target.value),
                          })
                        }
                        className="w-full accent-[#713b27]"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <label htmlFor="slider-distance" className="font-medium text-[#39251d]">
                          Jarak Geser Masuk
                        </label>
                        <span className="font-mono tabular-nums text-[#713b27]">
                          {config.slideDistance}px
                        </span>
                      </div>
                      <input
                        id="slider-distance"
                        type="range"
                        min={0}
                        max={40}
                        step={2}
                        value={config.slideDistance}
                        onChange={(e) =>
                          onChangeConfig({
                            ...config,
                            slideDistance: parseInt(e.target.value, 10),
                          })
                        }
                        className="w-full accent-[#713b27]"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <label htmlFor="slider-stagger" className="font-medium text-[#39251d]">
                          Jeda Berantai Antar Kartu
                        </label>
                        <span className="font-mono tabular-nums text-[#713b27]">
                          {Math.round(config.staggerStep * 1000)}ms
                        </span>
                      </div>
                      <input
                        id="slider-stagger"
                        type="range"
                        min={0}
                        max={0.16}
                        step={0.01}
                        value={config.staggerStep}
                        onChange={(e) =>
                          onChangeConfig({
                            ...config,
                            staggerStep: parseFloat(e.target.value),
                          })
                        }
                        className="w-full accent-[#713b27]"
                      />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#e9e1d7] space-y-3">
                    <span className="block text-xs font-semibold text-[#39251d]">
                      Gaya Hover Kartu Produk
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {(
                        [
                          { id: 'lift', label: 'Angkat Halus' },
                          { id: 'scale', label: 'Perbesar' },
                          { id: 'border', label: 'Fokus Emas' },
                        ] as { id: HoverStyle; label: string }[]
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => onChangeConfig({ ...config, hoverStyle: opt.id })}
                          className={`py-2 px-2 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                            config.hoverStyle === opt.id
                              ? 'border-[#713b27] bg-[#f5ebdd] text-[#39251d]'
                              : 'border-[#e9e1d7] text-[#776d63] hover:bg-[#f5ebdd]/40'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#e9e1d7] space-y-3">
                    <label className="flex items-center justify-between cursor-pointer">
                      <span className="text-xs font-medium text-[#39251d]">
                        Efek Paralaks Foto Hero
                      </span>
                      <input
                        type="checkbox"
                        checked={config.parallaxEnabled}
                        onChange={(e) =>
                          onChangeConfig({ ...config, parallaxEnabled: e.target.checked })
                        }
                        className="h-4 w-4 accent-[#713b27]"
                      />
                    </label>

                    <label className="flex items-center justify-between cursor-pointer">
                      <span className="text-xs font-medium text-[#39251d]">
                        Animasi Stempel &ldquo;RASA ASLI MINANG&rdquo;
                      </span>
                      <input
                        type="checkbox"
                        checked={config.stampFloatEnabled}
                        onChange={(e) =>
                          onChangeConfig({ ...config, stampFloatEnabled: e.target.checked })
                        }
                        className="h-4 w-4 accent-[#713b27]"
                      />
                    </label>

                    <label className="flex items-center justify-between cursor-pointer">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#39251d]">
                        <Eye className="w-3.5 h-3.5 text-[#776d63]" aria-hidden="true" />
                        <span>Tampilkan Label Timing pada Halaman</span>
                      </span>
                      <input
                        type="checkbox"
                        checked={config.showInspectorOverlay}
                        onChange={(e) =>
                          onChangeConfig({
                            ...config,
                            showInspectorOverlay: e.target.checked,
                          })
                        }
                        className="h-4 w-4 accent-[#713b27]"
                      />
                    </label>
                  </div>
                </>
              ) : (
                <div className="space-y-4">
                  <p className="text-xs text-[#776d63] leading-relaxed">
                    Salin bagian CSS ke baris paling bawah{' '}
                    <code className="font-mono text-[#39251d]">assets/css/style.css</code> dan
                    bagian JavaScript ke baris paling bawah{' '}
                    <code className="font-mono text-[#39251d]">assets/js/script.js</code> agar
                    tampilan lokal Anda memiliki animasi persis seperti simulasi ini.
                  </p>

                  <div className="relative">
                    <div className="flex items-center justify-between bg-[#39251d] text-[#f5ebdd] px-3.5 py-2 rounded-t-lg text-xs">
                      <span className="font-mono">style.css + script.js</span>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#d99a45] hover:text-white transition-colors cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Salin Kode</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="p-3.5 bg-[#28231f] text-[#f5ebdd] text-[11px] font-mono leading-relaxed rounded-b-lg overflow-x-auto max-h-[420px]">
                      <code>{phpSnippet}</code>
                    </pre>
                  </div>
                </div>
              )}
            </div>

            <div className="px-6 py-4 border-t border-[#e9e1d7] bg-[#f5ebdd]/60 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={onReplay}
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-[#713b27] hover:bg-[#39251d] text-white text-xs font-semibold rounded transition-colors whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Simulasikan Ulang</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="py-2.5 px-4 border border-[#d9c5ab] bg-white hover:bg-[#f5ebdd] text-[#39251d] text-xs font-semibold rounded transition-colors whitespace-nowrap cursor-pointer"
              >
                Selesai
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
