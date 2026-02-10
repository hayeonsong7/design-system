import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Section from '../components/Section';
import Card from '../components/Card';
import Footer from '../components/Footer';
import Button from '../components/Button';

// ─── SVG 아이콘 (Figma 디자인에서 사용된 아이콘) ───────────────────

const LogoSvg = () => (
  <svg width="23" height="35" viewBox="0 0 24 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 0C2.68629 0 0 2.68629 0 6V12H12C15.3137 12 18 9.31371 18 6C18 2.68629 15.3137 0 12 0H6Z" fill="var(--sds-color-icon-default-default)" />
    <path d="M0 12V18C0 21.3137 2.68629 24 6 24H12V12H0Z" fill="var(--sds-color-icon-default-secondary)" />
    <path d="M0 24V30C0 33.3137 2.68629 36 6 36C9.31371 36 12 33.3137 12 30V24H0Z" fill="var(--sds-color-icon-default-default)" />
    <path d="M12 12H18C21.3137 12 24 14.6863 24 18C24 21.3137 21.3137 24 18 24H12V12Z" fill="var(--sds-color-icon-default-secondary)" />
  </svg>
);

const XIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const InstagramIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

const YouTubeIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

// ─── 커리큘럼 카드 아이콘 ─────────────────────────────────────────

const CodeBracketIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
  </svg>
);

const PenToolIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 19l7-7 3 3-7 7-3-3z" /><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" /><path d="M2 2l7.586 7.586" /><circle cx="11" cy="11" r="2" />
  </svg>
);

const ChartIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" />
  </svg>
);

const ClipboardIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2" />
    <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
  </svg>
);

const MegaphoneIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
  </svg>
);

const UsersIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 00-3-3.87" /><path d="M16 3.13a4 4 0 010 7.75" />
  </svg>
);

// ─── 콘텐츠 데이터 ────────────────────────────────────────────────

const NAV_ITEMS = [
  { label: '커리큘럼', href: '#curriculum' },
  { label: '강사진', href: '#instructors' },
  { label: '커뮤니티', href: '#community' },
  { label: '후기', href: '#reviews' },
  { label: '요금제', href: '#pricing' },
  { label: '문의', href: '#contact' },
];

const CTA_BUTTONS = [
  { label: '커리큘럼 보기', variant: 'neutral' },
  { label: '무료체험 하기', variant: 'primary' },
];

const CURRICULUM_CARDS = [
  {
    icon: <CodeBracketIcon />,
    title: '프론트엔드 개발',
    description: 'React, TypeScript, Next.js 등 최신 프론트엔드 기술 스택을 실습 중심으로 학습합니다. 포트폴리오 프로젝트를 통해 실무 역량을 갖춥니다.',
  },
  {
    icon: <PenToolIcon />,
    title: 'UX/UI 디자인',
    description: '사용자 리서치부터 와이어프레임, 프로토타이핑까지 UX 디자인의 전 과정을 Figma와 함께 체계적으로 배웁니다.',
  },
  {
    icon: <ChartIcon />,
    title: '데이터 분석',
    description: 'Python과 SQL을 활용한 데이터 분석 기초부터 시각화, 머신러닝 입문까지. 데이터 기반 의사결정 능력을 키웁니다.',
  },
  {
    icon: <ClipboardIcon />,
    title: '프로덕트 매니지먼트',
    description: '제품 기획부터 출시, 성장까지 PM의 핵심 역량을 실제 케이스 스터디와 함께 학습합니다. 애자일 방법론도 포함됩니다.',
  },
  {
    icon: <MegaphoneIcon />,
    title: '콘텐츠 마케팅',
    description: 'SEO, 소셜 미디어, 브랜딩 전략까지 디지털 마케팅의 핵심을 배웁니다. 실제 캠페인 기획 실습이 포함됩니다.',
  },
  {
    icon: <UsersIcon />,
    title: '팀 프로젝트 실습',
    description: '다양한 직군의 수강생들과 팀을 이루어 실제 서비스를 기획하고 개발합니다. 협업 경험과 네트워킹을 동시에 쌓으세요.',
  },
];

