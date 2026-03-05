<template>
    <nav class="navbar navbar-expand-lg bg-body-tertiary nenzy-header">
        <div class="container position-relative">
            <!-- Logo -->
            <NuxtLink to="/" class="header__logo">
                <img src="/assets/logo.png" alt="Nenzy.ai logo" class="header__logo-image">
            </NuxtLink>

            <!-- Desktop Navigation -->
            <nav class="header__nav">
                <ul class="header__nav-list">
                    <li v-for="item in mainNavItems" :key="item.path" class="header__nav-item">
                        <NuxtLink :to="item.path" :class="['header__nav-link', { 'header__nav-link--active': $route.path === item.path }]">
                            <!-- <img v-if="item.icon" :src="item.icon" alt="nav item icon" class="header__nav-icon" /> -->
                            <img 
                                :src="$route.path === item.path ? item.iconactive : item.icon" 
                                alt="nav item icon" 
                                class="header__nav-icon" 
                            />
                            <span>{{ item.label }}</span>
                        </NuxtLink>
                    </li>
                    <li class="header__nav-item">
                        <NuxtLink @click="handleGetSubscription" class='more-link header__nav-link' data-bs-toggle="offcanvas" href="#menu-drawer" role="button" aria-controls="offcanvasExample">
                            <img 
                                src="/assets/menu-icons/icon-menu.svg" 
                                alt="nav item icon" 
                                class="header__nav-icon" 
                            />
                            <span>More</span>
                        </NuxtLink>
                    </li>
                </ul>
            </nav>

            <!-- Auth Section -->
            <div class="header__auth right-header">
                <template v-if="isAuthenticated">
                    <div class="header__notification">
                        <img src="/assets/menu-icons/bell.png" alt="Notifications" class="header__notification-icon" />
                        <span class="header__notification-badge">2</span>
                    </div>

                    <!-- Profile Section -->
                    <div class="header__profile">
                        <div class="header__profile-info">
                            <span class="header__profile-name">{{ user?.name }}</span>
                            <!-- <span class="header__profile-usage"><label>Mock Usage:</label> 3/10</span> -->
                        </div>
                        <div class="header__profile-avatar">
                            <span v-if="!userProfileImage" class="header__profile-initials">{{ userInitials }}</span>
                            <img v-else :src="userProfileImage" alt="Profile" class="header__profile-image" />
                        </div>
                    </div>
                </template>
                <template v-else>
                    <div class="web-auth-nav">
                        <NuxtLink to="https://calendly.com/aryaa-nenzy"  href="https://calendly.com/aryaa-nenzy" target="_blank">
                            <MazBtn class="btn-border" size="md" color="transparent" outline>
                                Book Demo
                            </MazBtn>
                        </NuxtLink>
                        <NuxtLink to="/user-registration/login">
                            <MazBtn class='px-0' size="md" color="transparent">
                                Log in
                            </MazBtn>
                        </NuxtLink>
                        <NuxtLink to="/user-registration/signup">
                            <MazBtn size="md" color="black">
                                Sign Up
                            </MazBtn>
                        </NuxtLink>
                    </div>
                </template>
            
                <!-- Mobile Menu Toggle -->
                <button class="header__mobile-toggle" @click="toggleMobileMenu" aria-label="Toggle menu">
                    Menu
                    <svg width="36" height="36" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect opacity="0.601911" width="40" height="40" rx="6" fill="white"/>
                        <path d="M17.3789 20.1699C18.1695 20.1699 18.8096 20.811 18.8096 21.6035V25.5615C18.8095 26.3521 18.1682 26.9941 17.3789 26.9941H13.4316C12.6413 26.9939 12.002 26.3538 12.002 25.5615V21.6035C12.002 20.813 12.6425 20.1702 13.4316 20.1699H17.3789ZM25.5684 20.1699C26.359 20.1699 26.999 20.811 26.999 21.6035V25.5615C26.9989 26.3521 26.3577 26.9941 25.5684 26.9941H21.6211C20.8307 26.9939 20.1915 26.3538 20.1914 25.5615V21.6035C20.1914 20.813 20.8319 20.1702 21.6211 20.1699H25.5684ZM17.3779 12.001C18.1684 12.0011 18.8075 12.6413 18.8076 13.4336V17.3916C18.8076 18.1822 18.1663 18.8252 17.377 18.8252H13.4297C12.6393 18.8249 12 18.1839 12 17.3916V13.4336C12.0001 12.6413 12.6414 12.0001 13.4307 12H17.3779V12.001ZM25.5693 12.001C26.3598 12.0011 26.9989 12.6413 26.999 13.4336V17.3916C26.9988 18.1821 26.3576 18.8242 25.5684 18.8242H21.6211C20.8308 18.824 20.1916 18.1837 20.1914 17.3916V13.4336C20.1914 12.6431 20.8319 12.0003 21.6211 12H25.5684L25.5693 12.001ZM13.4307 12.8525C13.1101 12.8526 12.8507 13.1131 12.8506 13.4336V17.3916C12.8506 17.7123 13.1119 17.9726 13.4307 17.9727H17.3779C17.6985 17.9725 17.957 17.7122 17.957 17.3916V13.4336C17.9569 13.1131 17.6966 12.8527 17.3779 12.8525H13.4307Z" fill="#010101"/>
                    </svg>
                </button>
            </div>
        </div>

        <!-- Mobile Menu -->
        <div v-if="mobileMenuOpen" class="header__mobile-menu">
            <div class="header__mobile-content">
                <ul class="header__mobile-list">
                    <li v-for="item in mobileNavItems" :key="item.path" class="header__mobile-item">
                        <NuxtLink :to="item.path" @click="mobileMenuOpen = false" class="header__mobile-link">
                            {{ item.label }}
                        </NuxtLink>
                    </li>
                </ul>
            
                <div v-if="isAuthenticated && role === 'owner' && subscription" class="header__subscription">
                    <h4 class="header__subscription-title">Your Subscription</h4>
                    <p class="header__subscription-text">Plan: {{ subscription.planName }}</p>
                    <p class="header__subscription-text">Interviews: {{ subscription.interviewUsage }}/{{ subscription.interviewLimit }}</p>
                    <NuxtLink to="/pricing" class="header__subscription-link">
                        Manage Subscription
                    </NuxtLink>
                </div>
            </div>
        </div>
    </nav>
