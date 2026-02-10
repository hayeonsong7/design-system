import React from 'react';
import '../styles/variables.css';

/**
 * Button 컴포넌트
 *
 * Figma 디자인 시스템 기반 버튼 컴포넌트
 * 모든 색상은 CSS Custom Properties(--sds-*) 변수를 통해 관리됩니다.
 *
 * @example
 * <Button label="확인" variant="primary" size="medium" />
 * <Button label="삭제" variant="danger" size="small" iconStart={<TrashIcon />} />
 * <Button label="취소" variant="subtle" disabled />
 */

// ─── 스타일 매핑 ────────────────────────────────────────────────

const variantStyles = {
  primary: {
    base: {
      background: 'var(--sds-color-background-brand-default)',
      border: 'var(--sds-color-border-brand-default)',
      color: 'var(--sds-color-text-brand-on-brand)',
      iconColor: 'var(--sds-color-icon-brand-on-brand)',
    },
    hover: {
      background: 'var(--sds-color-background-brand-hover)',
      border: 'var(--sds-color-border-brand-default)',
      color: 'var(--sds-color-text-brand-on-brand)',
      iconColor: 'var(--sds-color-icon-brand-on-brand)',
    },
  },
  neutral: {
    base: {
      background: 'var(--sds-color-background-neutral-tertiary)',
      border: 'var(--sds-color-border-neutral-secondary)',
      color: 'var(--sds-color-text-default-default)',
      iconColor: 'var(--sds-color-icon-default-default)',
    },
    hover: {
      background: 'var(--sds-color-background-neutral-tertiary-hover)',
      border: 'var(--sds-color-border-neutral-secondary)',
      color: 'var(--sds-color-text-default-default)',
      iconColor: 'var(--sds-color-icon-default-default)',
    },
  },
  subtle: {
    base: {
      background: 'transparent',
      border: 'transparent',
      color: 'var(--sds-color-text-neutral-default)',
      iconColor: 'var(--sds-color-icon-default-default)',
    },
    hover: {
      background: 'transparent',
      border: 'var(--sds-color-border-default-default)',
      color: 'var(--sds-color-text-default-default)',
      iconColor: 'var(--sds-color-icon-default-default)',
    },
  },
  danger: {
    base: {
      background: 'var(--sds-color-background-danger-default)',
      border: 'var(--sds-color-border-danger-secondary)',
      color: 'var(--sds-color-text-danger-on-danger)',
      iconColor: 'var(--sds-color-icon-danger-on-danger)',
    },
    hover: {
      background: 'var(--sds-color-background-danger-hover)',
      border: 'var(--sds-color-border-danger-default)',
      color: 'var(--sds-color-text-danger-on-danger)',
      iconColor: 'var(--sds-color-icon-danger-on-danger)',
    },
  },
  'danger-subtle': {
    base: {
      background: 'transparent',
      border: 'transparent',
      color: 'var(--sds-color-text-danger-default)',
      iconColor: 'var(--sds-color-icon-danger-default)',
    },
    hover: {
      background: 'var(--sds-color-background-danger-tertiary-hover)',
      border: 'var(--sds-color-border-danger-default)',
      color: 'var(--sds-color-text-danger-default)',
      iconColor: 'var(--sds-color-icon-danger-default)',
    },
  },
};

const disabledStyle = {
  background: 'var(--sds-color-background-disabled-default)',
  border: 'var(--sds-color-border-disabled-default)',
  color: 'var(--sds-color-text-disabled-on-disabled)',
  iconColor: 'var(--sds-color-icon-disabled-default)',
};

const sizeMap = {
  medium: {
    padding: 'var(--sds-size-space-300)',
    fontSize: 'var(--sds-typography-body-size-medium)',
    iconSize: 16,
  },
  small: {
    padding: 'var(--sds-size-space-200)',
    fontSize: 'var(--sds-typography-body-size-medium)',
    iconSize: 16,
  },
};

// ─── 컴포넌트 ───────────────────────────────────────────────────

const Button = React.forwardRef(
  (
    {
      label = 'Button',
      variant = 'primary',
      size = 'medium',
      disabled = false,
      iconStart = null,
      iconEnd = null,
      onClick,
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
      gap: 'var(--sds-size-space-200)',
      overflow: 'hidden',
      position: 'relative',
      boxSizing: 'border-box',

      // 크기
      padding: currentSize.padding,
      borderRadius: 'var(--sds-size-radius-200)',
      borderWidth: 'var(--sds-size-stroke-border)',
      borderStyle: 'solid',

      // 색상
      backgroundColor: activeStyle.background,
      borderColor: activeStyle.border,
      color: activeStyle.color,

      // 타이포그래피
      fontFamily: 'var(--sds-typography-body-font-family)',
      fontWeight: 'var(--sds-typography-body-font-weight-regular)',
      fontSize: currentSize.fontSize,
      lineHeight: 1,
      letterSpacing: 0,
      fontStyle: 'normal',

      // 인터랙션
      cursor: disabled ? 'not-allowed' : 'pointer',
      userSelect: 'none',
      transition: 'background-color 150ms ease, border-color 150ms ease, color 150ms ease',

      ...externalStyle,
    };

    const iconStyle = {
      width: currentSize.iconSize,
      height: currentSize.iconSize,
      flexShrink: 0,
      color: activeStyle.iconColor,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    };

    return (
      <button
        ref={ref}
        className={`sds-button sds-button--${variant} sds-button--${size} ${disabled ? 'sds-button--disabled' : ''} ${className}`.trim()}
        style={buttonStyle}
        disabled={disabled}
        onClick={disabled ? undefined : onClick}
        onMouseEnter={() => !disabled && setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        {...rest}
      >
        {iconStart && <span style={iconStyle}>{iconStart}</span>}
        <span>{label}</span>
        {iconEnd && <span style={iconStyle}>{iconEnd}</span>}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
