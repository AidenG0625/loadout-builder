import { useState, useEffect } from 'react'
import './App.css'


const SHEET_URL = "https://script.google.com/macros/s/AKfycbxt4eB8PHN5S07XojuoCfFXdxrWvggr4CYI-inpjiGcEPHoHi2fZFIoMCjlVmv1Exv6bA/exec"


const RARITY_COLORS = {
  Common:    { bg: '#a0a0a0', text: '#fff', border: '#888' },
  Uncommon:  { bg: '#4CAF50', text: '#fff', border: '#388E3C' },
  Rare:      { bg: '#2196F3', text: '#fff', border: '#1565C0' },
  Epic:      { bg: '#9C27B0', text: '#fff', border: '#6A1B9A' },
  Legendary: { bg: '#FF9800', text: '#fff', border: '#E65100' },
}


const CATEGORY_ICONS = {
  AR:        '🔫',
  Shotgun:   '💥',
  SMG:       '⚡',
  Sniper:    '🎯',
  Explosive: '💣',
  Heal:      '💊',
}

const CATEGORIES = ['AR', 'Shotgun', 'SMG', 'Sniper', 'Explosive', 'Heal']
const SLOT_COUNT = 5


function StatBar({ label, value, max, color }) {
  const pct = Math.min(100, Math.round((value / max) * 100))
  return (
    <div className="mb-2">
      <div className="flex justify-between mb-1">
        <span className="text-xs font-mono uppercase tracking-wider" style={{ color: 'rgba(220,210,180,0.7)' }}>{label}</span>
        <span className="text-xs font-bold font-mono" style={{ color: 'rgba(220,210,180,0.9)' }}>{value}</span>
      </div>
      <div className="w-full rounded-full" style={{ height: '6px', background: 'rgba(255,255,255,0.08)' }}>
        <div
          className="rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, height: '6px', background: color }}
        />
      </div>
    </div>
  )
}


function WeaponCard({ weapon, onSelect, selected }) {
  const rarity = RARITY_COLORS[weapon.rarity] || RARITY_COLORS.Common
  const isHeal = weapon.category === 'Heal'
  return (
    <div
      onClick={() => onSelect(weapon)}
      className="cursor-pointer rounded transition-all duration-200 p-3 flex flex-col gap-2"
      style={{
        border: selected
          ? `2px solid ${rarity.bg}`
          : '2px solid rgba(255,255,255,0.08)',
        background: selected
          ? 'rgba(255,255,255,0.07)'
          : 'rgba(255,255,255,0.03)',
        transform: selected ? 'scale(1.02)' : 'scale(1)',
      }}
    >
      {}
      <div className="flex items-center gap-2">
        <span className="text-2xl">{CATEGORY_ICONS[weapon.category]}</span>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-sm truncate" style={{ color: '#f0e8d0', fontFamily: "'Oswald', sans-serif" }}>
            {weapon.name}
          </p>
          <span
            className="text-xs font-bold px-2 py-0.5 rounded-sm"
            style={{ background: rarity.bg, color: rarity.text, fontFamily: "'Oswald', sans-serif", letterSpacing: '0.05em' }}
          >
            {weapon.rarity}
          </span>
        </div>
      </div>
      {}
      {!isHeal ? (
        <div>
          <StatBar label="DMG" value={weapon.damage} max={160} color={rarity.bg} />
          <StatBar label="DPS" value={weapon.dps} max={300} color={rarity.bg} />
        </div>
      ) : (
        <p className="text-xs font-mono" style={{ color: 'rgba(100,220,100,0.8)' }}>
          ❤️ Healing Item — {weapon.reloadTime}s use time
        </p>
      )}
    </div>
  )
}


function LoadoutSlot({ index, weapon, onClear, onOpen, active }) {
  const rarity = weapon ? (RARITY_COLORS[weapon.rarity] || RARITY_COLORS.Common) : null
  return (
    <div
      className="flex flex-col items-center gap-1 cursor-pointer transition-all duration-200"
      onClick={() => !weapon && onOpen(index)}
      style={{ flex: 1 }}
    >
      <div
        className="w-full flex flex-col items-center justify-center rounded transition-all duration-200"
        style={{
          height: '70px',
          border: active
            ? '2px solid rgba(255,200,50,0.8)'
            : weapon
            ? `2px solid ${rarity.bg}`
            : '2px dashed rgba(255,255,255,0.2)',
          background: weapon
            ? `${rarity.bg}22`
            : active
            ? 'rgba(255,200,50,0.08)'
            : 'rgba(255,255,255,0.03)',
          position: 'relative',
        }}
      >
        {weapon ? (
          <>
            <span className="text-2xl">{CATEGORY_ICONS[weapon.category]}</span>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); onClear(index) }}
              className="absolute top-0.5 right-0.5 text-xs leading-none rounded-full flex items-center justify-center"
              style={{
                width: '16px', height: '16px',
                background: 'rgba(255,60,60,0.7)',
                color: '#fff', border: 'none', cursor: 'pointer',
              }}
              aria-label="Remove weapon"
            >
              ×
            </button>
          </>
        ) : (
          <span className="text-xl" style={{ color: 'rgba(255,255,255,0.2)' }}>+</span>
        )}
      </div>
      <p className="text-center w-full truncate"
        style={{
          fontSize: '10px',
          color: weapon ? '#f0e8d0' : 'rgba(255,255,255,0.3)',
          fontFamily: "'Oswald', sans-serif",
          letterSpacing: '0.05em',
        }}
      >
        {weapon ? weapon.name : `Slot ${index + 1}`}
      </p>
    </div>
  )
}


