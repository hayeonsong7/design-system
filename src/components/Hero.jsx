import React from 'react';

/**
 * Hero 컴포넌트
 *
 * 페이지 상단 히어로 섹션 - 배경 이미지/컬러 위에 타이틀, 서브타이틀, 버튼 그룹
 * Figma 디자인 시스템 토큰을 사용합니다.
 *
 * @example
 * <Hero title="미래를 설계하는 교육" subtitle="실무 중심 커리큘럼으로 성장하세요">
 *   <Button label="커리큘럼 보기" variant="neutral" />
 *   <Button label="수강신청" variant="primary" />
 * </Hero>
 */

const Hero = React.forwardRef(
  (
    {
      title,
      subtitle,
      children,
      backgroundImage,
      backgroundColor,
      align = 'center',
      className = '',
      style: externalStyle = {},
      ...rest
    },
    ref
  ) => {
    const heroStyle = {
      display: 'flex',
      flexDirection: 'column',
      alignItems: align === 'center' ? 'center' : 'flex-start',
      justifyContent: 'center',
      width: '100%',
      minHeight: 480,
      padding: `var(--sds-size-space-4000) var(--sds-size-space-800)`,
      boxSizing: 'border-box',
      backgroundColor: backgroundColor || 'var(--sds-color-background-default-secondary)',
      backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      position: 'relative',
      overflow: 'hidden',
      ...externalStyle,
    };

    const titleStyle = {
      fontFamily: 'var(--sds-typography-title-hero-font-family)',
      fontWeight: 'var(--sds-typography-title-hero-font-weight)',
      fontSize: 'var(--sds-typography-title-hero-size)',
      lineHeight: 1.2,
      letterSpacing: '-3px',
      color: 'var(--sds-color-text-default-default)',
      margin: 0,
      textAlign: align,
    };

    const subtitleStyle = {
      fontFamily: 'var(--sds-typography-subtitle-font-family)',
      fontWeight: 'var(--sds-typography-subtitle-font-weight)',
      fontSize: 'var(--sds-typography-subtitle-size-base)',
      lineHeight: 1.2,
      letterSpacing: '0px',
      color: 'var(--sds-color-text-default-secondary)',
      margin: 0,
      marginTop: 'var(--sds-size-space-400)',
      textAlign: align,
    };

    const buttonGroupStyle = {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--sds-size-space-300)',
      marginTop: 'var(--sds-size-space-800)',
    };

    return (
      <div
        ref={ref}
        className={`sds-hero ${className}`.trim()}
        style={heroStyle}
        {...rest}
      >
        {title && <h1 style={titleStyle}>{title}</h1>}
        {subtitle && <p style={subtitleStyle}>{subtitle}</p>}
        {children && <div style={buttonGroupStyle}>{children}</div>}
      </div>
    );
  }
);

Hero.displayName = 'Hero';

export default Hero;
