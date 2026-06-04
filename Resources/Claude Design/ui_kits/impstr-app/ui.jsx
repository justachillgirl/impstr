// ui.jsx — IMPSTR shared UI primitives (high-fidelity Material 3 Expressive)
// Cosmetic recreations matching the shipped Jetpack Compose components.

// ─── Icon ────────────────────────────────────────────────────────────────────
function Icon({ name, size = 24, color, fill = 0, style = {} }) {
  return (
    <span className="ms" style={{
      fontSize: size, color: color || 'inherit',
      fontVariationSettings: `'FILL' ${fill}, 'wght' 400, 'GRAD' 0, 'opsz' 24`,
      lineHeight: 1, userSelect: 'none', flexShrink: 0, ...style,
    }}>{name}</span>
  );
}

// ─── Avatar — vibrant fill, black @70% initial ──────────────────────────────
function Avatar({ name, color, size = 40, style = {} }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%', background: color, flexShrink: 0,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: 'var(--font-display)', fontWeight: 700,
      fontSize: size * 0.4, color: 'rgba(0,0,0,0.7)', ...style,
    }}>{(name || '?').charAt(0).toUpperCase()}</div>
  );
}

// ─── Button ─────────────────────────────────────────────────────────────────
// Variants: filled (primary), tonal (primaryContainer), outlined, text
function Button({ children, onClick, disabled, variant = 'filled', height = 48, style = {} }) {
  const v = {
    filled:   { background: 'var(--primary)', color: 'var(--on-primary)', border: 'none' },
    tonal:    { background: 'var(--primary-container)', color: 'var(--on-primary-container)', border: 'none' },
    outlined: { background: 'transparent', color: 'var(--on-surface)', border: '1px solid var(--outline)' },
    text:     { background: 'transparent', color: 'var(--primary)', border: 'none', padding: '0 12px' },
  }[variant] || {};
  return (
    <button onClick={disabled ? undefined : onClick} style={{
      height, borderRadius: 12, padding: '0 24px', cursor: disabled ? 'default' : 'pointer',
      font: 'var(--type-title-medium)', fontWeight: 700,
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
      opacity: disabled ? 0.38 : 1,
      transition: 'opacity .2s, transform .1s', WebkitTapHighlightColor: 'transparent',
      ...v, ...style,
    }}
    onMouseDown={e => !disabled && (e.currentTarget.style.transform = 'scale(0.97)')}
    onMouseUp={e => (e.currentTarget.style.transform = '')}
    onMouseLeave={e => (e.currentTarget.style.transform = '')}
    >{children}</button>
  );
}

// ─── Eyebrow / phase header ─────────────────────────────────────────────────
function Eyebrow({ children, color = 'var(--on-surface-variant)', tracking = 1.5, style = {} }) {
  return (
    <div style={{
      font: 'var(--type-label-large)', fontWeight: 700, textTransform: 'uppercase',
      letterSpacing: tracking, color, lineHeight: 1.4, ...style,
    }}>{children}</div>
  );
}