function SavedLoadoutCard({ loadout, onDelete, onLoad }) {
  return (
    <div
      className="rounded p-3 flex flex-col gap-2"
      style={{
        border: '1px solid rgba(255,200,50,0.2)',
        background: 'rgba(255,200,50,0.04)',
      }}
    >
      <div className="flex items-center justify-between">
        <p className="font-bold text-sm" style={{ color: '#f0e8d0', fontFamily: "'Oswald', sans-serif", letterSpacing: '0.08em' }}>
          {loadout.name}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => onLoad(loadout)}
            className="text-xs px-2 py-1 rounded font-bold uppercase tracking-wider transition-all duration-150"
            style={{
              background: 'rgba(255,200,50,0.15)',
              border: '1px solid rgba(255,200,50,0.4)',
              color: 'rgba(255,200,50,0.9)',
              cursor: 'pointer',
              fontFamily: "'Oswald', sans-serif",
            }}
          >
            Load
          </button>
          <button
            type="button"
            onClick={() => onDelete(loadout.id)}
            className="text-xs px-2 py-1 rounded font-bold uppercase tracking-wider transition-all duration-150"
            style={{
              background: 'rgba(255,60,60,0.1)',
              border: '1px solid rgba(255,60,60,0.3)',
              color: 'rgba(255,100,100,0.9)',
              cursor: 'pointer',
              fontFamily: "'Oswald', sans-serif",
            }}
          >
            Delete
          </button>
        </div>
      </div>
      {}
      <div className="flex gap-2">
        {loadout.slots.map((w, i) => (
          <div
            key={i}
            className="flex items-center justify-center rounded"
            style={{
              width: '32px', height: '32px',
              background: w ? `${(RARITY_COLORS[w.rarity] || RARITY_COLORS.Common).bg}33` : 'rgba(255,255,255,0.04)',
              border: w ? `1px solid ${(RARITY_COLORS[w.rarity] || RARITY_COLORS.Common).bg}` : '1px dashed rgba(255,255,255,0.1)',
              fontSize: '16px',
            }}
          >
            {w ? CATEGORY_ICONS[w.category] : ''}
          </div>
        ))}
      </div>
    </div>
  )
}


