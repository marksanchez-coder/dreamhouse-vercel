import { atom, useAtom } from 'jotai';
import { useEffect, useState } from 'react';
import Logo from '../brand/Logo';
import ConnectButton from '../wallet/ConnectButton';
import { useWallet } from '../../context/WalletContext';
import { scenes } from './Experience';

export const slideAtom = atom(0);

export const Overlay = () => {
  const [slide, setSlide] = useAtom(slideAtom);
  const [displaySlide, setDisplaySlide] = useState(slide);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    setVisible(false);
    const timer = setTimeout(() => {
      setDisplaySlide(slide);
      setVisible(true);
    }, 2600);
    return () => clearTimeout(timer);
  }, [slide, setSlide]);

  const scene = scenes[displaySlide];
  const { connected } = useWallet();

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-10 flex flex-col justify-between text-white transition-opacity duration-1000 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="pointer-events-auto mx-auto mt-6">
        <Logo size="sm" />
      </div>

      <div className="bg-gradient-to-t from-ink-950 via-ink-950/90 to-transparent px-5 pb-10 pt-24">
        <div className="glass-strong mx-auto max-w-xl p-6 text-center sm:p-8">
          <h1 className="font-display text-2xl font-semibold tracking-tightest sm:text-4xl">
            {scene.name}
          </h1>
          <p className="mt-2 text-sm text-ink-400">{scene.description}</p>

          <div className="mt-6 flex items-center justify-center gap-10 sm:gap-14">
            {[
              { label: 'Total return', value: `${scene.targetProfitability}%` },
              { label: 'ROI', value: `${scene.roi}%` },
              { label: 'Valuation', value: scene.valuation.toLocaleString() },
            ].map((metric) => (
              <div key={metric.label}>
                <p className="font-display text-lg font-semibold text-cyan sm:text-2xl">
                  {metric.value}
                </p>
                <p className="mt-0.5 text-[10px] uppercase tracking-wider text-ink-500">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>

          <div className="pointer-events-auto mx-auto mt-7 w-full max-w-sm">
            {connected ? (
              <button type="button" className="btn w-full" disabled>
                Invest (coming soon)
              </button>
            ) : (
              <ConnectButton
                variant="primary"
                label="Connect to invest"
                goToDashboard
                className="w-full"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
