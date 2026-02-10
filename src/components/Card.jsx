import React from 'react';

/**
 * Card 컴포넌트
 *
 * 아이콘 + 제목 + 설명으로 구성된 카드
 * Figma 디자인 시스템 토큰을 사용합니다.
 *
 * @example
 * <Card
 *   icon={<CodeIcon />}
 *   title="프론트엔드 개발"
 *   description="React, TypeScript, Next.js 등 최신 기술을 배웁니다."
 *   direction="horizontal"
 * />
 */

const Card = React.forwardRef(
  (
    {
      icon,
      title,
      description,
      direction = 'horizontal',
      className = '',
      style: externalStyle = {},
      ...rest
    },
    ref
  ) => {
    const isHorizontal = direction === 'horizontal';

    const cardStyle = {
      display: 'flex',
      flexDirection: isHorizontal ? 'row' : 'column',
      alignItems: isHorizontal ? 'flex-start' : 'center',
      gap: 'var(--sds-size-space-600)',
      padding: 'var(--sds-size-space-800)',
      boxSizing: 'border-box',
      backgroundColor: 'var(--sds-color-background-default-default)',
      borderRadius: 'var(--sds-size-radius-400)',
      border: `var(--sds-size-stroke-border) solid var(--sds-color-border-default-default)`,
      flex: '1 1 calc(33.333% - var(--sds-size-space-800))',
      minWidth: 280,
      ...externalStyle,
    };

    const iconWrapperStyle = {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      width: 40,
      height: 40,
      color: 'var(--sds-color-icon-default-default)',
    };

    const contentStyle = {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--sds-size-space-300)',
      flex: 1,
    };

    const titleStyle = {
      fontFamily: 'var(--sds-typography-heading-font-family)',
      fontWeight: 'var(--sds-typography-heading-font-weight)',
      fontSize: 'var(--sds-typography-body-size-medium)',
      lineHeight: 1.4,
      color: 'var(--sds-color-text-default-default)',
      margin: 0,
    };

    const descriptionStyle = {
      fontFamily: 'var(--sds-typography-body-font-family)',
      fontWeight: 'var(--sds-typography-body-font-weight-regular)',
      fontSize: 'var(--sds-typography-body-size-medium)',
      lineHeight: 1.4,
      color: 'var(--sds-color-text-default-secondary)',
      margin: 0,
    };

    return (
      <div
        ref={ref}
        className={`sds-card sds-card--${direction} ${className}`.trim()}
        style={cardStyle}
        {...rest}
      >
        {icon && <div style={iconWrapperStyle}>{icon}</div>}
        <div style={contentStyle}>
          {title && <h3 style={titleStyle}>{title}</h3>}
          {description && <p style={descriptionStyle}>{description}</p>}
        </div>
      </div>
    );
  }
);

Card.displayName = 'Card';

export default Card;
