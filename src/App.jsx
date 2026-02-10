import React from 'react';
import './App.css';
import Button from './components/Button';
import IconButton from './components/IconButton';

// ─── Simple SVG Icons for demo ────────────────────────────────

const StarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 1.5L9.79 5.86L14.5 6.32L10.97 9.49L11.95 14.13L8 11.77L4.05 14.13L5.03 9.49L1.5 6.32L6.21 5.86L8 1.5Z" fill="currentColor" />
  </svg>
);

const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 4L4 12M4 4L12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const StarIcon20 = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 2L12.24 7.32L18 7.9L13.72 11.86L14.94 17.56L10 14.71L5.06 17.56L6.28 11.86L2 7.9L7.76 7.32L10 2Z" fill="currentColor" />
  </svg>
);

// ─── Color Data ───────────────────────────────────────────────

const colorGroups = {
  Background: {
    'Default': [
      { name: 'default-default', var: '--sds-color-background-default-default', value: '#ffffff' },
      { name: 'default-hover', var: '--sds-color-background-default-default-hover', value: '#f5f5f5' },
      { name: 'default-secondary', var: '--sds-color-background-default-secondary', value: '#f5f5f5' },
      { name: 'default-secondary-hover', var: '--sds-color-background-default-secondary-hover', value: '#e6e6e6' },
      { name: 'default-tertiary', var: '--sds-color-background-default-tertiary', value: '#d9d9d9' },
      { name: 'default-tertiary-hover', var: '--sds-color-background-default-tertiary-hover', value: '#b3b3b3' },
    ],
    'Disabled': [
      { name: 'disabled-default', var: '--sds-color-background-disabled-default', value: '#d9d9d9' },
    ],
    'Brand': [
      { name: 'brand-default', var: '--sds-color-background-brand-default', value: '#2c2c2c' },
      { name: 'brand-hover', var: '--sds-color-background-brand-hover', value: '#1e1e1e' },
      { name: 'brand-secondary', var: '--sds-color-background-brand-secondary', value: '#e6e6e6' },
      { name: 'brand-secondary-hover', var: '--sds-color-background-brand-secondary-hover', value: '#d9d9d9' },
    ],
    'Neutral': [
      { name: 'neutral-default', var: '--sds-color-background-neutral-default', value: '#5a5a5a' },
      { name: 'neutral-hover', var: '--sds-color-background-neutral-hover', value: '#434343' },
      { name: 'neutral-secondary', var: '--sds-color-background-neutral-secondary', value: '#cdcdcd' },
      { name: 'neutral-tertiary', var: '--sds-color-background-neutral-tertiary', value: '#e3e3e3' },
    ],
    'Positive': [
      { name: 'positive-default', var: '--sds-color-background-positive-default', value: '#14ae5c' },
      { name: 'positive-hover', var: '--sds-color-background-positive-hover', value: '#009951' },
      { name: 'positive-secondary', var: '--sds-color-background-positive-secondary', value: '#cff7d3' },
      { name: 'positive-tertiary', var: '--sds-color-background-positive-tertiary', value: '#ebffee' },
    ],
    'Warning': [
      { name: 'warning-default', var: '--sds-color-background-warning-default', value: '#e8b931' },
      { name: 'warning-hover', var: '--sds-color-background-warning-hover', value: '#e5a000' },
      { name: 'warning-secondary', var: '--sds-color-background-warning-secondary', value: '#fff1c2' },
      { name: 'warning-tertiary', var: '--sds-color-background-warning-tertiary', value: '#fffbeb' },
    ],
    'Danger': [
      { name: 'danger-default', var: '--sds-color-background-danger-default', value: '#ec221f' },
      { name: 'danger-hover', var: '--sds-color-background-danger-hover', value: '#c00f0c' },
      { name: 'danger-secondary', var: '--sds-color-background-danger-secondary', value: '#fdd3d0' },
      { name: 'danger-tertiary', var: '--sds-color-background-danger-tertiary', value: '#fee9e7' },
    ],
  },
  Border: {
    'All': [
      { name: 'default-default', var: '--sds-color-border-default-default', value: '#d9d9d9' },
      { name: 'default-secondary', var: '--sds-color-border-default-secondary', value: '#757575' },
      { name: 'default-tertiary', var: '--sds-color-border-default-tertiary', value: '#383838' },
      { name: 'disabled-default', var: '--sds-color-border-disabled-default', value: '#b3b3b3' },
      { name: 'brand-default', var: '--sds-color-border-brand-default', value: '#2c2c2c' },
      { name: 'neutral-default', var: '--sds-color-border-neutral-default', value: '#303030' },
      { name: 'positive-default', var: '--sds-color-border-positive-default', value: '#02542d' },
      { name: 'warning-default', var: '--sds-color-border-warning-default', value: '#522504' },
      { name: 'danger-default', var: '--sds-color-border-danger-default', value: '#900b09' },
    ],
  },
  Text: {
    'All': [
      { name: 'default-default', var: '--sds-color-text-default-default', value: '#1e1e1e' },
      { name: 'default-secondary', var: '--sds-color-text-default-secondary', value: '#757575' },
      { name: 'default-tertiary', var: '--sds-color-text-default-tertiary', value: '#b3b3b3' },
      { name: 'disabled-default', var: '--sds-color-text-disabled-default', value: '#b3b3b3' },
      { name: 'brand-default', var: '--sds-color-text-brand-default', value: '#2c2c2c' },
      { name: 'brand-on-brand', var: '--sds-color-text-brand-on-brand', value: '#f5f5f5' },
      { name: 'neutral-default', var: '--sds-color-text-neutral-default', value: '#303030' },
      { name: 'positive-default', var: '--sds-color-text-positive-default', value: '#02542d' },
      { name: 'warning-default', var: '--sds-color-text-warning-default', value: '#522504' },
      { name: 'danger-default', var: '--sds-color-text-danger-default', value: '#900b09' },
      { name: 'danger-on-danger', var: '--sds-color-text-danger-on-danger', value: '#fee9e7' },
    ],
  },
  Icon: {
    'All': [
      { name: 'default-default', var: '--sds-color-icon-default-default', value: '#1e1e1e' },
      { name: 'default-secondary', var: '--sds-color-icon-default-secondary', value: '#757575' },
      { name: 'default-tertiary', var: '--sds-color-icon-default-tertiary', value: '#b3b3b3' },
      { name: 'disabled-default', var: '--sds-color-icon-disabled-default', value: '#b3b3b3' },
      { name: 'brand-default', var: '--sds-color-icon-brand-default', value: '#2c2c2c' },
      { name: 'brand-on-brand', var: '--sds-color-icon-brand-on-brand', value: '#f5f5f5' },
      { name: 'neutral-default', var: '--sds-color-icon-neutral-default', value: '#303030' },
      { name: 'positive-default', var: '--sds-color-icon-positive-default', value: '#02542d' },
      { name: 'warning-default', var: '--sds-color-icon-warning-default', value: '#522504' },
      { name: 'danger-default', var: '--sds-color-icon-danger-default', value: '#900b09' },
    ],
  },
};

