/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx,ts,tsx}',
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        border: {
          DEFAULT: 'var(--color-border-default)',
          strong: 'var(--color-border-strong)',
        },
        text: {
          bold: 'var(--color-text-bold)',
          default: 'var(--color-text-default)',
          subtle: 'var(--color-text-subtle)',
          subtler: 'var(--color-text-subtler)',
          'on-primary': 'var(--color-text-on-primary)',
          'on-inverse': 'var(--color-text-on-inverse)',
        },
        background: {
          default: 'var(--color-background-default)',
          subtle: 'var(--color-background-subtle)',
        },
        surface: {
          default: 'var(--color-surface-default)',
          'primary-subtle': 'var(--color-surface-primary-subtle)',
          inverse: 'var(--color-surface-inverse)',
        },
        action: {
          primary: 'var(--color-action-primary)',
          'primary-hover': 'var(--color-action-primary-hover)',
          'primary-pressed': 'var(--color-action-primary-pressed)',
        },
        status: {
          success: 'var(--color-status-success)',
          warning: 'var(--color-status-warning)',
          danger: 'var(--color-status-danger)',
          information: 'var(--color-status-information)',
        },
        // 보관소(은하수) 전용 고정 다크 테마 — playful-todolist-ko.md 섹션 12.
        // 사용: bg-vault-sky-deep, text-vault-foreground 등. app/vault, components/vault 밖에서는 쓰지 않는다.
        vault: {
          'sky-deep': 'var(--color-vault-sky-deep)',
          'sky-mid': 'var(--color-vault-sky-mid)',
          'sky-violet': 'var(--color-vault-sky-violet)',
          'sky-glow': 'var(--color-vault-sky-glow)',
          foreground: 'var(--color-vault-foreground)',
          'muted-foreground': 'var(--color-vault-muted-foreground)',
          faint: 'var(--color-vault-faint)',
          amber: 'var(--color-vault-amber)',
          'amber-soft': 'var(--color-vault-amber-soft)',
          'jelly-a': 'var(--color-vault-jelly-a)',
          'jelly-b': 'var(--color-vault-jelly-b)',
          'jelly-c': 'var(--color-vault-jelly-c)',
          white: 'var(--color-vault-white)',
          black: 'var(--color-vault-black)',
          'mascot-bg': 'var(--color-vault-mascot-bg)',
          'link-line': 'var(--color-vault-link-line)',
        },
      },
      spacing: {
        '4px': 'var(--spacing-4)',
        '8px': 'var(--spacing-8)',
        '12px': 'var(--spacing-12)',
        '16px': 'var(--spacing-16)',
        '20px': 'var(--spacing-20)',
        '24px': 'var(--spacing-24)',
        '32px': 'var(--spacing-32)',
        '48px': 'var(--spacing-48)',
        '64px': 'var(--spacing-64)',
      },
      borderRadius: {
        4: 'var(--radius-4)',
        8: 'var(--radius-8)',
        12: 'var(--radius-12)',
        16: 'var(--radius-16)',
        24: 'var(--radius-24)',
        32: 'var(--radius-32)',
        full: 'var(--radius-full)',
      },
      fontFamily: {
        base: ['var(--font-family-base)'],
      },
      fontSize: {
        12: ['var(--font-size-12)', { lineHeight: 'var(--line-height-body)' }],
        14: ['var(--font-size-14)', { lineHeight: 'var(--line-height-body)' }],
        15: ['var(--font-size-15)', { lineHeight: 'var(--line-height-body)' }],
        17: ['var(--font-size-17)', { lineHeight: 'var(--line-height-body)' }],
        20: ['var(--font-size-20)', { lineHeight: 'var(--line-height-heading)' }],
        24: ['var(--font-size-24)', { lineHeight: 'var(--line-height-heading)' }],
        32: ['var(--font-size-32)', { lineHeight: 'var(--line-height-heading)' }],
        40: ['var(--font-size-40)', { lineHeight: 'var(--line-height-heading)' }],
        50: ['var(--font-size-50)', { lineHeight: 'var(--line-height-heading)' }],
        66: ['var(--font-size-66)', { lineHeight: 'var(--line-height-heading)' }],
        // 보관소 전용 사이즈 (기존 10종 스케일과 별도, 시안 값 그대로)
        'vault-12': ['var(--font-size-vault-12)', { lineHeight: 'var(--line-height-body)' }],
        'vault-13': ['var(--font-size-vault-13)', { lineHeight: 'var(--line-height-body)' }],
        'vault-26': ['var(--font-size-vault-26)', { lineHeight: 'var(--line-height-heading)' }],
      },
      letterSpacing: {
        default: 'var(--letter-spacing-default)',
      },
      // 로딩 모션 — playful-todolist-ko.md 섹션 7-1 참조
      keyframes: {
        'mascot-jump': {
          '0%, 60%, 100%': { transform: 'translateY(0)' },
          '30%': { transform: 'translateY(-12px)' }, // spacing/12 값과 정렬
        },
        'loader-pulse': {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '1' },
        },
        // 온보딩 쪼개기 시연 파티클 — 이동량은 CSS 변수(--demo-dx/--demo-dy)로 주입 (md 7-2)
        'demo-particle': {
          '0%': { opacity: '1', transform: 'translate(0, 0) rotate(0deg)' },
          '100%': { opacity: '0', transform: 'translate(var(--demo-dx), var(--demo-dy)) rotate(45deg)' },
        },
        // 온보딩 시연 순차 체크 — 체크마크 살짝 통통한 scale-in (md 7-2)
        'demo-check-pop': {
          '0%': { transform: 'scale(0)' },
          '70%': { transform: 'scale(1.15)' },
          '100%': { transform: 'scale(1)' },
        },
        // 별 조각 획득 팝업 — 조각이 뿅하고 튀어나오는 등장 (M3)
        'jelly-pop': {
          '0%': { transform: 'scale(0) rotate(-20deg)', opacity: '0' },
          '60%': { transform: 'scale(1.2) rotate(6deg)', opacity: '1' },
          '100%': { transform: 'scale(1) rotate(0deg)', opacity: '1' },
        },
        // 별자리 완성/로그인 보너스 팝업 — 캐릭터 젤리들이 옆으로 계속 지나감(목록을 2벌 이어붙여 -50%까지만 이동하면 끊김 없음)
        'jelly-marquee': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'mascot-jump': 'mascot-jump 700ms ease-in-out infinite',
        'loader-pulse': 'loader-pulse 900ms ease-in-out infinite',
        'demo-particle': 'demo-particle 600ms ease-out forwards',
        'demo-check-pop': 'demo-check-pop 180ms ease-out forwards',
        'jelly-pop': 'jelly-pop 520ms cubic-bezier(0.34,1.56,0.64,1) both',
        'jelly-marquee': 'jelly-marquee 14s linear infinite',
      },
    },
  },
  plugins: [],
};
