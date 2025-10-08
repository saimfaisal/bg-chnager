import { useMemo, useState, type CSSProperties, type ChangeEvent } from 'react'
import './App.css'

type BackgroundOption = {
  id: string
  label: string
  description: string
  style: CSSProperties
}

const PRESET_BACKGROUNDS: BackgroundOption[] = [
  {
    id: 'sunset-glow',
    label: 'Sunset Glow',
    description: 'Golden hour oranges meeting a twilight violet sky.',
    style: {
      backgroundImage:
        'linear-gradient(135deg, #ff7e5f 0%, #feb47b 35%, #6a11cb 100%)',
    },
  },
  {
    id: 'aurora-haze',
    label: 'Aurora Haze',
    description: 'Electric hues that mimic the northern lights.',
    style: {
      backgroundImage:
        'linear-gradient(120deg, #5efce8 0%, #736efe 45%, #b13cff 100%)',
    },
  },
  {
    id: 'ocean-depths',
    label: 'Ocean Depths',
    description: 'Teal ripples fading into a deep midnight blue.',
    style: {
      backgroundColor: '#0f172a',
      backgroundImage:
        'radial-gradient(circle at 20% 20%, rgba(56, 189, 248, 0.45), transparent 46%), radial-gradient(circle at 80% 10%, rgba(14, 165, 233, 0.45), transparent 52%), radial-gradient(circle at 50% 80%, rgba(96, 165, 250, 0.45), transparent 58%)',
    },
  },
  {
    id: 'midnight-grid',
    label: 'Midnight Grid',
    description: 'A subtle illuminated grid over a night sky.',
    style: {
      backgroundColor: '#0b1223',
      backgroundImage:
        'linear-gradient(rgba(148, 163, 184, 0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.18) 1px, transparent 1px)',
      backgroundSize: '46px 46px',
    },
  },
  {
    id: 'citrus-pop',
    label: 'Citrus Pop',
    description: 'A punchy blend of lemon, lime, and raspberry.',
    style: {
      backgroundImage:
        'linear-gradient(135deg, #f8ff00 0%, #3ad59f 45%, #ff2a6d 100%)',
    },
  },
  {
    id: 'cotton-candy',
    label: 'Cotton Candy',
    description: 'Soft blush tones with cloudy lavender highlights.',
    style: {
      backgroundImage:
        'linear-gradient(160deg, #fcd1d1 0%, #fbe4cf 42%, #d8c7ff 100%)',
    },
  },
]

const DEFAULT_CUSTOM_COLOR = '#0f172a'

const App = () => {
  const [activeId, setActiveId] = useState<string>(PRESET_BACKGROUNDS[0].id)
  const [customColor, setCustomColor] = useState(DEFAULT_CUSTOM_COLOR)
  const [customHex, setCustomHex] = useState(DEFAULT_CUSTOM_COLOR.toUpperCase())

  const activeStyle = useMemo<CSSProperties>(() => {
    if (activeId === 'custom') {
      return { backgroundColor: customColor }
    }

    const preset = PRESET_BACKGROUNDS.find((option) => option.id === activeId)
    return preset?.style ?? { backgroundColor: customColor }
  }, [activeId, customColor])

  const activeLabel = useMemo(() => {
    if (activeId === 'custom') {
      return customHex
    }

    return (
      PRESET_BACKGROUNDS.find((option) => option.id === activeId)?.label ??
      customHex
    )
  }, [activeId, customHex])

  const handleCustomColorChange = (value: string) => {
    const normalized = value.startsWith('#')
      ? value.toLowerCase()
      : `#${value.toLowerCase()}`
    setCustomColor(normalized)
    setCustomHex(normalized.toUpperCase())
    setActiveId('custom')
  }

  const handleCustomHexChange = (event: ChangeEvent<HTMLInputElement>) => {
    const stripped = event.target.value.replace(/[^0-9a-fA-F]/g, '')
    const next = `#${stripped.slice(0, 6).toUpperCase()}`
    setCustomHex(next)

    if (/^#[0-9a-fA-F]{6}$/.test(next)) {
      handleCustomColorChange(next)
    }
  }

  const handleRandomPick = () => {
    const randomPool = PRESET_BACKGROUNDS.filter(
      (option) => option.id !== activeId,
    )

    const randomOption =
      randomPool[Math.floor(Math.random() * randomPool.length)] ??
      PRESET_BACKGROUNDS[0]

    setActiveId(randomOption.id)
  }

  return (
    <div className="app" style={activeStyle}>
      <div className="overlay">
        <div className="control-panel">
          <header>
            <h1>Background Changer</h1>
            <p>
              Explore curated gradients, subtle textures, or dial in your own
              color. The backdrop updates instantly as you experiment.
            </p>
            <p className="active-description">
              Currently showing <span>{activeLabel}</span>
            </p>
          </header>

          <section>
            <div className="section-header">
              <h2>Preset backgrounds</h2>
              <button
                type="button"
                className="random-button"
                onClick={handleRandomPick}
              >
                Surprise me
              </button>
            </div>

            <div className="background-grid">
              {PRESET_BACKGROUNDS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className="background-option"
                  data-active={activeId === option.id}
                  aria-pressed={activeId === option.id}
                  onClick={() => setActiveId(option.id)}
                >
                  <span
                    className="background-swatch"
                    style={option.style}
                    aria-hidden="true"
                  />
                  <span className="background-label">{option.label}</span>
                  <span className="background-description">
                    {option.description}
                  </span>
                </button>
              ))}
            </div>
          </section>

          <section className="custom-section">
            <h2>Custom color</h2>
            <div className="custom-picker">
              <input
                className="custom-color-input"
                type="color"
                value={customColor}
                onChange={(event) => handleCustomColorChange(event.target.value)}
                aria-label="Pick a custom background color"
              />
              <input
                className="custom-hex-input"
                type="text"
                value={customHex}
                onChange={handleCustomHexChange}
                aria-label="Enter a custom hex color"
              />
            </div>
            <p className="custom-hint">
              Paste any six-digit hex value to match your brand palette.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}

export default App