// ─── Typography Data ──────────────────────────────────────────

const typographyStyles = [
  { name: 'Title Hero', sampleText: 'Design System', size: '72px', weight: '700', lh: '1.2', ls: '-3px', family: 'Inter', style: { fontFamily: 'var(--sds-typography-title-hero-font-family)', fontSize: 'var(--sds-typography-title-hero-size)', fontWeight: 'var(--sds-typography-title-hero-font-weight)', lineHeight: 1.2, letterSpacing: '-3px' } },
  { name: 'Title Page', sampleText: 'Page Title', size: '48px', weight: '700', lh: '1.2', ls: '-2px', family: 'Inter', style: { fontFamily: 'var(--sds-typography-title-page-font-family)', fontSize: 'var(--sds-typography-title-page-size-base)', fontWeight: 'var(--sds-typography-title-page-font-weight)', lineHeight: 1.2, letterSpacing: '-2px' } },
  { name: 'Subtitle', sampleText: 'Subtitle Text', size: '32px', weight: '400', lh: '1.2', ls: '0px', family: 'Inter', style: { fontFamily: 'var(--sds-typography-subtitle-font-family)', fontSize: 'var(--sds-typography-subtitle-size-base)', fontWeight: 'var(--sds-typography-subtitle-font-weight)', lineHeight: 1.2, letterSpacing: '0px' } },
  { name: 'Heading', sampleText: 'Heading Text', size: '24px', weight: '600', lh: '1.2', ls: '-2px', family: 'Inter', style: { fontFamily: 'var(--sds-typography-heading-font-family)', fontSize: 'var(--sds-typography-heading-size-base)', fontWeight: 'var(--sds-typography-heading-font-weight)', lineHeight: 1.2, letterSpacing: '-2px' } },
  { name: 'Subheading', sampleText: 'Subheading Text', size: '20px', weight: '400', lh: '1.2', ls: '0px', family: 'Inter', style: { fontFamily: 'var(--sds-typography-subheading-font-family)', fontSize: 'var(--sds-typography-subheading-size-medium)', fontWeight: 'var(--sds-typography-subheading-font-weight)', lineHeight: 1.2, letterSpacing: '0px' } },
  { name: 'Body Base', sampleText: 'The quick brown fox jumps over the lazy dog.', size: '16px', weight: '400', lh: '1.4', ls: '0px', family: 'Inter', style: { fontFamily: 'var(--sds-typography-body-font-family)', fontSize: 'var(--sds-typography-body-size-medium)', fontWeight: 'var(--sds-typography-body-font-weight-regular)', lineHeight: 1.4, letterSpacing: '0px' } },
  { name: 'Body Small', sampleText: 'The quick brown fox jumps over the lazy dog.', size: '14px', weight: '400', lh: '1.4', ls: '0px', family: 'Inter', style: { fontFamily: 'var(--sds-typography-body-font-family)', fontSize: 'var(--sds-typography-body-size-small)', fontWeight: 'var(--sds-typography-body-font-weight-regular)', lineHeight: 1.4, letterSpacing: '0px' } },
  { name: 'Body Code', sampleText: 'const token = "design-system";', size: '16px', weight: '400', lh: '1.3', ls: '0px', family: 'Roboto Mono', style: { fontFamily: 'var(--sds-typography-code-font-family)', fontSize: 'var(--sds-typography-code-size-base)', fontWeight: 'var(--sds-typography-code-font-weight)', lineHeight: 1.3, letterSpacing: '0px' } },
];