const SOCIAL_LINKS = [
  { icon: <XIcon />, href: '#', ariaLabel: 'X (Twitter)' },
  { icon: <InstagramIcon />, href: '#', ariaLabel: 'Instagram' },
  { icon: <YouTubeIcon />, href: '#', ariaLabel: 'YouTube' },
  { icon: <LinkedInIcon />, href: '#', ariaLabel: 'LinkedIn' },
];

const FOOTER_LINKS = [
  {
    title: '커리큘럼',
    links: [
      { label: '프론트엔드 개발', href: '#' },
      { label: 'UX/UI 디자인', href: '#' },
      { label: '데이터 분석', href: '#' },
      { label: '프로덕트 매니지먼트', href: '#' },
      { label: '콘텐츠 마케팅', href: '#' },
      { label: '팀 프로젝트', href: '#' },
      { label: '어플리케이션 출시', href: '#' },
    ],
  },
  {
    title: '학습 지원',
    links: [
      { label: '멘토링 프로그램', href: '#' },
      { label: '포트폴리오 리뷰', href: '#' },
      { label: '취업 연계', href: '#' },
      { label: '스터디 그룹', href: '#' },
      { label: '온라인 Q&A', href: '#' },
      { label: '학습 로드맵', href: '#' },
      { label: '강사진 소개', href: '#' },
    ],
  },
  {
    title: '리소스',
    links: [
      { label: '블로그', href: '#' },
      { label: '수강 후기', href: '#' },
      { label: 'FAQ', href: '#' },
      { label: '이용약관', href: '#' },
      { label: '개인정보처리방침', href: '#' },
      { label: '마케팅활용방침', href: '#' },
      { label: '고객센터', href: '#' },
    ],
  },
];

// ─── 랜딩페이지 컴포넌트 ─────────────────────────────────────────

export default function LandingPage() {
  // Panel 이미지 섹션 스타일
  const panelSectionStyle = {
    display: 'flex',
    gap: 'var(--sds-size-space-1200)',
    padding: 'var(--sds-size-space-1600)',
    boxSizing: 'border-box',
    width: '100%',
  };

  const placeholderImageStyle = {
    flex: 1,
    aspectRatio: '4 / 3',
    backgroundColor: 'var(--sds-color-background-neutral-tertiary)',
    borderRadius: 'var(--sds-size-radius-200)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  const placeholderIconStyle = {
    width: 48,
    height: 48,
    color: 'var(--sds-color-icon-default-tertiary)',
  };

  // Card Grid 스타일
  const cardGridStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 'var(--sds-size-space-1200)',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', minHeight: '100vh' }}>
      {/* Header */}
      <Header
        logo={<LogoSvg />}
        navItems={NAV_ITEMS}
        ctaButtons={CTA_BUTTONS}
      />

      {/* Hero Section */}
      <Hero
        title="미래를 설계하는 교육"
        subtitle="실무 중심 커리큘럼으로 성장하세요"
      >
        <Button label="커리큘럼 보기" variant="neutral" />
        <Button label="수강신청" variant="primary" />
      </Hero>

      {/* Panel Image Double */}
      <div style={panelSectionStyle}>
        <div style={placeholderImageStyle}>
          <svg style={placeholderIconStyle} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <polyline points="21 15 16 10 5 21" />
          </svg>
        </div>
        <div style={placeholderImageStyle}>
          <svg style={placeholderIconStyle} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <polyline points="21 15 16 10 5 21" />
          </svg>
        </div>
      </div>

      {/* Card Grid - 커리큘럼 소개 */}
      <Section
        id="curriculum"
        padding="1200"
        heading="커리큘럼 소개"
        subheading="당신의 목표에 맞는 과정을 선택하세요"
      >
        <div style={cardGridStyle}>
          {CURRICULUM_CARDS.map((card, index) => (
            <Card
              key={index}
              icon={card.icon}
              title={card.title}
              description={card.description}
              direction="horizontal"
            />
          ))}
        </div>
      </Section>

      {/* Footer */}
      <Footer
        logo={<LogoSvg />}
        socialLinks={SOCIAL_LINKS}
        linkColumns={FOOTER_LINKS}
      />
    </div>
  );
}
