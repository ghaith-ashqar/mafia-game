'use client';

import { useState, FormEvent } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useGameContext } from '@/contexts/GameContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';

type View = 'home' | 'create' | 'join';

export default function HomePage() {
  const { t } = useLanguage();
  const { createRoom, joinRoom, connectionState, error, clearError } = useGameContext();
  const [view, setView] = useState<View>('home');

  // Create form state
  const [createName, setCreateName] = useState('');

  // Join form state
  const [joinName, setJoinName] = useState('');
  const [joinCode, setJoinCode] = useState('');

  const isLoading = connectionState === 'connecting';

  const handleCreate = (e: FormEvent) => {
    e.preventDefault();
    if (!createName.trim()) return;
    createRoom(createName.trim());
  };

  const handleJoin = (e: FormEvent) => {
    e.preventDefault();
    if (!joinName.trim() || !joinCode.trim()) return;
    joinRoom(joinCode.trim().toUpperCase(), joinName.trim());
  };

  const goBack = () => {
    setView('home');
    clearError();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-8rem)]">
      {view === 'home' && (
        <div className="w-full max-w-sm animate-fade-in">
          {/* Logo / title */}
          <div className="text-center mb-12">
            <div className="relative inline-block">
              <h1 className="text-7xl font-black tracking-tight text-white mb-2 animate-glow-gold" style={{ WebkitTextStroke: '1px rgba(212,175,55,0.3)' }}>
                {t('home.title')}
              </h1>
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-24 h-0.5 bg-gradient-to-r from-transparent via-game-gold to-transparent" />
            </div>
            <p className="text-game-muted mt-4 text-sm tracking-widest uppercase">
              {t('home.subtitle')}
            </p>
          </div>

          {/* Decorative icons */}
          <div className="flex justify-center gap-8 mb-10 text-3xl opacity-40">
            <span>🔪</span>
            <span>🔍</span>
            <span>💊</span>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3">
            <Button
              variant="gold"
              size="lg"
              className="w-full text-base"
              onClick={() => { clearError(); setView('create'); }}
            >
              {t('home.create')}
            </Button>
            <Button
              variant="secondary"
              size="lg"
              className="w-full text-base"
              onClick={() => { clearError(); setView('join'); }}
            >
              {t('home.join')}
            </Button>
          </div>
        </div>
      )}

      {view === 'create' && (
        <div className="w-full max-w-sm animate-slide-up">
          <button
            onClick={goBack}
            className="flex items-center gap-1.5 text-game-muted hover:text-white text-sm mb-6 transition-colors"
          >
            ← {t('nav.back')}
          </button>

          <Card glow="gold" className="mb-4">
            <h2 className="text-xl font-bold text-white mb-1">{t('create.title')}</h2>
            <p className="text-game-muted text-sm mb-6">
              {t('app.tagline')}
            </p>

            {error && (
              <div className="mb-4 p-3 rounded-lg bg-red-950/40 border border-red-800/50 text-red-300 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleCreate} className="flex flex-col gap-4">
              <Input
                label={t('create.yourName')}
                placeholder={t('create.namePlaceholder')}
                value={createName}
                onChange={e => setCreateName(e.target.value)}
                maxLength={20}
                autoFocus
                autoComplete="off"
              />
              <Button
                type="submit"
                variant="gold"
                size="lg"
                className="w-full"
                disabled={!createName.trim()}
                loading={isLoading}
              >
                {isLoading ? t('create.creating') : t('create.button')}
              </Button>
            </form>
          </Card>
        </div>
      )}

      {view === 'join' && (
        <div className="w-full max-w-sm animate-slide-up">
          <button
            onClick={goBack}
            className="flex items-center gap-1.5 text-game-muted hover:text-white text-sm mb-6 transition-colors"
          >
            ← {t('nav.back')}
          </button>

          <Card glow="red" className="mb-4">
            <h2 className="text-xl font-bold text-white mb-1">{t('join.title')}</h2>
            <p className="text-game-muted text-sm mb-6">
              {t('app.tagline')}
            </p>

            {error && (
              <div className="mb-4 p-3 rounded-lg bg-red-950/40 border border-red-800/50 text-red-300 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleJoin} className="flex flex-col gap-4">
              <Input
                label={t('join.roomCode')}
                placeholder={t('join.codePlaceholder')}
                value={joinCode}
                onChange={e => setJoinCode(e.target.value.toUpperCase())}
                maxLength={6}
                autoFocus
                autoComplete="off"
                className="font-mono tracking-widest text-center text-lg uppercase"
              />
              <Input
                label={t('join.yourName')}
                placeholder={t('join.namePlaceholder')}
                value={joinName}
                onChange={e => setJoinName(e.target.value)}
                maxLength={20}
                autoComplete="off"
              />
              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                disabled={!joinName.trim() || joinCode.trim().length !== 6}
                loading={isLoading}
              >
                {isLoading ? t('join.joining') : t('join.button')}
              </Button>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}
