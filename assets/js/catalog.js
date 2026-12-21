// SphinxForge Theme Catalog & License Configuration
// Edit this file to add/update themes, prices, ratings, or features across all pages.

const SITE_CONFIG = {
    brandName: 'SphinxForge',
    tagline: 'Premium Sphinx Documentation Themes',
    releaseBanner: 'New Release: mohtat-sphinx-theme v0.1.2 & hamza-sphinx-theme v0.1.2 wheels on Polar',
    featuredInstallCmd: 'pip install mohtat_sphinx_theme-0.1.2-py3-none-any.whl',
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

const THEMES = [
    {
        id: 'mohtat',
        name: 'mohtat-sphinx-theme',
        packageName: 'mohtat_sphinx_theme',
        version: '0.1.2',
        wheelFile: 'mohtat_sphinx_theme-0.1.2-py3-none-any.whl',
        installCmd: 'pip install mohtat_sphinx_theme-0.1.2-py3-none-any.whl',
        available: true,
        tagline: 'Flagship Modern Docs',
        description: 'Clean, modern, high-contrast theme with dual light/dark mode, crisp typography, and polished API reference layouts.',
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
            'Dual Light / Dark Mode',
            'API Reference Layouts',
            'Sphinx 7+ & 8+ Ready',
            'Copyable Code Blocks',
            'WCAG AA Accessibility',
            'Custom CSS Variables'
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
        tagline: 'Developer-First Powerhouse',
        description: 'Sleek developer-focused theme with collapsible multi-level navigation, integrated search, and vibrant syntax highlighting.',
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
            'Multi-level Sidebar',
            'Instant Client Search',
            'Vibrant Syntax Theme',
            'MyST Markdown Ready',
            'Sticky Right TOC',
            'Mobile Slide Drawer'
        ]
    },
    {
        id: 'kabul',
        name: 'kabul-sphinx-theme',
        available: false,
        tagline: 'Minimalist & Editorial',
        description: 'Distraction-free editorial layout crafted for SDK guides, engineering handbooks, and readable long-form tutorials.',
        price: 24,
        demoUrl: '',
        polarUrl: '',
        rating: 4.8,
        reviews: 64,
        categories: ['minimalist'],
        badge: 'New',
        badgeColor: 'bg-amber-500 text-white',
        accent: '#d97706',
        previewBg: 'from-amber-50 via-white to-orange-50',
        previewDark: false,
        features: [
            'Editorial Typography',
            'Zero-bloat CSS',
            'Reading Progress Bar',
            'Print-friendly Styles',
            'RTL Language Support',
            'Custom Admonitions'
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
