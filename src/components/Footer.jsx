import React from 'react';

/**
 * Footer 컴포넌트
 *
 * 페이지 하단 푸터 - 로고, 소셜 아이콘, 링크 컬럼으로 구성
 * Figma 디자인 시스템 토큰을 사용합니다.
 *
 * @example
 * <Footer
 *   logo={<LogoSvg />}
 *   socialLinks={[{ icon: <XIcon />, href: '#', ariaLabel: 'X' }]}
 *   linkColumns={[
 *     { title: '커리큘럼', links: [{ label: '프론트엔드 개발', href: '#' }] },
 *   ]}
 * />
 */

const Footer = React.forwardRef(
  (
    {
      logo,
      socialLinks = [],
      linkColumns = [],
      className = '',
      style: externalStyle = {},
      ...rest
    },
    ref
  ) => {
    const footerStyle = {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 'var(--sds-size-space-400)',
      width: '100%',
      padding: `var(--sds-size-space-800) var(--sds-size-space-800) var(--sds-size-space-4000)`,
      boxSizing: 'border-box',
      backgroundColor: 'var(--sds-color-background-default-default)',
      borderTop: `var(--sds-size-stroke-border) solid var(--sds-color-border-default-default)`,
      overflow: 'hidden',
      ...externalStyle,
    };

    const brandColumnStyle = {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--sds-size-space-600)',
      minWidth: 240,
      width: 262,
      flexShrink: 0,
    };

    const socialRowStyle = {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--sds-size-space-400)',
    };

    const socialIconStyle = {
      width: 24,
      height: 24,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--sds-color-icon-default-default)',
      cursor: 'pointer',
    };

    const linkColumnStyle = {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--sds-size-space-300)',
      width: 262,
      flexShrink: 0,
    };

    const columnTitleStyle = {
      fontFamily: 'var(--sds-typography-body-font-family)',
      fontWeight: 'var(--sds-typography-body-font-weight-strong)',
      fontSize: 'var(--sds-typography-body-size-medium)',
      lineHeight: 1.4,
      color: 'var(--sds-color-text-default-default)',
      margin: 0,
      paddingBottom: 'var(--sds-size-space-400)',
    };

    const linkStyle = {
      fontFamily: 'var(--sds-typography-body-font-family)',
      fontWeight: 'var(--sds-typography-body-font-weight-regular)',
      fontSize: 'var(--sds-typography-body-size-medium)',
      lineHeight: 1.4,
      color: 'var(--sds-color-text-default-default)',
      textDecoration: 'none',
      cursor: 'pointer',
      whiteSpace: 'nowrap',
    };

    return (
      <footer
        ref={ref}
        className={`sds-footer ${className}`.trim()}
        style={footerStyle}
        {...rest}
      >
        {/* 브랜드 컬럼: 로고 + 소셜 아이콘 */}
        <div style={brandColumnStyle}>
          {logo && <div>{logo}</div>}
          {socialLinks.length > 0 && (
            <div style={socialRowStyle}>
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href || '#'}
                  style={socialIconStyle}
                  aria-label={social.ariaLabel}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          )}
        </div>

        {/* 링크 컬럼 */}
        {linkColumns.map((column, colIndex) => (
          <div key={colIndex} style={linkColumnStyle}>
            {column.title && <p style={columnTitleStyle}>{column.title}</p>}
            {column.links.map((link, linkIndex) => (
              <a
                key={linkIndex}
                href={link.href || '#'}
                style={linkStyle}
                onClick={link.onClick}
              >
                {link.label}
              </a>
            ))}
          </div>
        ))}
      </footer>
    );
  }
);

Footer.displayName = 'Footer';

export default Footer;
