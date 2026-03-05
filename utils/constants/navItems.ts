// constants/navItems.ts or a composable like useNavItems.ts

export const ALL_NAV_ITEMS = [
    // Public routes
    { path: '/home', label: 'Home', icon: '/assets/menu-icons/icon-home.svg', iconactive: '/assets/menu-icons/icon-home-active.svg', roles: ['public'] },
    { path: '/jobs', label: 'Job Market', icon: '/assets/menu-icons/icon-jobmarket.svg', iconactive: '/assets/menu-icons/icon-jobmarket-active.svg', roles: ['public', 'candidate'] },
    { path: '/talent', label: 'Talent Market', icon: '/assets/menu-icons/icon-talent-market.svg', iconactive: '/assets/menu-icons/icon-talent-market-active.svg', roles: ['public', 'company'] },
    { path: '/pricing', label: 'Pricing', icon: '/assets/menu-icons/icon-pricing.svg', iconactive: '/assets/menu-icons/icon-pricing-active.svg', roles: ['public'] },
    { path: '/howitwork', label: 'How It Works', icon: '/assets/menu-icons/icon-wowitworks.svg', iconactive: '/assets/menu-icons/icon-wowitworks-active.svg', roles: ['public'] },

    // Candidate-only
    { path: '/my-interviews', label: 'My Interviews', icon: '/assets/menu-icons/icon-talent-market.svg', iconactive: '/assets/menu-icons/icon-talent-market-active.svg', roles: ['candidate'] },
    { path: '/invitations', label: 'Interview Invitations', icon: '/assets/menu-icons/icon-talent-market.svg', iconactive: '/assets/menu-icons/icon-talent-market-active.svg', roles: ['candidate'] },
    { path: '/mock-interviews', label: 'Mock Interviews', icon: '/assets/menu-icons/icon-wowitworks.svg', iconactive: '/assets/menu-icons/icon-wowitworks-active.svg', roles: ['candidate'] },
    { path: '/my-profile', label: 'My Smart Profile', icon: '/assets/menu-icons/icon-talent-market.svg', iconactive: '/assets/menu-icons/icon-talent-market-active.svg', roles: ['candidate'] },

    // Company-only
    { path: '/interview-results', label: 'Interview Results', icon: '', iconactive: '', roles: ['company'] },
    { path: '/qualified-talent', label: 'Qualified Talent', icon: '', iconactive: '', roles: ['company'] },
    { path: '/jobs', label: 'Job Listings', icon: '/assets/menu-icons/icon-jobmarket.svg', iconactive: '/assets/menu-icons/icon-jobmarket-active.svg', roles: ['company'] },
    { path: '/team-setting', label: 'Team Setting', icon: '', iconactive: '', roles: ['company'] },
]
