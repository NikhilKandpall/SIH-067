import { Eye, Contrast, Palette, X, Check, Monitor } from 'lucide-react';

interface AccessibilityModalProps {
  isOpen: boolean;
  onClose: () => void;
  highContrast: boolean;
  onToggleHighContrast: () => void;
  activePalette: string;
  onSelectPalette: (palette: string) => void;
  is2DFallback: boolean;
  onToggle2DFallback: () => void;
}

const PALETTES = [
  { id: 'Viridis', name: 'Viridis (Perceptually Uniform)', note: 'Recommended for Protanopia & Deuteranopia (Red-Green Safe)', preview: 'linear-gradient(to right, #440154, #21908d, #fde725)' },
  { id: 'Coolwarm', name: 'Coolwarm (Blue-White-Red)', note: 'High luminance contrast for diverging variables', preview: 'linear-gradient(to right, #3b82f6, #f8fafc, #ef4444)' },
  { id: 'Spectral', name: 'Spectral (Multi-Hue Diverging)', note: 'High visual dynamic range with distinct chromatic steps', preview: 'linear-gradient(to right, #2b83ba, #ffffbf, #d7191c)' },
  { id: 'Thermal', name: 'Thermal Standard (Navy-Gold-Red)', note: 'Classic oceanographic thermocline color scale', preview: 'linear-gradient(to right, #001233, #00509d, #fdc500, #d00000)' },
];

export const AccessibilityModal: React.FC<AccessibilityModalProps> = ({
  isOpen,
  onClose,
  highContrast,
  onToggleHighContrast,
  activePalette,
  onSelectPalette,
  is2DFallback,
  onToggle2DFallback
}) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="a11y-title"
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(2, 6, 23, 0.75)',
        backdropFilter: 'blur(8px)',
        zIndex: 60,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        animation: 'fadeIn 0.15s ease-out'
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '520px',
          background: 'var(--bg-card)',
          border: '1px solid rgba(56, 189, 248, 0.3)',
          borderRadius: '12px',
          boxShadow: '0 20px 50px rgba(0,0,0,0.8)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{
          padding: '16px 20px',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'rgba(15, 23, 42, 0.9)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Eye size={18} color="#38bdf8" />
            <h2 id="a11y-title" style={{ fontSize: '14px', fontWeight: 700, margin: 0, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Accessibility & Visual Options
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close accessibility modal"
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '6px',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              padding: '6px'
            }}
          >
            <X size={15} />
          </button>
        </div>

        {/* Options */}
        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {/* 1. High Contrast Mode Toggle */}
          <div style={{
            padding: '14px',
            borderRadius: '8px',
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: 32, height: 32, borderRadius: '6px', background: 'rgba(56, 189, 248, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Contrast size={16} color="#38bdf8" />
              </div>
              <div>
                <div style={{ fontSize: '12px', fontWeight: 700 }}>High-Contrast Display Mode</div>
                <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>Enhances text borders, luminance contrast, and HUD element outlines</div>
              </div>
            </div>
            <button
              onClick={onToggleHighContrast}
              aria-pressed={highContrast}
              style={{
                background: highContrast ? 'rgba(56, 189, 248, 0.25)' : 'rgba(255,255,255,0.05)',
                border: highContrast ? '1px solid #38bdf8' : '1px solid var(--border-subtle)',
                color: highContrast ? '#38bdf8' : 'var(--text-dim)',
                borderRadius: '6px',
                padding: '6px 14px',
                fontSize: '11px',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              {highContrast ? 'ON' : 'OFF'}
            </button>
          </div>

          {/* 2. 2D Map Viewport Fallback */}
          <div style={{
            padding: '14px',
            borderRadius: '8px',
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: 32, height: 32, borderRadius: '6px', background: 'rgba(52, 211, 153, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Monitor size={16} color="#34d399" />
              </div>
              <div>
                <div style={{ fontSize: '12px', fontWeight: 700 }}>2D Map Fallback Viewport</div>
                <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>Flat 2D Cartesian projection for low-power devices & assistive readers</div>
              </div>
            </div>
            <button
              onClick={onToggle2DFallback}
              aria-pressed={is2DFallback}
              style={{
                background: is2DFallback ? 'rgba(52, 211, 153, 0.25)' : 'rgba(255,255,255,0.05)',
                border: is2DFallback ? '1px solid #34d399' : '1px solid var(--border-subtle)',
                color: is2DFallback ? '#34d399' : 'var(--text-dim)',
                borderRadius: '6px',
                padding: '6px 14px',
                fontSize: '11px',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              {is2DFallback ? '2D MODE' : '3D VIEW'}
            </button>
          </div>

          {/* 3. Colorblind-Friendly Colormaps */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase' }}>
              <Palette size={13} color="#38bdf8" />
              <span>Colorblind-Safe Palettes</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {PALETTES.map((p) => {
                const isSelected = activePalette === p.id;
                return (
                  <div
                    key={p.id}
                    onClick={() => onSelectPalette(p.id)}
                    style={{
                      padding: '10px 12px',
                      borderRadius: '8px',
                      background: isSelected ? 'rgba(56, 189, 248, 0.12)' : 'rgba(255,255,255,0.02)',
                      border: isSelected ? '1px solid #38bdf8' : '1px solid var(--border-subtle)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                      transition: 'all 0.1s ease'
                    }}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                      <div style={{ fontSize: '11px', fontWeight: 700, color: isSelected ? '#38bdf8' : 'var(--text-main)' }}>
                        {p.name}
                      </div>
                      <div style={{ fontSize: '9.5px', color: 'var(--text-muted)' }}>
                        {p.note}
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{
                        width: '60px',
                        height: '10px',
                        borderRadius: '4px',
                        background: p.preview,
                        border: '1px solid rgba(255,255,255,0.1)'
                      }} />
                      {isSelected && <Check size={14} color="#38bdf8" />}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Footer */}
        <div style={{
          padding: '10px 20px',
          background: 'rgba(15, 23, 42, 0.6)',
          borderTop: '1px solid var(--border-subtle)',
          display: 'flex',
          justifyContent: 'flex-end'
        }}>
          <button
            onClick={onClose}
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-main)',
              borderRadius: '6px',
              padding: '6px 14px',
              fontSize: '11px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default AccessibilityModal;