export default function App() {

  const [weapons, setWeapons] = useState([])
  const [status, setStatus] = useState('loading')

  
  const [slots, setSlots] = useState(Array(SLOT_COUNT).fill(null))
  const [activeSlot, setActiveSlot] = useState(null)
  const [filterCategory, setFilterCategory] = useState('AR')

  
  const [savedLoadouts, setSavedLoadouts] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('fortnite_loadouts') || '[]')
    } catch { return [] }
  })
  const [loadoutName, setLoadoutName] = useState('')

  
  const [tab, setTab] = useState('builder')

  
  useEffect(() => {
    fetch(SHEET_URL)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP error: ${res.status}`)
        return res.json()
      })
      .then(data => {
        if (!data.weapons) throw new Error("No 'weapons' field in response")
        const formatted = data.weapons.map(row => ({
          id:           Number(row.id),
          name:         row.name,
          category:     row.category,
          damage:       Number(row.damage),
          dps:          Number(row.dps),
          firerate:     Number(row.firerate),
          magazineSize: Number(row.magazineSize),
          reloadTime:   Number(row.reloadTime),
          rarity:       row.rarity,
        }))
        setWeapons(formatted)
        setStatus('ready')
      })
      .catch(err => {
        console.error("Error fetching weapons:", err)
        setStatus('error')
      })
  }, [])

  
  useEffect(() => {
    localStorage.setItem('fortnite_loadouts', JSON.stringify(savedLoadouts))
  }, [savedLoadouts])

  
  const handleSelectWeapon = (weapon) => {
    if (activeSlot === null) return
    const updated = [...slots]
    updated[activeSlot] = weapon
    setSlots(updated)
    setActiveSlot(null)
  }

  
  const handleClearSlot = (index) => {
    const updated = [...slots]
    updated[index] = null
    setSlots(updated)
    if (activeSlot === index) setActiveSlot(null)
  }

  
  const handleSave = () => {
    const name = loadoutName.trim() || `Loadout ${savedLoadouts.length + 1}`
    const newLoadout = {
      id: Date.now(),
      name,
      slots: [...slots],
    }
    setSavedLoadouts(prev => [newLoadout, ...prev])
    setLoadoutName('')
  }

  
  const handleDelete = (id) => {
    setSavedLoadouts(prev => prev.filter(l => l.id !== id))
  }

  
  const handleLoad = (loadout) => {
    setSlots([...loadout.slots])
    setTab('builder')
    setActiveSlot(null)
  }

  
  const handleClearAll = () => {
    setSlots(Array(SLOT_COUNT).fill(null))
    setActiveSlot(null)
  }

  const filteredWeapons = weapons.filter(w => w.category === filterCategory)
  const filledSlots = slots.filter(Boolean).length

  
  if (status === 'loading') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4"
        style={{ background: '#0d1117' }}>
        <div className="w-8 h-8 border-2 rounded-full animate-spin"
          style={{ borderColor: 'rgba(255,200,50,0.2)', borderTopColor: 'rgba(255,200,50,0.9)' }} />
        <p className="text-sm font-mono tracking-widest uppercase animate-pulse"
          style={{ color: 'rgba(255,200,50,0.6)' }}>
          Dropping into the island...
        </p>
      </div>
    )
  }

  
  if (status === 'error') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3"
        style={{ background: '#0d1117' }}>
        <p className="font-mono text-sm tracking-widest uppercase" style={{ color: '#ef4444' }}>
          Could not load weapons data
        </p>
        <p className="text-xs font-mono" style={{ color: 'rgba(255,255,255,0.3)' }}>
          Check the API URL or CORS settings
        </p>
      </div>
    )
  }

  
  return (
    <div
      className="min-h-screen flex flex-col items-center p-4 relative"
      style={{
        background: '#0d1117',
        backgroundImage: `
          repeating-linear-gradient(0deg, transparent, transparent 60px, rgba(255,200,50,0.03) 60px, rgba(255,200,50,0.03) 61px),
          repeating-linear-gradient(90deg, transparent, transparent 60px, rgba(255,200,50,0.03) 60px, rgba(255,200,50,0.03) 61px)
        `,
      }}
    >
      {}
      <div className="pointer-events-none fixed inset-0 z-0"
        style={{ background: 'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.6) 100%)' }} />

      <div className="relative z-10 w-full max-w-2xl flex flex-col gap-5">

        {}
        <div className="text-center pt-4">
          <p className="text-xs font-mono tracking-[0.35em] uppercase mb-1"
            style={{ color: 'rgba(255,200,50,0.6)' }}>
            Season X · Battle Royale
          </p>
          <h1
            className="text-5xl font-black uppercase tracking-widest"
            style={{
              fontFamily: "'Oswald', 'Impact', sans-serif",
              color: '#FFD700',
              textShadow: '0 0 40px rgba(255,200,50,0.4), 2px 2px 0 rgba(0,0,0,0.9)',
              letterSpacing: '0.12em',
            }}
          >
            Loadout Builder
          </h1>
          <div className="flex items-center gap-3 mt-2 justify-center">
            <div className="h-px w-20" style={{ background: 'linear-gradient(to right, transparent, rgba(255,200,50,0.5))' }} />
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'rgba(255,200,50,0.8)' }} />
            <div className="h-px w-20" style={{ background: 'linear-gradient(to left, transparent, rgba(255,200,50,0.5))' }} />
          </div>
        </div>

        {}
        <div className="flex gap-2">
          {[
            { key: 'builder', label: '🔧 Builder' },
            { key: 'saved',   label: `💾 Saved (${savedLoadouts.length})` },
          ].map(({ key, label }) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className="flex-1 py-2 font-bold uppercase tracking-widest text-sm transition-all duration-200"
              style={{
                fontFamily: "'Oswald', sans-serif",
                background: tab === key ? 'rgba(255,200,50,0.15)' : 'rgba(255,255,255,0.03)',
                border: tab === key ? '1px solid rgba(255,200,50,0.5)' : '1px solid rgba(255,255,255,0.08)',
                color: tab === key ? 'rgba(255,200,50,0.95)' : 'rgba(255,255,255,0.4)',
                borderRadius: '2px',
                cursor: 'pointer',
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {}
        {tab === 'builder' && (
          <>
            {}
            <div
              className="rounded p-4 flex flex-col gap-3"
              style={{
                border: '1px solid rgba(255,200,50,0.2)',
                background: 'rgba(255,200,50,0.04)',
              }}
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-mono uppercase tracking-widest"
                  style={{ color: 'rgba(255,200,50,0.7)' }}>
                  Your Loadout — {filledSlots}/5 slots filled
                </p>
                <button
                  type="button"
                  onClick={handleClearAll}
                  className="text-xs px-2 py-1 font-bold uppercase tracking-wider"
                  style={{
                    fontFamily: "'Oswald', sans-serif",
                    background: 'rgba(255,60,60,0.1)',
                    border: '1px solid rgba(255,60,60,0.3)',
                    color: 'rgba(255,100,100,0.8)',
                    borderRadius: '2px',
                    cursor: 'pointer',
                  }}
                >
                  Clear All
                </button>
              </div>

              {}
              <div className="flex gap-2">
                {slots.map((weapon, i) => (
                  <LoadoutSlot
                    key={i}
                    index={i}
                    weapon={weapon}
                    active={activeSlot === i}
                    onOpen={(idx) => setActiveSlot(idx)}
                    onClear={handleClearSlot}
                  />
                ))}
              </div>

              {}
              <p className="text-xs font-mono text-center"
                style={{ color: 'rgba(255,255,255,0.25)' }}>
                {activeSlot !== null
                  ? `← Pick a weapon for Slot ${activeSlot + 1} below`
                  : 'Click an empty slot to add a weapon'}
              </p>
            </div>

            {}
            <div className="flex gap-2">
              <input
                type="text"
                value={loadoutName}
                onChange={e => setLoadoutName(e.target.value)}
                placeholder="Name your loadout..."
                className="flex-1 px-3 py-2 text-sm font-mono rounded"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  color: '#f0e8d0',
                  outline: 'none',
                  borderRadius: '2px',
                }}
              />
              <button
                type="button"
                onClick={handleSave}
                disabled={filledSlots === 0}
                className="px-4 py-2 font-bold uppercase tracking-widest text-sm transition-all duration-200"
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  background: filledSlots > 0 ? 'rgba(255,200,50,0.2)' : 'rgba(255,255,255,0.03)',
                  border: filledSlots > 0 ? '1px solid rgba(255,200,50,0.5)' : '1px solid rgba(255,255,255,0.08)',
                  color: filledSlots > 0 ? 'rgba(255,200,50,0.95)' : 'rgba(255,255,255,0.2)',
                  borderRadius: '2px',
                  cursor: filledSlots > 0 ? 'pointer' : 'default',
                }}
              >
                💾 Save
              </button>
            </div>

            {}
            <div className="flex gap-2 flex-wrap">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilterCategory(cat)}
                  className="px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-all duration-150"
                  style={{
                    fontFamily: "'Oswald', sans-serif",
                    background: filterCategory === cat ? 'rgba(255,200,50,0.18)' : 'rgba(255,255,255,0.04)',
                    border: filterCategory === cat ? '1px solid rgba(255,200,50,0.6)' : '1px solid rgba(255,255,255,0.1)',
                    color: filterCategory === cat ? 'rgba(255,200,50,1)' : 'rgba(255,255,255,0.45)',
                    borderRadius: '2px',
                    cursor: 'pointer',
                    letterSpacing: '0.1em',
                  }}
                >
                  {CATEGORY_ICONS[cat]} {cat}
                </button>
              ))}
            </div>

            {}
            <div className="grid grid-cols-2 gap-3">
              {filteredWeapons.map(weapon => (
                <WeaponCard
                  key={weapon.id}
                  weapon={weapon}
                  selected={slots.includes(weapon)}
                  onSelect={handleSelectWeapon}
                />
              ))}
            </div>
          </>
        )}

        {}
        {tab === 'saved' && (
          <div className="flex flex-col gap-3">
            {savedLoadouts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-4xl mb-3">🎮</p>
                <p className="font-mono text-sm uppercase tracking-widest"
                  style={{ color: 'rgba(255,255,255,0.25)' }}>
                  No saved loadouts yet
                </p>
                <p className="font-mono text-xs mt-1"
                  style={{ color: 'rgba(255,255,255,0.15)' }}>
                  Build something and hit Save
                </p>
              </div>
            ) : (
              savedLoadouts.map(loadout => (
                <SavedLoadoutCard
                  key={loadout.id}
                  loadout={loadout}
                  onDelete={handleDelete}
                  onLoad={handleLoad}
                />
              ))
            )}
          </div>
        )}

        {}
        <p className="text-center text-xs font-mono tracking-widest uppercase pb-4"
          style={{ color: 'rgba(255,200,50,0.2)' }}>
          "Don't get eliminated. Build smart."
        </p>

      </div>
    </div>
  )
}