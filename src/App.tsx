import { useState } from 'react';
import Icon from '@/components/ui/icon';

const LOBBY_BG = 'https://cdn.ezst.app/projects/b083f04b-27dd-441d-b994-aba646774f1d/files/05622429-1152-40d8-9461-f1075a6e0c3a.jpg';
const SOLDIER_IMG = 'https://cdn.ezst.app/projects/b083f04b-27dd-441d-b994-aba646774f1d/files/080890d5-bebe-4e1c-a544-494ee7992889.jpg';
const WEAPON_IMG = 'https://cdn.ezst.app/projects/b083f04b-27dd-441d-b994-aba646774f1d/files/f611de8f-1453-4d33-886e-65a05bcd1f3f.jpg';

type Screen = 'lobby' | 'battlepass' | 'shop' | 'gameplay' | 'loadout' | 'stats';

const BATTLE_PASS_TIERS = Array.from({ length: 10 }, (_, i) => ({
  tier: i + 1,
  reward: ['XP Boost', 'Operator Skin', 'Weapon Blueprint', 'Loading Screen', 'Emblem', 'Spray', 'Epic Bundle', 'Legendary Skin', 'Vehicle Skin', 'Season Reward'][i],
  rarity: ['uncommon', 'rare', 'epic', 'uncommon', 'rare', 'uncommon', 'epic', 'legendary', 'rare', 'legendary'][i] as string,
  unlocked: i < 5,
  claimed: i < 3,
}));

const SHOP_ITEMS = [
  { id: 1, name: 'Shadow Reaper', type: 'Operator', price: 2400, rarity: 'legendary', img: SOLDIER_IMG },
  { id: 2, name: 'Void Striker', type: 'Weapon Blueprint', price: 1600, rarity: 'epic', img: WEAPON_IMG },
  { id: 3, name: 'Neon Ghost', type: 'Operator', price: 1200, rarity: 'rare', img: SOLDIER_IMG },
  { id: 4, name: 'Phantom AR', type: 'Weapon Blueprint', price: 800, rarity: 'uncommon', img: WEAPON_IMG },
  { id: 5, name: 'Dark Matter', type: 'Bundle', price: 3800, rarity: 'legendary', img: SOLDIER_IMG },
  { id: 6, name: 'Storm Rider', type: 'Operator', price: 1000, rarity: 'rare', img: SOLDIER_IMG },
];

const STATS_DATA = {
  kd: '3.87', wins: '247', matches: '1,284', kills: '4,971',
  topTen: '68%', accuracy: '41.2%', headshots: '23.8%',
  damage: '312,840', winRate: '19.2%', avgPlacement: '4.1',
  longestKill: '847m', playTime: '892h',
};

const LOADOUT_SLOTS = [
  { slot: 'Primary', weapon: 'M4A1 Phantom', attachments: ['Monolithic Suppressor', 'PEQ-15 Laser', 'Holographic Sight', 'Commando Grip', 'Drone Corp'], img: WEAPON_IMG },
  { slot: 'Secondary', weapon: 'Desert Eagle X', attachments: ['Muzzle Brake', 'Stippled Tape', 'Laser Sight', '9 Round Mags', 'None'], img: WEAPON_IMG },
];

const PERKS = ['Ghost', 'Hardline', 'Spotter', 'Tracker', 'Scavenger', 'Tune Up'];
const EQUIPMENT = ['Semtex', 'Flash Grenade', 'Heartbeat Sensor', 'Stun Grenade'];

