import React from 'react';

/**
 * Section 컴포넌트
 *
 * 페이지 섹션을 감싸는 레이아웃 래퍼
 * Figma 디자인 시스템의 padding / heading / subheading 토큰을 사용합니다.
 *
 * @example
 * <Section padding="1200" heading="커리큘럼 소개" subheading="과정을 선택하세요">
 *   {children}
 * </Section>
 */

const paddingMap = {
  800: 'var(--sds-size-space-800)',
  1200: 'var(--sds-size-space-1200)',
  1600: 'var(--sds-size-space-1600)',
};

const Section = React.forwardRef(
  ({ children, padding = '1200', heading, subheading, className = '', style: externalStyle = {}, ...rest }, ref) => {
    const sectionStyle = {
      width: '100%',
      padding: paddingMap[padding] || paddingMap['1200'],
      boxSizing: 'border-box',
      ...externalStyle,
    };

    const headingStyle = {
      fontFamily: 'var(--sds-typography-heading-font-family)',
      fontWeight: 'var(--sds-typography-heading-font-weight)',
      fontSize: 'var(--sds-typography-heading-size-base)',
      lineHeight: 1.2,
      letterSpacing: '-2px',
      color: 'var(--sds-color-text-default-default)',
      margin: 0,
    };

    const subheadingStyle = {
      fontFamily: 'var(--sds-typography-subheading-font-family)',
      fontWeight: 'var(--sds-typography-subheading-font-weight)',
      fontSize: 'var(--sds-typography-subheading-size-medium)',
      lineHeight: 1.2,
      letterSpacing: '0px',
      color: 'var(--sds-color-text-default-secondary)',
      margin: 0,
      marginTop: 'var(--sds-size-space-300)',
    };

    return (
      <section
        ref={ref}
        className={`sds-section ${className}`.trim()}
        style={sectionStyle}
        {...rest}
      >
        {(heading || subheading) && (
          <div style={{ marginBottom: 'var(--sds-size-space-1200)' }}>
            {heading && <h2 style={headingStyle}>{heading}</h2>}
            {subheading && <p style={subheadingStyle}>{subheading}</p>}
          </div>
        )}
        {children}
      </section>
    );
  }
);

Section.displayName = 'Section';

export default Section;