</template>

<script setup>
import { ALL_NAV_ITEMS } from '~/utils/constants/navItems'
const { isAuthenticated, user, isCandidate, isCompany } = useAuth()
const userProfileImage = computed(() => user.value?.profileImage || null)
const mobileMenuOpen = ref(false)

const userInitials = computed(() => {
    if (!user.value?.name) return 'US'
    const names = user.value.name.split(' ')
    return names.map(n => n[0]).join('').toUpperCase()
})
const role = computed(() => user.value?.role)
const subscription = computed(() => user.value?.subscription)

const mainNavItems = computed(() => {
    if (isCandidate.value) {
        return ALL_NAV_ITEMS.filter(item => item.roles?.includes('candidate'))
    }

    if (isCompany.value) {
        return ALL_NAV_ITEMS.filter(item => item.roles?.includes('company'))
    }

    // Public
    return ALL_NAV_ITEMS.filter(item => item.roles?.includes('public'))
})

const mobileNavItems = computed(() => [
    ...mainNavItems.value,
    { path: '/user-registration/login', label: 'Login' },
    { path: '/user-registration/signup', label: 'Sign Up' },
    { path: '/demo', label: 'Book Demo' },
    { path: '/about', label: 'About Us' },
    { path: '/contact', label: 'Contact Us' },
    { path: '/privacy', label: 'Privacy Policy' },
    { path: '/terms', label: 'Terms & Conditions' }
])

const toggleMobileMenu = () => {
    mobileMenuOpen.value = !mobileMenuOpen.value
}
</script>

<style scoped>
.header {
    margin: var(--space-lg) 0;
}

.web-auth-nav {
    display: flex;
    gap: 15px;
    @media screen and (max-width:991px) {
        display: none;
    }
    .m-btn {
        &--transparent {
            background-color: none !important;
        }
    }
}

.header__content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-md);
}

.header__logo-image {
    height: 24px;
    max-width: 100%;
}

.header__nav {
    background: rgba(255, 255, 255, 0.7);
    border-radius: var(--border-radius-md);
    box-shadow: var(--shadow-lg);
    padding: 0 var(--space-lg);
    box-shadow: 0px 23px 18px rgba(0, 0, 0, 0.0509804);
    margin-left: auto;
    margin-right: 1.5rem;
    
}

