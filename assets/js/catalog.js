// SphinxForge Theme Catalog & License Configuration
// Edit this file to add/update themes, prices, ratings, or features across all pages.

const SITE_CONFIG = {
    brandName: 'SphinxForge',
    tagline: 'Premium Sphinx Documentation Themes',
    releaseBanner: 'New Release: kabul-sphinx-theme v0.1.0 — Two-Tier Header, Collapsible Rail & Dark Mode',
    featuredInstallCmd: 'pip install kabul_sphinx_theme-0.1.0-py3-none-any.whl',
    copyrightYear: 2026
};

const LICENSE_MULTIPLIERS = {
  unlimited: {
    id: "unlimited",
    label: "Unlimited Projects License (No Resale)",
    multiplier: 1,
    badge: "1x One-Time",
    summary: "Unlimited projects, no resale or redistribution."
  }
};

const PRICING_PLANS = {
    single: {
        tier1: '$35.99',
        tier2: '$39.99',
        tier3: '$68.38'
    },
    bundle: {
        tier1: '$35.99',
        tier2: '$39.99',
        tier3: '$68.38'
    }
};
const BUNDLE_CONFIG = {
    name: 'Both Themes Bundle',
    discountLabel: 'Save 10%',
    regularPrice: 75.98,
    bundlePrice: 68.38,
    polarUrl: 'https://buy.polar.sh/polar_cl_qnEcPfETlY8Qg0Z9tLQI48EPQmVlwLGiUZ9Mf0zq2f8'
};

// Matches the discount codes in your Polar dashboard
const DISCOUNT_CODES = {
    2: { code: 'KHM102S', percent: 10, label: '10% off' },
    3: { code: 'KHM153S', percent: 15, label: '15% off' }
};

// Keys are alphabetically sorted theme IDs joined with '+'
const BUNDLE_LINKS = {
    // 1 theme (0% off) — already live
    'hamza': 'https://buy.polar.sh/polar_cl_QTwBAsOqH9l9H5D54Dob64dAKadOASpaUHZDD4LGOhT',
    'kabul': 'https://buy.polar.sh/polar_cl_dw6NHqLxtBM5tkv28B1Yw4GUVlN3yQ1LJ0UU43jKg3V',
    'mohtat': 'https://buy.polar.sh/polar_cl_ZVPKcQiw1Vi5JfCYVJNGUa4co3gyNdMrZmc3Q20SZ6T',

    // 2 themes (10% off)
    'hamza+mohtat': 'https://buy.polar.sh/polar_cl_qnEcPfETlY8Qg0Z9tLQI48EPQmVlwLGiUZ9Mf0zq2f8',
    'hamza+kabul': 'https://buy.polar.sh/polar_cl_bwEdkDTkrl5hKA2pRaWMwuy5VIp5gj0iVlRcH1oXz9b',
    'kabul+mohtat': 'https://buy.polar.sh/polar_cl_IgwQ8gERAvITj77i0HfPlFEhHbMR8tvh6IFMb3SsRGG',

    // 3 themes (15% off)
    'hamza+kabul+mohtat': 'https://buy.polar.sh/polar_cl_2MqLiigcupNIiSjjoMO5zwkkdp2VLFLwr4UUR2BBfYg'
};