function NavBar({ active, setScreen }: { active: Screen; setScreen: (s: Screen) => void }) {
  const tabs: { id: Screen; label: string; icon: string }[] = [
    { id: 'lobby', label: 'Lobby', icon: 'Home' },
    { id: 'battlepass', label: 'Battle Pass', icon: 'Star' },
    { id: 'shop', label: 'Shop', icon: 'ShoppingBag' },
    { id: 'gameplay', label: 'Play', icon: 'Crosshair' },
    { id: 'loadout', label: 'Loadout', icon: 'Shield' },
    { id: 'stats', label: 'Stats', icon: 'BarChart2' },
  ];

  return (
    <div className="fixed top-0 left-0 right-0 z-50 glass-panel-bright border-b border-amber/20">
      <div className="flex items-center justify-between px-6 py-0 h-14">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-amber flex items-center justify-center clip-corner-sm">
            <span className="text-black font-orbitron font-black text-xs">WE</span>
          </div>
          <span className="font-orbitron font-black text-amber tracking-widest text-sm animate-flicker">WARZONE ELITE</span>
        </div>

        <div className="flex items-center gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setScreen(tab.id)}
              className={`nav-tab flex items-center gap-1.5 px-4 py-4 text-xs font-rajdhani font-semibold tracking-wider uppercase transition-colors ${active === tab.id ? 'active text-amber' : 'text-white/50 hover:text-white/80'}`}
            >
              <Icon name={tab.icon} size={14} />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-5 h-5 rounded-full bg-amber/20 flex items-center justify-center">
              <Icon name="Zap" size={10} className="text-amber" />
            </div>
            <span className="font-orbitron text-amber text-xs font-bold">8,450</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full overflow-hidden border border-amber/40">
              <img src={SOLDIER_IMG} alt="Player" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="font-rajdhani font-bold text-white text-xs leading-none">SHADOW_WOLF</div>
              <div className="font-inter text-amber/70 text-[10px]">LVL 142</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LobbyScreen({ setScreen }: { setScreen: (s: Screen) => void }) {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      <img src={LOBBY_BG} alt="Lobby" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
      <div className="scanline absolute inset-0" />

      <div className="relative z-10 h-full flex flex-col justify-center pt-14 px-16">
        <div className="max-w-lg animate-fade-in-up">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-px w-8 bg-amber" />
            <span className="font-inter text-amber/80 text-xs tracking-[0.3em] uppercase">Season 7 — Phantom Protocol</span>
          </div>
          <h1 className="font-orbitron font-black text-7xl text-white leading-none mb-2 glow-text">
            WARZONE<br /><span className="text-amber">ELITE</span>
          </h1>
          <p className="font-rajdhani text-white/60 text-lg mb-10 tracking-wide">100 players. One survivor. Infinite glory.</p>

          <div className="flex flex-col gap-3 w-64">
            <button onClick={() => setScreen('gameplay')} className="btn-primary h-14 clip-corner text-sm">PLAY NOW</button>
            <button onClick={() => setScreen('loadout')} className="btn-secondary h-12 clip-corner-sm text-xs">CUSTOMIZE LOADOUT</button>
          </div>
        </div>

        <div className="absolute bottom-8 right-16 flex gap-4">
          {[{ label: 'Players Online', value: '284,191' }, { label: 'Active Matches', value: '18,440' }, { label: "Today's Kills", value: '12.4M' }].map((stat) => (
            <div key={stat.label} className="glass-panel clip-corner-sm px-5 py-3 text-right">
              <div className="font-orbitron text-amber font-bold text-lg">{stat.value}</div>
              <div className="font-inter text-white/40 text-[11px] uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="absolute bottom-8 left-16 glass-panel clip-corner px-5 py-4 flex items-center gap-4">
          <div className="relative">
            <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-amber animate-pulse-amber">
              <img src={SOLDIER_IMG} alt="Player" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-1 -right-1 bg-amber text-black font-orbitron font-black text-[9px] px-1 rounded">142</div>
          </div>
          <div>
            <div className="font-orbitron font-bold text-white tracking-wider">SHADOW_WOLF</div>
            <div className="font-inter text-white/50 text-xs">K/D 3.87 · Top 5: 42%</div>
            <div className="mt-2 flex items-center gap-1">
              <div className="h-1.5 w-32 bg-white/10 rounded-full overflow-hidden progress-bar">
                <div className="h-full bg-amber rounded-full" style={{ width: '73%' }} />
              </div>
              <span className="font-inter text-amber text-[10px]">73%</span>
            </div>
            <div className="font-inter text-white/30 text-[10px]">14,200 / 19,500 XP to Prestige</div>
          </div>
        </div>

        <div className="absolute right-0 top-14 bottom-0 flex items-end">
          <img src={SOLDIER_IMG} alt="Soldier" className="h-[90%] object-contain object-bottom opacity-80 mix-blend-luminosity" />
        </div>
      </div>
    </div>
  );
}

function BattlePassScreen() {
  const [selected, setSelected] = useState<number | null>(null);
  const currentTier = 5;
  const xpProgress = 62;

  return (
    <div className="h-screen pt-14 overflow-hidden flex flex-col" style={{ background: 'linear-gradient(135deg, #080808 0%, #0f0a00 100%)' }}>
      <div className="px-8 py-5 flex items-center justify-between border-b border-amber/10">
        <div>
          <h2 className="font-orbitron font-black text-2xl text-amber tracking-wider">BATTLE PASS</h2>
          <p className="font-rajdhani text-white/50 text-sm">Season 7 — Phantom Protocol · 47 days remaining</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="glass-panel clip-corner px-6 py-3 text-center">
            <div className="font-orbitron text-amber font-bold">Tier {currentTier}</div>
            <div className="font-inter text-white/40 text-xs">Current</div>
          </div>
          <button className="btn-primary h-10 px-6 clip-corner-sm text-xs">UPGRADE PASS</button>
        </div>
      </div>

      <div className="px-8 py-4">
        <div className="flex items-center justify-between mb-2">
          <span className="font-rajdhani text-white/60 text-sm">Season XP Progress</span>
          <span className="font-orbitron text-amber text-sm font-bold">{xpProgress}%</span>
        </div>
        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden progress-bar">
          <div className="h-full bg-gradient-to-r from-amber-500 to-amber-300 rounded-full" style={{ width: `${xpProgress}%` }} />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-8 pb-8">
        <div className="grid grid-cols-5 gap-4 mb-6">
          {BATTLE_PASS_TIERS.map((tier) => (
            <div
              key={tier.tier}
              onClick={() => setSelected(tier.tier)}
              className={`card-hover cursor-pointer clip-corner border-2 overflow-hidden p-4 relative transition-all ${
                tier.rarity === 'legendary' ? 'rarity-legendary bg-rarity-legendary' :
                tier.rarity === 'epic' ? 'rarity-epic bg-rarity-epic' :
                tier.rarity === 'rare' ? 'rarity-rare bg-rarity-rare' : 'rarity-uncommon bg-rarity-uncommon'
              } ${!tier.unlocked ? 'opacity-40 grayscale' : ''} ${selected === tier.tier ? 'ring-2 ring-amber/60' : ''}`}
            >
              <div className="absolute top-2 left-2 font-orbitron text-[10px] text-white/40 font-bold">{String(tier.tier).padStart(2, '0')}</div>
              {tier.claimed && (
                <div className="absolute top-2 right-2 w-4 h-4 bg-amber rounded-full flex items-center justify-center">
                  <Icon name="Check" size={10} className="text-black" />
                </div>
              )}
              <div className="mt-6 mb-3 h-16 flex items-center justify-center">
                {(tier.rarity === 'legendary' || tier.rarity === 'epic') ? (
                  <img src={tier.tier % 2 === 0 ? WEAPON_IMG : SOLDIER_IMG} alt="" className="h-full object-contain" />
                ) : (
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                    <Icon name="Gift" size={20} className="text-white/60" />
                  </div>
                )}
              </div>
              <div className="font-rajdhani font-bold text-white text-sm text-center leading-tight">{tier.reward}</div>
              <div className={`font-inter text-[10px] text-center mt-1 capitalize ${
                tier.rarity === 'legendary' ? 'text-amber' :
                tier.rarity === 'epic' ? 'text-purple-400' :
                tier.rarity === 'rare' ? 'text-blue-400' : 'text-green-400'
              }`}>{tier.rarity}</div>
            </div>
          ))}
        </div>

        <div className="glass-panel border border-amber/10 p-6 clip-corner">
          <h3 className="font-orbitron text-amber font-bold text-sm mb-4 tracking-wider">PREMIUM REWARDS INCLUDED</h3>
          <div className="grid grid-cols-3 gap-4">
            {['Legendary Operator Bundle', 'Exclusive Vehicle Skin', 'Season 7 Weapon Blueprint'].map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-white/5 rounded border border-white/5">
                <Icon name="Trophy" size={18} className="text-amber flex-shrink-0" />
                <span className="font-rajdhani text-white/80 text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ShopScreen() {
  const [cart, setCart] = useState<number[]>([]);
  const toggle = (id: number) => setCart(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  return (
    <div className="h-screen pt-14 overflow-hidden flex flex-col" style={{ background: 'linear-gradient(135deg, #080808 0%, #000d1a 100%)' }}>
      <div className="px-8 py-5 flex items-center justify-between border-b border-amber/10">
        <div>
          <h2 className="font-orbitron font-black text-2xl text-amber tracking-wider">ITEM SHOP</h2>
          <p className="font-rajdhani text-white/50 text-sm">Daily rotation refreshes in 07:22:14</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="glass-panel px-4 py-2 flex items-center gap-2">
            <Icon name="Zap" size={14} className="text-amber" />
            <span className="font-orbitron text-amber font-bold">8,450 CP</span>
          </div>
          {cart.length > 0 && (
            <button className="btn-primary h-10 px-6 clip-corner-sm text-xs">PURCHASE ({cart.length})</button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-8 py-6">
        <div className="grid grid-cols-3 gap-5">
          {SHOP_ITEMS.map((item) => (
            <div
              key={item.id}
              onClick={() => toggle(item.id)}
              className={`card-hover cursor-pointer clip-corner border-2 overflow-hidden transition-all ${
                item.rarity === 'legendary' ? 'rarity-legendary bg-rarity-legendary' :
                item.rarity === 'epic' ? 'rarity-epic bg-rarity-epic' :
                item.rarity === 'rare' ? 'rarity-rare bg-rarity-rare' : 'rarity-uncommon bg-rarity-uncommon'
              } ${cart.includes(item.id) ? 'ring-2 ring-amber/60 scale-[1.02]' : ''}`}
            >
              <div className="relative h-52 overflow-hidden bg-black/30">
                <img src={item.img} alt={item.name} className="w-full h-full object-cover opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className={`absolute top-3 left-3 px-2 py-0.5 text-[10px] font-orbitron font-bold uppercase tracking-wider ${
                  item.rarity === 'legendary' ? 'bg-amber text-black' :
                  item.rarity === 'epic' ? 'bg-purple-600 text-white' :
                  item.rarity === 'rare' ? 'bg-blue-600 text-white' : 'bg-green-600 text-white'
                }`}>{item.rarity}</div>
                {cart.includes(item.id) && (
                  <div className="absolute top-3 right-3 w-6 h-6 bg-amber rounded-full flex items-center justify-center">
                    <Icon name="Check" size={12} className="text-black" />
                  </div>
                )}
              </div>
              <div className="p-4">
                <div className="font-orbitron font-bold text-white text-base">{item.name}</div>
                <div className="font-inter text-white/40 text-xs mb-3">{item.type}</div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Icon name="Zap" size={13} className="text-amber" />
                    <span className="font-orbitron text-amber font-bold text-sm">{item.price.toLocaleString()}</span>
                  </div>
                  <button className="btn-primary text-[10px] px-3 py-1.5 clip-corner-sm">BUY</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function GameplayScreen({ setScreen }: { setScreen: (s: Screen) => void }) {
  const [finding, setFinding] = useState(false);
  const [mode, setMode] = useState('Battle Royale');
  const modes = ['Battle Royale', 'Ranked', 'Duo Clash', 'Tactical Ops', 'Blitz'];

  return (
    <div className="relative h-screen overflow-hidden" style={{ background: '#050505' }}>
      <img src={LOBBY_BG} alt="" className="absolute inset-0 w-full h-full object-cover opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/40" />

      <div className="relative z-10 h-full pt-14 flex flex-col items-center justify-center">
        <div className="text-center mb-12 animate-fade-in-up">
          <div className="font-inter text-amber/60 text-xs tracking-[0.4em] uppercase mb-3">Select Mode</div>
          <h2 className="font-orbitron font-black text-4xl text-white mb-2">DEPLOY</h2>
        </div>

        <div className="flex gap-3 mb-12">
          {modes.map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`clip-corner-sm px-6 py-3 font-rajdhani font-bold text-sm tracking-wider uppercase transition-all ${mode === m ? 'bg-amber text-black' : 'btn-secondary'}`}
            >
              {m}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-6 mb-12 w-full max-w-2xl px-8">
          {[{ icon: 'Users', label: '100 Players', sub: 'Per match' }, { icon: 'Map', label: 'Phantom Isle', sub: 'Current map' }, { icon: 'Clock', label: '~25 min', sub: 'Match duration' }].map((info) => (
            <div key={info.label} className="glass-panel clip-corner p-4 text-center">
              <Icon name={info.icon} size={24} className="text-amber mx-auto mb-2" />
              <div className="font-rajdhani font-bold text-white">{info.label}</div>
              <div className="font-inter text-white/40 text-xs">{info.sub}</div>
            </div>
          ))}
        </div>

        {!finding ? (
          <button onClick={() => setFinding(true)} className="btn-primary h-16 w-64 clip-corner text-base animate-pulse-amber">
            FIND MATCH
          </button>
        ) : (
          <div className="text-center">
            <div className="glass-panel-bright clip-corner px-16 py-6 mb-4 glow-amber">
              <div className="font-orbitron text-amber font-bold text-lg mb-1 animate-pulse">SEARCHING...</div>
              <div className="font-inter text-white/50 text-sm">Finding players · 00:08</div>
              <div className="mt-4 h-1 w-48 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-amber rounded-full w-full" />
              </div>
            </div>
            <button onClick={() => setFinding(false)} className="btn-secondary text-xs px-6 py-2">CANCEL</button>
          </div>
        )}
      </div>
    </div>
  );
}

function LoadoutScreen() {
  const [activeSlot, setActiveSlot] = useState(0);
  const [activePerks, setActivePerks] = useState(['Ghost', 'Spotter']);
  const [activeEquip, setActiveEquip] = useState(['Semtex', 'Flash Grenade']);

  const togglePerk = (p: string) => setActivePerks(prev => prev.includes(p) ? prev.filter(x => x !== p) : prev.length < 3 ? [...prev, p] : prev);

  return (
    <div className="h-screen pt-14 overflow-hidden" style={{ background: 'linear-gradient(135deg, #060606 0%, #0a0800 100%)' }}>
      <div className="px-8 py-5 border-b border-amber/10 flex items-center justify-between">
        <div>
          <h2 className="font-orbitron font-black text-2xl text-amber tracking-wider">LOADOUT</h2>
          <p className="font-rajdhani text-white/50 text-sm">Custom Class 1 — Shadow Operator</p>
        </div>
        <button className="btn-primary h-10 px-6 clip-corner-sm text-xs">SAVE CLASS</button>
      </div>

      <div className="flex h-[calc(100%-7rem)]">
        <div className="w-64 border-r border-amber/10 p-6 overflow-y-auto">
          <div className="font-inter text-white/40 text-[10px] tracking-[0.3em] uppercase mb-4">Weapons</div>
          {LOADOUT_SLOTS.map((slot, i) => (
            <div key={slot.slot} onClick={() => setActiveSlot(i)} className={`card-hover cursor-pointer mb-3 p-3 clip-corner-sm border ${activeSlot === i ? 'border-amber/50 bg-amber/5' : 'border-white/5'}`}>
              <div className="font-inter text-white/40 text-[10px] uppercase mb-1">{slot.slot}</div>
              <div className="font-rajdhani font-bold text-white text-sm">{slot.weapon}</div>
              <div className="h-12 flex items-center">
                <img src={slot.img} alt="" className="h-full object-contain opacity-60" />
              </div>
            </div>
          ))}

          <div className="font-inter text-white/40 text-[10px] tracking-[0.3em] uppercase mb-4 mt-6">Perks</div>
          <div className="flex flex-wrap gap-2">
            {PERKS.map((p) => (
              <button key={p} onClick={() => togglePerk(p)} className={`text-[11px] font-rajdhani font-semibold px-2.5 py-1 clip-corner-sm border transition-all ${activePerks.includes(p) ? 'border-amber/50 bg-amber/10 text-amber' : 'border-white/10 text-white/40 hover:border-white/25'}`}>{p}</button>
            ))}
          </div>

          <div className="font-inter text-white/40 text-[10px] tracking-[0.3em] uppercase mb-4 mt-6">Equipment</div>
          <div className="flex flex-wrap gap-2">
            {EQUIPMENT.map((e) => (
              <button key={e} onClick={() => setActiveEquip(prev => prev.includes(e) ? prev.filter(x => x !== e) : prev.length < 2 ? [...prev, e] : prev)} className={`text-[11px] font-rajdhani font-semibold px-2.5 py-1 clip-corner-sm border transition-all ${activeEquip.includes(e) ? 'border-amber/50 bg-amber/10 text-amber' : 'border-white/10 text-white/40 hover:border-white/25'}`}>{e}</button>
            ))}
          </div>
        </div>

        <div className="flex-1 p-8 overflow-y-auto">
          <div className="max-w-2xl">
            <div className="glass-panel clip-corner p-6 mb-6">
              <div className="flex items-center gap-6">
                <div className="h-32 flex items-center">
                  <img src={LOADOUT_SLOTS[activeSlot].img} alt="" className="h-full object-contain" />
                </div>
                <div className="flex-1">
                  <div className="font-inter text-amber/60 text-[10px] tracking-wider uppercase mb-1">{LOADOUT_SLOTS[activeSlot].slot} · Assault Rifle</div>
                  <div className="font-orbitron font-black text-white text-xl mb-4">{LOADOUT_SLOTS[activeSlot].weapon}</div>
                  {[{ label: 'Damage', val: 78 }, { label: 'Range', val: 65 }, { label: 'Fire Rate', val: 90 }, { label: 'Accuracy', val: 72 }, { label: 'Control', val: 58 }].map((stat) => (
                    <div key={stat.label} className="flex items-center gap-3 mb-2">
                      <div className="font-inter text-white/40 text-[11px] w-16">{stat.label}</div>
                      <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-amber rounded-full" style={{ width: `${stat.val}%` }} />
                      </div>
                      <div className="font-orbitron text-amber text-[11px] w-6 text-right">{stat.val}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="font-inter text-white/40 text-[10px] tracking-[0.3em] uppercase mb-4">Attachments</div>
            <div className="grid grid-cols-1 gap-3">
              {['Muzzle', 'Laser', 'Optic', 'Stock', 'Underbarrel'].map((slot, i) => (
                <div key={slot} className="glass-panel p-3 clip-corner-sm flex items-center justify-between">
                  <div className="font-inter text-white/40 text-xs">{slot}</div>
                  <div className="font-rajdhani font-semibold text-white text-sm">{LOADOUT_SLOTS[activeSlot].attachments[i]}</div>
                  <button className="text-amber/60 hover:text-amber"><Icon name="ChevronRight" size={14} /></button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="w-56 border-l border-amber/10 p-6 overflow-y-auto">
          <div className="font-inter text-white/40 text-[10px] tracking-[0.3em] uppercase mb-4">Operator</div>
          <div className="glass-panel clip-corner overflow-hidden mb-4">
            <img src={SOLDIER_IMG} alt="" className="w-full h-36 object-cover opacity-80" />
            <div className="p-3">
              <div className="font-rajdhani font-bold text-white">Shadow Reaper</div>
              <div className="font-inter text-amber text-[10px]">Legendary Operator</div>
            </div>
          </div>

          <div className="font-inter text-white/40 text-[10px] tracking-[0.3em] uppercase mb-3">Active Perks</div>
          {activePerks.map((p) => (
            <div key={p} className="flex items-center gap-2 mb-2 glass-panel p-2 clip-corner-sm">
              <div className="w-4 h-4 bg-amber/20 rounded flex items-center justify-center">
                <Icon name="Zap" size={9} className="text-amber" />
              </div>
              <span className="font-rajdhani text-white text-sm">{p}</span>
            </div>
          ))}

          <div className="font-inter text-white/40 text-[10px] tracking-[0.3em] uppercase mb-3 mt-4">Equipment</div>
          {activeEquip.map((e) => (
            <div key={e} className="flex items-center gap-2 mb-2 glass-panel p-2 clip-corner-sm">
              <div className="w-4 h-4 bg-red-900/30 rounded flex items-center justify-center">
                <Icon name="Target" size={9} className="text-red-400" />
              </div>
              <span className="font-rajdhani text-white text-sm">{e}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatsScreen() {
  return (
    <div className="h-screen pt-14 overflow-hidden flex flex-col" style={{ background: 'linear-gradient(135deg, #060606 0%, #000a06 100%)' }}>
      <div className="px-8 py-5 border-b border-amber/10 flex items-center justify-between">
        <div>
          <h2 className="font-orbitron font-black text-2xl text-amber tracking-wider">STATISTICS</h2>
          <p className="font-rajdhani text-white/50 text-sm">SHADOW_WOLF · All Time Performance</p>
        </div>
        <div className="flex gap-2">
          {['All Time', 'Season 7', 'Weekly'].map((p) => (
            <button key={p} className={`text-xs font-rajdhani font-semibold px-4 py-2 clip-corner-sm border ${p === 'All Time' ? 'border-amber/50 text-amber bg-amber/10' : 'border-white/10 text-white/40'}`}>{p}</button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-8 py-6">
        <div className="grid grid-cols-4 gap-4 mb-6">
          {[
            { label: 'K/D Ratio', value: STATS_DATA.kd, icon: 'Crosshair', accent: true },
            { label: 'Total Wins', value: STATS_DATA.wins, icon: 'Trophy', accent: false },
            { label: 'Total Matches', value: STATS_DATA.matches, icon: 'Gamepad2', accent: false },
            { label: 'Total Kills', value: STATS_DATA.kills, icon: 'Target', accent: false },
          ].map((s) => (
            <div key={s.label} className={`glass-panel clip-corner p-5 border ${s.accent ? 'glow-amber border-amber/30' : 'border-white/5'}`}>
              <Icon name={s.icon} size={20} className={`${s.accent ? 'text-amber' : 'text-white/30'} mb-3`} />
              <div className={`font-orbitron font-black text-3xl mb-1 ${s.accent ? 'text-amber glow-text' : 'text-white'}`}>{s.value}</div>
              <div className="font-inter text-white/40 text-xs uppercase tracking-wider">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-5">
          <div className="col-span-2 glass-panel clip-corner p-6">
            <h3 className="font-orbitron text-amber font-bold text-sm mb-6 tracking-wider">PERFORMANCE BREAKDOWN</h3>
            <div className="grid grid-cols-2 gap-x-10 gap-y-5">
              {[
                { label: 'Win Rate', value: STATS_DATA.winRate, bar: 19 },
                { label: 'Top 10 Rate', value: STATS_DATA.topTen, bar: 68 },
                { label: 'Shot Accuracy', value: STATS_DATA.accuracy, bar: 41 },
                { label: 'Headshot Rate', value: STATS_DATA.headshots, bar: 24 },
                { label: 'Avg Placement', value: STATS_DATA.avgPlacement, bar: 80 },
                { label: 'Longest Kill', value: STATS_DATA.longestKill, bar: 85 },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="flex justify-between mb-2">
                    <span className="font-inter text-white/50 text-xs">{stat.label}</span>
                    <span className="font-orbitron text-white text-xs font-bold">{stat.value}</span>
                  </div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden progress-bar">
                    <div className="h-full bg-amber rounded-full" style={{ width: `${stat.bar}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div className="glass-panel clip-corner p-5 flex-1">
              <h3 className="font-orbitron text-amber font-bold text-xs mb-4 tracking-wider">QUICK STATS</h3>
              {[{ label: 'Total Damage', value: STATS_DATA.damage }, { label: 'Play Time', value: STATS_DATA.playTime }, { label: 'Longest Kill', value: STATS_DATA.longestKill }].map((s) => (
                <div key={s.label} className="flex justify-between py-2 border-b border-white/5 last:border-0">
                  <span className="font-inter text-white/40 text-xs">{s.label}</span>
                  <span className="font-rajdhani font-bold text-white text-sm">{s.value}</span>
                </div>
              ))}
            </div>

            <div className="glass-panel clip-corner p-5">
              <h3 className="font-orbitron text-amber font-bold text-xs mb-4 tracking-wider">PLAYER CARD</h3>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-amber/40">
                  <img src={SOLDIER_IMG} alt="" className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="font-orbitron font-bold text-white text-sm">SHADOW_WOLF</div>
                  <div className="font-inter text-amber text-xs">Level 142</div>
                </div>
              </div>
              <div className="flex gap-2 flex-wrap">
                {['Top 1%', 'Veteran', 'Sharpshooter'].map((badge) => (
                  <div key={badge} className="text-[9px] font-orbitron bg-amber/10 text-amber px-2 py-1 clip-corner-sm border border-amber/20">{badge}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('lobby');

  return (
    <div className="w-screen h-screen overflow-hidden bg-black">
      <NavBar active={screen} setScreen={setScreen} />
      <div key={screen} className="animate-fade-in-up">
        {screen === 'lobby' && <LobbyScreen setScreen={setScreen} />}
        {screen === 'battlepass' && <BattlePassScreen />}
        {screen === 'shop' && <ShopScreen />}
        {screen === 'gameplay' && <GameplayScreen setScreen={setScreen} />}
        {screen === 'loadout' && <LoadoutScreen />}
        {screen === 'stats' && <StatsScreen />}
      </div>
    </div>
  );
}
