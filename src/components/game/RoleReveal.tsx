'use client';

import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useGame } from '@/hooks/useGame';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Role } from '@/types';

const roleConfig: Record<Role, { icon: string; color: string; bgColor: string; borderColor: string }> = {
  citizen: {
    icon: '🏘️',
    color: 'text-blue-400',
    bgColor: 'bg-blue-900/20',
    borderColor: 'border-blue-700/40',
  },
  mafia: {
    icon: '🔪',
    color: 'text-red-400',
    bgColor: 'bg-red-900/20',
    borderColor: 'border-red-700/40',
  },
  doctor: {
    icon: '💊',
    color: 'text-green-400',
    bgColor: 'bg-green-900/20',
    borderColor: 'border-green-700/40',
  },
  inspector: {
    icon: '🔍',
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-900/20',
    borderColor: 'border-yellow-700/40',
  },
};

export function RoleReveal() {
  const { t } = useLanguage();
  const { myRole, mafiaTeam, room, myId, acknowledgeRole } = useGame();
  const [acknowledged, setAcknowledged] = useState(false);

  if (!myRole) return null;

  const config = roleConfig[myRole];

  const me = room?.players.find(p => p.id === myId);
  const acknowledgedCount = room?.players.filter(p => p.hasSubmittedNightAction === false && p.isConnected).length ?? 0;

  const handleReady = () => {
    setAcknowledged(true);
    acknowledgeRole();
  };

  return (
    <div className="max-w-md mx-auto animate-fade-in">
      {/* Header */}
      <div className="text-center mb-8">
        <p className="text-game-muted text-sm uppercase tracking-widest mb-2">{t('roleReveal.title')}</p>
        <p className="text-gray-400">{t('roleReveal.yourRole')}</p>
      </div>

      {/* Role card */}
      <div className={`rounded-2xl border-2 p-8 text-center mb-6 animate-role-reveal ${config.bgColor} ${config.borderColor}`}>
        <div className="text-7xl mb-4 animate-float">{config.icon}</div>
        <h1 className={`text-4xl font-black mb-3 ${config.color}`}>
          {t(`role.${myRole}` as Parameters<typeof t>[0])}
        </h1>
        <p className="text-gray-400 text-sm leading-relaxed">
          {t(`role.${myRole}.desc` as Parameters<typeof t>[0])}
        </p>
      </div>

      {/* Role advice */}
      <Card className="mb-4 bg-game-surface/50">
        <p className="text-gray-300 text-sm italic text-center">
          {t(`roleReveal.${myRole}Advice` as Parameters<typeof t>[0])}
        </p>
      </Card>

      {/* Mafia team (only for mafia) */}
      {myRole === 'mafia' && mafiaTeam && mafiaTeam.length > 1 && (
        <Card className="mb-6 border-red-800/40 bg-red-950/20" glow="red">
          <h3 className="font-semibold text-red-400 mb-3 text-sm">
            {t('roleReveal.mafiaTeam')}
          </h3>
          <div className="flex flex-col gap-2">
            {mafiaTeam.map(member => (
              <div key={member.id} className="flex items-center gap-2 text-sm">
                <span className="text-red-500">🔪</span>
                <span className={member.id === myId ? 'text-game-gold font-semibold' : 'text-gray-300'}>
                  {member.name}
                  {member.id === myId && ` (${t('roleReveal.youAre')})`}
                </span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Keep secret reminder */}
      <p className="text-center text-game-muted text-xs mb-6">{t('roleReveal.keepSecret')}</p>

      {/* Action */}
      {!acknowledged ? (
        <Button variant="gold" size="lg" className="w-full" onClick={handleReady}>
          {t('roleReveal.ready')}
        </Button>
      ) : (
        <Card className="text-center py-4">
          <div className="flex items-center justify-center gap-2 text-game-muted">
            <span className="inline-block w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm">{t('roleReveal.waitingForOthers')}</span>
          </div>
        </Card>
      )}
    </div>
  );
}