const THEMES = [
        {
            id: 'mohtat',
            name: 'mohtat-sphinx-theme',
            packageName: 'mohtat_sphinx_theme',
            version: '0.1.2',
            wheelFile: 'mohtat_sphinx_theme-0.1.2-py3-none-any.whl',
            installCmd: 'pip install mohtat_sphinx_theme-0.1.2-py3-none-any.whl',
            available: true,
            tagline: 'Three-Column Shell & Command Search',
            description: 'Zero-dependency Sphinx HTML theme with a three-column layout, ScrollSpy right TOC, off-canvas mobile drawers, Auto/Light/Dark modes, tab bar icons, and instant Cmd/Ctrl+K search.',
            price: 35.99,
            demoUrl: 'https://sherullah.com/live-demo/mohtat-theme/index.html',
            polarUrl: 'https://buy.polar.sh/polar_cl_ZVPKcQiw1Vi5JfCYVJNGUa4co3gyNdMrZmc3Q20SZ6T',
            rating: 4.9,
            reviews: 98,
            categories: ['minimalist', 'technical', 'dark-mode'],
            badge: 'Flagship',
            badgeColor: 'bg-indigo-600 text-white',
            accent: '#4f46e5',
            previewBg: 'from-indigo-50 via-white to-slate-50',
            previewDark: false,
            features: [
                'Three-Column Desktop Shell',
                'Auto / Light / Dark Modes',
                'Cmd/Ctrl+K Command Search',
                'Off-Canvas Mobile Drawers',
                'ScrollSpy Right Contents TOC',
                'Tab Bar & Favicon Icons'
            ]
        },
        {
            id: 'hamza',
            name: 'hamza-sphinx-theme',
            packageName: 'hamza_sphinx_theme',
            version: '0.1.2',
            wheelFile: 'hamza_sphinx_theme-0.1.2-py3-none-any.whl',
            installCmd: 'pip install hamza_sphinx_theme-0.1.2-py3-none-any.whl',
            available: true,
            tagline: 'Two-Tier Navigation & Color Presets',
            description: 'Modern, responsive Sphinx HTML theme with a two-tier header, sticky category sub-navbar, collapsible ice-blue sidebar, multi-palette color switcher, dark mode, RTL toggle, and mobile slide drawer.',
            price: 39.99,
            demoUrl: 'https://sherullah.com/live-demo/hamza-theme/index.html',
            polarUrl: 'https://buy.polar.sh/polar_cl_QTwBAsOqH9l9H5D54Dob64dAKadOASpaUHZDD4LGOhT',
            rating: 5.0,
            reviews: 142,
            categories: ['technical', 'dark-mode'],
            badge: 'Bestseller',
            badgeColor: 'bg-emerald-600 text-white',
            accent: '#10b981',
            previewBg: 'from-slate-900 via-slate-800 to-slate-900',
            previewDark: true,
            features: [
                'Two-Tier Sticky Header',
                'Collapsible Ice-Blue Sidebar',
                'Multi-Palette Color Presets',
                'Dark Mode & RTL Toggle',
                'Mobile Slide-Over Drawer',
                'Copyable Code & Admonitions'
            ]
        },
        {
            id: 'kabul',
            name: 'kabul-sphinx-theme',
            packageName: 'kabul_sphinx_theme',
            version: '0.1.0',
            wheelFile: 'kabul_sphinx_theme-0.1.0-py3-none-any.whl',
            installCmd: 'pip install kabul_sphinx_theme-0.1.0-py3-none-any.whl',
            available: true,
            tagline: 'Two-Tier Header & Collapsible Rail',
            description: 'Focused, modern Sphinx HTML theme with a two-tier sticky header, collapsible left navigation rail, light/dark/system theme switcher, right-hand TOC, pluggable icons, and optional extension skins.',
            price: 40,
            demoUrl: 'https://sherullah.com/live-demo/kabul-theme/index.html',
            polarUrl: 'https://buy.polar.sh/polar_cl_dw6NHqLxtBM5tkv28B1Yw4GUVlN3yQ1LJ0UU43jKg3V',
            rating: 4.8,
            reviews: 64,
            categories: ['minimalist', 'technical', 'dark-mode'],
            badge: 'Modern Docs',
            badgeColor: 'bg-slate-900 text-white',
            accent: '#0f172a',
            previewBg: 'from-slate-50 via-white to-slate-100',
            previewDark: false,
            features: [
                'Two-Tier Sticky Header',
                'Collapsible Navigation Rail',
                'Light / Dark / System Switcher',
                'Right-Hand Local TOC',
                'Pluggable Icon System',
                'Optional Extension Skins'
            ]
        },
        {
            id: 'aurora',
            name: 'aurora-sphinx-theme',
            available: false,
            tagline: 'Gradient & Glassmorphism',
            description: 'Eye-catching SaaS documentation theme featuring subtle aurora gradients, interactive tabs, and modern card grids.',
            price: 39,
            demoUrl: '',
            polarUrl: '',
            rating: 4.9,
            reviews: 71,
            categories: ['dark-mode', 'enterprise'],
            badge: 'Popular',
            badgeColor: 'bg-purple-600 text-white',
            accent: '#9333ea',
            previewBg: 'from-indigo-950 via-purple-950 to-slate-900',
            previewDark: true,
            features: [
                'Glassmorphism UI',
                'Interactive Code Tabs',
                'OpenAPI Embeds',
                'Version Switcher',
                'Dark-first Palette',
                'Hero Landing Page'
            ]
        },
        {
            id: 'zenith',
            name: 'zenith-sphinx-theme',
            available: false,
            tagline: 'Enterprise Docs Portal',
            description: 'Multi-product documentation portal built for large organizations managing dozens of versioned APIs and manuals.',
            price: 49,
            demoUrl: '',
            polarUrl: '',
            rating: 5.0,
            reviews: 53,
            categories: ['enterprise', 'technical'],
            badge: 'Enterprise',
            badgeColor: 'bg-slate-900 text-white',
            accent: '#0f172a',
            previewBg: 'from-sky-50 via-white to-indigo-50',
            previewDark: false,
            features: [
                'Multi-product Switcher',
                'Version Dropdowns',
                'Role-based Callouts',
                'Enterprise SSO Hooks',
                'SEO Schema Markup',
                'Priority Support'
            ]
        },
        {
            id: 'docsify',
            name: 'docsify-sphinx-theme',
            available: false,
            tagline: 'Ultra-Lightweight Speed',
            description: 'Blazingly fast, ultra-minimal Sphinx theme that renders full API documentation in under 15KB of CSS.',
            price: 19,
            demoUrl: '',
            polarUrl: '',
            rating: 4.7,
            reviews: 41,
            categories: ['minimalist', 'technical'],
            badge: 'Lite',
            badgeColor: 'bg-sky-600 text-white',
            accent: '#0284c7',
            previewBg: 'from-slate-50 via-white to-sky-50',
            previewDark: false,
            features: [
                '<15KB Total CSS',
                'Instant Page Loads',
                'Clean Autodoc Tables',
                'Keyboard Shortcuts',
                'Zero Dependencies',
                'Dark Mode Ready'
            ]
        }
];
