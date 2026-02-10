import React from 'react';
import '../styles/variables.css';

/**
 * IconButton 컴포넌트
 *
 * Figma 디자인 시스템 기반 아이콘 전용 버튼 컴포넌트
 * 모든 색상은 CSS Custom Properties(--sds-*) 변수를 통해 관리됩니다.
 *
 * @example
 * <IconButton icon={<StarIcon />} variant="primary" size="medium" />
 * <IconButton icon={<CloseIcon />} variant="neutral" size="small" disabled />
 */

// ─── 스타일 매핑 ────────────────────────────────────────────────

const variantStyles = {
  primary: {
    base: {
      background: 'var(--sds-color-background-brand-default)',
      border: 'var(--sds-color-border-brand-default)',
      iconColor: 'var(--sds-color-icon-brand-on-brand)',
    },
    hover: {
      background: 'var(--sds-color-background-brand-hover)',
      border: 'var(--sds-color-border-brand-default)',
      iconColor: 'var(--sds-color-icon-brand-on-brand)',
    },
  },
  neutral: {
    base: {
      background: 'var(--sds-color-background-default-secondary)',
      border: 'var(--sds-color-border-default-default)',
      iconColor: 'var(--sds-color-icon-default-default)',
    },
    hover: {
      background: 'var(--sds-color-background-default-secondary-hover)',
      border: 'var(--sds-color-border-default-default)',
      iconColor: 'var(--sds-color-icon-default-default)',
    },
  },
  subtle: {
    base: {
      background: 'transparent',
      border: 'transparent',
      iconColor: 'var(--sds-color-icon-default-default)',
    },
    hover: {
      background: 'var(--sds-color-background-default-default-hover)',
      border: 'transparent',
      iconColor: 'var(--sds-color-icon-default-default)',
    },
  },
};

const disabledStyle = {
  background: 'var(--sds-color-background-disabled-default)',
  border: 'var(--sds-color-border-disabled-default)',
  iconColor: 'var(--sds-color-icon-disabled-default)',
};

const sizeMap = {
  medium: {
    buttonSize: 44,
    padding: 'var(--sds-size-space-300)',
    iconSize: 20,
  },
  small: {
    buttonSize: 36,
    padding: 'var(--sds-size-space-200)',
    iconSize: 20,
  },
};

// ─── 컴포넌트 ───────────────────────────────────────────────────

const IconButton = React.forwardRef(
  (
    {
      icon,
      variant = 'primary',
      size = 'medium',
      disabled = false,
      onClick,
      ariaLabel = '',
      className = '',
      style: externalStyle = {},
      ...rest
    },
    ref
  ) => {
    const [isHovered, setIsHovered] = React.useState(false);

    // 현재 상태에 따른 스타일 결정
    const currentVariant = variantStyles[variant] || variantStyles.primary;
    const currentSize = sizeMap[size] || sizeMap.medium;
    const activeStyle = disabled
      ? disabledStyle
      : isHovered
        ? currentVariant.hover
        : currentVariant.base;

    const buttonStyle = {
      // 레이아웃
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      position: 'relative',
      boxSizing: 'border-box',

      // 크기 - 원형 버튼
      width: currentSize.buttonSize,
      height: currentSize.buttonSize,
      padding: currentSize.padding,
      borderRadius: 'var(--sds-size-radius-full)',
      borderWidth: 'var(--sds-size-stroke-border)',
      borderStyle: 'solid',

      // 색상
      backgroundColor: activeStyle.background,
      borderColor: activeStyle.border,
      color: activeStyle.iconColor,

      // 인터랙션
      cursor: disabled ? 'not-allowed' : 'pointer',
      userSelect: 'none',
      transition: 'background-color 150ms ease, border-color 150ms ease',

      ...externalStyle,
    };

    const iconWrapperStyle = {
      width: currentSize.iconSize,
      height: currentSize.iconSize,
      flexShrink: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'inherit',
    };

    return (
      <button
        ref={ref}
        className={`sds-icon-button sds-icon-button--${variant} sds-icon-button--${size} ${disabled ? 'sds-icon-button--disabled' : ''} ${className}`.trim()}
        style={buttonStyle}
        disabled={disabled}
        onClick={disabled ? undefined : onClick}
        onMouseEnter={() => !disabled && setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-label={ariaLabel}
        {...rest}
      >
        <span style={iconWrapperStyle}>{icon}</span>
      </button>
    );
  }
);

IconButton.displayName = 'IconButton';

export default IconButton;
