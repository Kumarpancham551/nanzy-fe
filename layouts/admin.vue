<template>
    <div>
        <div class="header shadow bg-white">
            <div class="container">
                <h3 class="title">Admin Dashboard</h3>
                <div class="nav">
                    <div class="nav-item">
                        <NuxtLink to="dashboard" active-class="active-link">Users</NuxtLink>
                    </div>
                    <div class="nav-item">
                        <NuxtLink to="coupons" active-class="active-link">Coupons</NuxtLink>
                    </div>
                    <div class="nav-item">
                        <NuxtLink to="plans" active-class="active-link">Plans & Pricing</NuxtLink>
                    </div>
                    <div class="nav-item">
                        <NuxtLink to="admins" active-class="active-link">Admins</NuxtLink>
                    </div>
                    <div class="nav-item">
                        <NuxtLink to="departments" active-class="active-link">Departments</NuxtLink>
                    </div>
                    <!-- Logout Button -->
                    <MazBtn 
                        @click="logoutHandler"
                        size="xs"
                    >
                        Logout
                    </MazBtn>
                </div>
            </div>
        </div>
        <slot />
    </div>
</template>

<script setup>
import { logout } from '~/services/authentication';

const logoutHandler = async () => {
    try {
        await logout();
    } catch (error) {
        console.error('Logout failed:', error)
    }
}
</script>

<style scoped>
* {
    color: black;
}

.shadow {
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.bg-white {
    background-color: white;
}

.header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 20px;
    height: 64px;
}

.container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
}

.title {
    font-size: 24px;
    font-weight: bold;
}

.nav {
    display: flex;
    align-items: center;
}

.nav-item {
    font-size: 15px;
    font-weight: bold;
    padding: 12px 16px;
    cursor: pointer;
}

.active-link {
    border-bottom: 2px solid #5381ff;
}
</style>