// ─── Size Tokens Data ─────────────────────────────────────────

const sizeTokens = [
  { label: 'Radius 200', var: '--sds-size-radius-200', value: '8px', type: 'radius' },
  { label: 'Radius 400', var: '--sds-size-radius-400', value: '16px', type: 'radius' },
  { label: 'Radius Full', var: '--sds-size-radius-full', value: '9999px', type: 'radius' },
  { label: 'Stroke Border', var: '--sds-size-stroke-border', value: '1px', type: 'stroke' },
  { label: 'Space 200', var: '--sds-size-space-200', value: '8px', type: 'space' },
  { label: 'Space 300', var: '--sds-size-space-300', value: '12px', type: 'space' },
  { label: 'Depth 0', var: '--sds-size-depth-0', value: '0px', type: 'depth' },
  { label: 'Depth 025', var: '--sds-size-depth-025', value: '1px', type: 'depth' },
  { label: 'Depth 100', var: '--sds-size-depth-100', value: '4px', type: 'depth' },
];

// ─── Helper: Color Swatch ─────────────────────────────────────

function ColorSwatch({ name, cssVar, value }) {
  const needsBorder = ['#ffffff', '#f5f5f5', '#fffbeb', '#ebffee', '#fee9e7', '#ffffffcc'].includes(value.toLowerCase());
  return (
    <div className="color-swatch-card">
      <div
        className="color-swatch"
        style={{
          backgroundColor: `var(${cssVar})`,
          border: needsBorder ? '1px solid var(--sds-color-border-default-default)' : 'none',
        }}
      />
      <div className="color-swatch-info">
        <div className="color-swatch-name">{name}</div>
        <div className="color-swatch-value">{value}</div>
      </div>
    </div>
  );
}