.header__nav-list {
    display: flex;
    list-style: none;
    margin: 0;
    padding: 8px 0;
    gap: var(--space-xxs);
}

.header__nav-link {
    color: var(--color-text);
    display: flex;
    align-items: center;
    border-radius: var(--border-radius-sm);
    text-decoration: none;
    padding: 0.5rem 1rem;
    font-size: 12px;
    position: relative;
    @media screen and (max-width:1200px) {
        padding: 0.5rem 0.8rem;
    }
    &.more-link {
        &::before {
            display: none;
        }
    }
    * {
        position: relative;
        z-index: 1;
    }
    &::before {
        content: '';
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 100%;
        background-color: var(--color-primary);
        transition: width 0.2s ease-in;
        width: 0;
        z-index: 0;
        border-radius: 5px;
    }
}

.router-link-active {
    /* background-color: var(--color-primary); */
    font-weight: var(--font-weight-medium);
    &::before {
        width: 100%;
    }
}

.header__nav-icon {
    margin-right: 10px;
    height: 12px;
}

.header__auth {
    display: flex;
    align-items: center;
    gap: var(--space-lg);
}

.btn-border {
    border: var(--border-width-sm) solid var(--text-gray) !important;
}

.btn-border:hover {
    background-color: var(--color-black) !important;
    color: var(--color-white);
}


.header__notification {
    position: relative;
    cursor: pointer;
    background: #FFFFFF;
    width: 35px;
    min-width: 35px;
    height: 35px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    img {
        width: 16px;
    }
}

.header__notification-badge {
    position: absolute;
    top: -10px;
    right: -10px;
    border-radius: 50%;
    width: 23px;
    height: 23px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.6rem;
    font-weight: bold;
    background: linear-gradient(180deg,rgba(186, 236, 255, 1) 0%, rgba(255, 188, 188, 1) 99%);
    border: 1px solid #FAF6FA;
    box-shadow: 0px 3px 4.5px rgba(0, 0, 0, 0.109804);
    color: #010101;
    font-weight: 400;
}

.header__profile {
    display: flex;
    align-items: center;
    gap: 0.75rem;
}

.header__profile-avatar {
    width: 40px;
    min-width: 40px;
    height: 40px;
    border-radius: 8px;
    background: #D6E6FF;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    border: 2px solid #FFFFFF;
}

.header__profile-initials {
    font-weight: 400;
    color: #010101;
    font-size: 1rem;
}

.header__profile-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.header__profile-info {
    display: flex;
    flex-direction: column;
    line-height: 1.2;
    align-items: flex-end;
}

.header__profile-name {
    font-weight: 600;
    font-size: 0.9rem;
}

.header__profile-usage {
    font-size: 0.7rem;
    color: #010101;
    font-weight: 300;
    label {
        font-weight: 500;
    }
}

.header__mobile-toggle {
    background: none;
    border: none;
    color: inherit;
    cursor: pointer;
    display: none;
    padding: 0.5rem;
}

.header__mobile-menu {
    position: fixed;
    top: 70px;
    left: 0;
    right: 0;
    background: white;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    z-index: 99;
    padding: 1rem;
}

.header__mobile-list {
    list-style: none;
    padding: 0;
    margin: 0;
}

.header__mobile-item {
    a {
        padding: 0.5rem;
        border-radius: 5px;
    }
}

.header__mobile-link {
    text-decoration: none;
    color: inherit;
    display: block;
}

.header__subscription {
    margin-top: 1rem;
    padding-top: 1rem;
    border-top: 1px solid #eee;
}

.header__subscription-title {
    margin-bottom: 0.5rem;
}

.header__subscription-text {
    margin: 0.25rem 0;
    font-size: 0.9rem;
}

.header__subscription-link {
    display: inline-block;
    margin-top: 0.5rem;
    color: var(--primary-color);
    font-size: 0.9rem;
    text-decoration: none;
}

@media (max-width: 991px) {
    .header__nav {
        display: none;
    }
    
    .header__mobile-toggle {
        display: block;
    }
}

/* Responsive styles */
@media (max-width: 768px) {
    .header__logo-image {
        height: auto;
        max-width: 90px;
    }
    
    .header__auth {
        gap: var(--space-sm);
    }
}
</style>