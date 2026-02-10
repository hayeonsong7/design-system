import React from 'react';
import Button from './Button';

/**
 * Header 컴포넌트
 *
 * 네비게이션 바 - 로고, 메뉴 링크, CTA 버튼으로 구성
 * Figma 디자인 시스템 토큰을 사용합니다.
 *
 * @example
 * <Header
 *   logo={<LogoSvg />}
 *   navItems={[{ label: '커리큘럼', href: '#' }]}
 *   ctaButtons={[
 *     { label: '커리큘럼 보기', variant: 'neutral' },
 *     { label: '무료체험 하기', variant: 'primary' },
 *   ]}
 * />
 */

const Header = React.forwardRef(
  ({ logo, navItems = [], ctaButtons = [], className = '', style: externalStyle = {}, ...rest }, ref) => {
    const headerStyle = {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
      padding: `var(--sds-size-space-300) var(--sds-size-space-800)`,
      boxSizing: 'border-box',
      backgroundColor: 'var(--sds-color-background-default-default)',
      borderBottom: `var(--sds-size-stroke-border) solid var(--sds-color-border-default-default)`,
      position: 'sticky',
      top: 0,
      zIndex: 100,
      ...externalStyle,
    };

    const innerStyle = {
      display: 'flex',
      alignItems: 'center',
      width: '100%',
      maxWidth: 1200,
      gap: 'var(--sds-size-space-800)',
    };

    const logoStyle = {
      display: 'flex',
      alignItems: 'center',
      flexShrink: 0,
    };

    const navStyle = {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--sds-size-space-600)',
      flex: 1,
    };

    const navLinkStyle = {
      fontFamily: 'var(--sds-typography-body-font-family)',
      fontWeight: 'var(--sds-typography-body-font-weight-regular)',
      fontSize: 'var(--sds-typography-body-size-medium)',
      lineHeight: 1,
      color: 'var(--sds-color-text-default-default)',
      textDecoration: 'none',
      whiteSpace: 'nowrap',
      cursor: 'pointer',
    };

    const ctaGroupStyle = {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--sds-size-space-300)',
      flexShrink: 0,
    };

    return (
      <header
        ref={ref}
        className={`sds-header ${className}`.trim()}
        style={headerStyle}
        {...rest}
      >
        <div style={innerStyle}>
          {/* 로고 */}
          {logo && <div style={logoStyle}>{logo}</div>}

          {/* 네비게이션 링크 */}
          <nav style={navStyle}>
            {navItems.map((item, index) => (
              <a
                key={index}
                href={item.href || '#'}
                style={navLinkStyle}
                onClick={item.onClick}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA 버튼 */}
          <div style={ctaGroupStyle}>
            {ctaButtons.map((btn, index) => (
              <Button
                key={index}
                label={btn.label}
                variant={btn.variant || 'primary'}
                size="small"
                onClick={btn.onClick}
              />
            ))}
          </div>
        </div>
      </header>
    );
  }
);

Header.displayName = 'Header';

export default Header;