// ─── Section Components ───────────────────────────────────────

function ColorSection() {
  return (
    <div className="section" id="colors">
      <h2 className="section-title">Color Palette</h2>
      <p className="section-desc">Figma 디자인 시스템에서 추출한 시맨틱 컬러 토큰. 모든 색상은 CSS Custom Properties로 관리됩니다.</p>
      <hr className="section-divider" />

      {Object.entries(colorGroups).map(([groupName, subGroups]) => (
        <div key={groupName}>
          <h3 className="color-group-title" style={{ marginTop: 32 }}>{groupName}</h3>
          {Object.entries(subGroups).map(([subName, colors]) => (
            <div key={subName}>
              {subName !== 'All' && (
                <div style={{ fontSize: 12, color: 'var(--sds-color-text-default-secondary)', marginBottom: 8, marginTop: 16, fontWeight: 600 }}>
                  {subName}
                </div>
              )}
              <div className="color-grid">
                {colors.map((c) => (
                  <ColorSwatch key={c.var} name={c.name} cssVar={c.var} value={c.value} />
                ))}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function TypographySection() {
  return (
    <div className="section" id="typography">
      <h2 className="section-title">Typography</h2>
      <p className="section-desc">Inter / Roboto Mono 폰트 기반 8가지 타이포그래피 스타일. CSS 변수를 통해 일괄 관리됩니다.</p>
      <hr className="section-divider" />

      <div className="typo-list">
        {typographyStyles.map((t) => (
          <div className="typo-row" key={t.name}>
            <div className="typo-sample" style={t.style}>
              {t.sampleText}
            </div>
            <div className="typo-meta">
              <div><strong>{t.name}</strong></div>
              <div>{t.family} / {t.weight}</div>
              <div>{t.size} / LH {t.lh} / LS {t.ls}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SizeSection() {
  return (
    <div className="section" id="sizes">
      <h2 className="section-title">Size Tokens</h2>
      <p className="section-desc">라운딩, 간격, 테두리, 깊이 등 사이즈 토큰 시각화.</p>
      <hr className="section-divider" />

      <div className="size-grid">
        {sizeTokens.map((token) => (
          <div className="size-card" key={token.var}>
            <div className="size-card-label">{token.label}</div>
            <div className="size-card-var">{token.var}: {token.value}</div>
            <div className="size-card-preview">
              {token.type === 'radius' && (
                <div className="radius-preview" style={{ borderRadius: `var(${token.var})` }} />
              )}
              {token.type === 'space' && (
                <div className="space-preview" style={{ width: `calc(var(${token.var}) * 6)` }} />
              )}
              {token.type === 'stroke' && (
                <div className="stroke-preview" style={{ borderBottomWidth: `var(${token.var})` }} />
              )}
              {token.type === 'depth' && (
                <div style={{
                  width: 56,
                  height: 56,
                  background: '#fff',
                  borderRadius: 'var(--sds-size-radius-200)',
                  boxShadow: `0 ${token.value} ${parseInt(token.value) * 3}px 0 rgba(12,12,13,0.1)`,
                  border: '1px solid var(--sds-color-border-default-default)',
                }} />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ComponentSection() {
  const buttonVariants = ['primary', 'neutral', 'subtle', 'danger', 'danger-subtle'];
  const iconButtonVariants = ['primary', 'neutral', 'subtle'];

  return (
    <div className="section" id="components">
      <h2 className="section-title">Components</h2>
      <p className="section-desc">Figma 디자인 시스템 기반 Button / IconButton 컴포넌트. Variant, Size, Disabled, Icon 조합을 확인하세요.</p>
      <hr className="section-divider" />

      {/* ── Button ───────────────────────────── */}
      <div className="component-group">
        <h3 className="component-group-title">Button</h3>

        {/* Medium */}
        <div className="component-row-label">Medium</div>
        <div className="component-row">
          {buttonVariants.map((v) => (
            <Button key={v} label={v.charAt(0).toUpperCase() + v.slice(1)} variant={v} size="medium" />
          ))}
        </div>

        {/* Small */}
        <div className="component-row-label">Small</div>
        <div className="component-row">
          {buttonVariants.map((v) => (
            <Button key={v} label={v.charAt(0).toUpperCase() + v.slice(1)} variant={v} size="small" />
          ))}
        </div>

        {/* Disabled */}
        <div className="component-row-label">Disabled</div>
        <div className="component-row">
          {buttonVariants.map((v) => (
            <Button key={v} label={v.charAt(0).toUpperCase() + v.slice(1)} variant={v} disabled />
          ))}
        </div>

        {/* With Icons */}
        <div className="component-row-label">With Icons</div>
        <div className="component-row">
          <Button label="Star" variant="primary" iconStart={<StarIcon />} />
          <Button label="Arrow" variant="neutral" iconEnd={<ArrowIcon />} />
          <Button label="Both" variant="subtle" iconStart={<StarIcon />} iconEnd={<CloseIcon />} />
          <Button label="Delete" variant="danger" iconStart={<CloseIcon />} />
          <Button label="Remove" variant="danger-subtle" iconEnd={<CloseIcon />} />
        </div>

        {/* Small with icons */}
        <div className="component-row-label">Small + Icons</div>
        <div className="component-row">
          <Button label="Star" variant="primary" size="small" iconStart={<StarIcon />} />
          <Button label="Arrow" variant="neutral" size="small" iconEnd={<ArrowIcon />} />
          <Button label="Close" variant="danger" size="small" iconStart={<CloseIcon />} />
        </div>
      </div>

      {/* ── IconButton ───────────────────────── */}
      <div className="component-group">
        <h3 className="component-group-title">IconButton</h3>

        {/* Medium */}
        <div className="component-row-label">Medium</div>
        <div className="component-row">
          {iconButtonVariants.map((v) => (
            <IconButton key={v} icon={<StarIcon20 />} variant={v} size="medium" ariaLabel={v} />
          ))}
        </div>

        {/* Small */}
        <div className="component-row-label">Small</div>
        <div className="component-row">
          {iconButtonVariants.map((v) => (
            <IconButton key={v} icon={<StarIcon20 />} variant={v} size="small" ariaLabel={v} />
          ))}
        </div>

        {/* Disabled */}
        <div className="component-row-label">Disabled</div>
        <div className="component-row">
          {iconButtonVariants.map((v) => (
            <IconButton key={v} icon={<StarIcon20 />} variant={v} disabled ariaLabel={v} />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── App (Showcase Page) ──────────────────────────────────────

export default function App() {
  return (
    <div className="showcase">
      <header className="showcase-header">
        <h1>Design System</h1>
        <p>Figma에서 추출한 디자인 토큰과 컴포넌트를 한눈에 확인할 수 있는 Showcase 페이지입니다.</p>
        <nav style={{ marginTop: 20, display: 'flex', gap: 8 }}>
          <Button label="Colors" variant="neutral" size="small" onClick={() => document.getElementById('colors')?.scrollIntoView({ behavior: 'smooth' })} />
          <Button label="Typography" variant="neutral" size="small" onClick={() => document.getElementById('typography')?.scrollIntoView({ behavior: 'smooth' })} />
          <Button label="Sizes" variant="neutral" size="small" onClick={() => document.getElementById('sizes')?.scrollIntoView({ behavior: 'smooth' })} />
          <Button label="Components" variant="neutral" size="small" onClick={() => document.getElementById('components')?.scrollIntoView({ behavior: 'smooth' })} />
        </nav>
      </header>

      <ColorSection />
      <TypographySection />
      <SizeSection />
      <ComponentSection />
    </div>
  );
}