// ─── Info Card — vibrant accent fill, black content ─────────────────────────
// Matches HomeScreen.kt InfoCard: 112dp, elevatedCard, medium shape
function InfoCard({ label, value, sub, icon, color, onClick }) {
  return (
    <div onClick={onClick} style={{
      flex: 1, background: color, borderRadius: 12, padding: 16, height: 112,
      boxSizing: 'border-box', display: 'flex', flexDirection: 'column',
      justifyContent: 'space-between', cursor: onClick ? 'pointer' : 'default',
      color: '#000', boxShadow: '0 1px 4px rgba(0,0,0,0.25)',
      transition: 'transform .15s',
    }}
    onMouseDown={e => onClick && (e.currentTarget.style.transform = 'scale(0.97)')}
    onMouseUp={e => (e.currentTarget.style.transform = '')}
    onMouseLeave={e => (e.currentTarget.style.transform = '')}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <span style={{ font: 'var(--type-label-small)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, color: 'rgba(0,0,0,0.6)' }}>{label}</span>
        <Icon name={icon} size={20} color="rgba(0,0,0,0.7)" />
      </div>
      <div>
        <div style={{ font: 'var(--type-headline-small)', color: '#000', fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{value}</div>
        {sub && <div style={{ font: 'var(--type-label-medium)', color: 'rgba(0,0,0,0.5)' }}>{sub}</div>}
      </div>
    </div>
  );
}

// ─── Toggle / Switch — MD3 thumb with check/close icon ──────────────────────
function Toggle({ checked, onChange }) {
  return (
    <div onClick={() => onChange(!checked)} style={{
      width: 52, height: 32, borderRadius: 999, cursor: 'pointer', position: 'relative',
      background: checked ? 'var(--primary-container)' : 'var(--surface-variant)',
      border: checked ? '2px solid var(--primary-container)' : '2px solid var(--outline)',
      boxSizing: 'border-box', transition: 'background .2s, border-color .2s',
    }}>
      <div style={{
        position: 'absolute', top: '50%', transform: 'translateY(-50%)',
        left: checked ? 22 : 4, width: checked ? 24 : 20, height: checked ? 24 : 20,
        borderRadius: '50%', background: checked ? 'var(--primary)' : 'var(--outline)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'left .2s, width .2s, height .2s, background .2s',
      }}>
        <Icon name={checked ? 'check' : 'close'} size={14} color={checked ? 'var(--on-primary)' : 'var(--surface-variant)'} />
      </div>
    </div>
  );
}

// ─── Linear Progress ────────────────────────────────────────────────────────
function LinearProgress({ value }) {
  return (
    <div style={{ height: 8, borderRadius: 4, background: 'var(--surface-variant)', overflow: 'hidden' }}>
      <div style={{
        height: '100%', width: `${Math.min(1, Math.max(0, value)) * 100}%`,
        background: 'var(--primary)', borderRadius: 4,
        transition: 'width .3s cubic-bezier(0.4,0,0.2,1)',
      }} />
    </div>
  );
}

// ─── Bottom Sheet ───────────────────────────────────────────────────────────
function BottomSheet({ open, onClose, children }) {
  if (!open) return null;
  return (
    <div onClick={onClose} style={{
      position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.8)', zIndex: 30,
      display: 'flex', alignItems: 'flex-end',
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        width: '100%', background: 'var(--surface)',
        borderRadius: '28px 28px 0 0', padding: '12px 24px 28px',
        maxHeight: '85%', overflowY: 'auto',
        animation: 'sheetUp .25s cubic-bezier(0,0,0.2,1)',
      }}>
        <div style={{ width: 32, height: 4, borderRadius: 2, background: 'var(--outline-variant)', margin: '0 auto 20px' }} />
        {children}
      </div>
    </div>
  );
}

// ─── Stepper (for config bottom sheets) ─────────────────────────────────────
function Stepper({ value, min, max, onChange }) {
  const btnStyle = disabled => ({
    width: 48, height: 48, borderRadius: '50%', border: 'none', cursor: disabled ? 'default' : 'pointer',
    background: 'var(--surface-container-high)', opacity: disabled ? 0.38 : 1,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    transition: 'opacity .15s',
  });
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 28 }}>
      <button onClick={() => value > min && onChange(value - 1)} disabled={value <= min} style={btnStyle(value <= min)}>
        <Icon name="remove" size={24} color="var(--on-surface)" />
      </button>
      <span style={{ font: 'var(--type-display-medium)', fontWeight: 700, color: 'var(--on-surface)', minWidth: 56, textAlign: 'center' }}>{value}</span>
      <button onClick={() => value < max && onChange(value + 1)} disabled={value >= max} style={btnStyle(value >= max)}>
        <Icon name="add" size={24} color="var(--on-surface)" />
      </button>
    </div>
  );
}

// ─── SplitButton (player row) ───────────────────────────────────────────────
// Matches Components.kt SplitButton: 56dp, surfaceVariant, medium shape
function SplitButton({ left, onMainClick, onSecondaryClick, secondaryIcon = 'edit' }) {
  return (
    <div style={{
      height: 56, borderRadius: 12, background: 'var(--surface-variant)',
      display: 'flex', alignItems: 'center', overflow: 'hidden',
      boxShadow: '0 1px 2px rgba(0,0,0,0.15)',
    }}>
      <div onClick={onMainClick} style={{
        flex: 1, display: 'flex', alignItems: 'center', gap: 16, paddingLeft: 16, paddingRight: 8,
        height: '100%', cursor: 'pointer',
      }}>{left}</div>
      <div style={{ width: 1, height: 32, background: 'var(--on-surface)', opacity: 0.2 }} />
      <div onClick={onSecondaryClick} style={{
        width: 56, height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
      }}>
        <Icon name={secondaryIcon} size={22} color="var(--on-surface)" style={{ opacity: 0.8 }} />
      </div>
    </div>
  );
}

// ─── ImposterCard (vote card wrapper) ───────────────────────────────────────
// Matches Components.kt ImposterCard: large shape (16dp), outlined vs filled
function ImposterCard({ selected, eliminated, onClick, children }) {
  return (
    <div onClick={!eliminated ? onClick : undefined} style={{
      borderRadius: 16, overflow: 'hidden', cursor: eliminated ? 'default' : 'pointer',
      background: selected ? 'var(--primary-container)' : eliminated ? 'var(--surface-variant)' : 'var(--surface)',
      border: `1px solid ${selected ? 'var(--primary)' : 'var(--outline-variant)'}`,
      transition: 'background .25s, border-color .25s',
      opacity: eliminated ? 0.6 : 1,
      position: 'relative',
    }}>{children}</div>
  );
}

Object.assign(window, {
  Icon, Avatar, Button, Eyebrow, InfoCard, Toggle, LinearProgress,
  BottomSheet, Stepper, SplitButton, ImposterCard,
});
