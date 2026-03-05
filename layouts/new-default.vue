<template>
    <CustomToast />
    <div class="layout">
        <NavigationHeader />
        <main class="layout__content">
            <slot />
        </main>
        <NavigationFooter />
    </div>
</template>

<style scoped>
.header {
    margin: var(--space-lg) 0;
}

.layout__content {
    padding-top: 5rem;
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
    background: var(--color-white);
    border-radius: var(--border-radius-md);
    box-shadow: var(--shadow-lg);
    padding: 0 var(--space-lg);
    box-shadow: 0px 23px 18px rgba(0, 0, 0, 0.0509804);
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
}

.header__nav-link--active {
    background-color: var(--color-primary);
    font-weight: var(--font-weight-medium);
}

.header__nav-icon {
    margin-right: var(--space-sm);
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
}

.header__notification-icon {
    width: 20px;
    height: 20px;
}

.header__notification-badge {
    position: absolute;
    top: -5px;
    right: -5px;
    background: #FF6641;
    color: white;
    border-radius: 50%;
    width: 18px;
    height: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.7rem;
    font-weight: bold;
}

.header__profile {
    display: flex;
    align-items: center;
    gap: 0.75rem;
}

.header__profile-avatar {
    width: 40px;
    height: 40px;
    border-radius: 8px;
    background: #F0F0F0;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
}

.header__profile-initials {
    font-weight: 600;
    color: #555;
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
}

.header__profile-name {
    font-weight: 600;
    font-size: 0.9rem;
}

.header__profile-usage {
    font-size: 0.7rem;
    color: #888;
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
    padding: 0.5rem 0;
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

/* Responsive styles */
@media (max-width: 768px) {
    .header__logo-image {
        height: auto;
    }

    .header__nav {
        display: none;
    }
    
    .header__mobile-toggle {
        display: block;
    }
    
    .header__auth {
        gap: var(--space-sm);
    }
}
</style>