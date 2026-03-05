<template>
    <transition name="toast-fade">
        <div v-if="responseText" class="my-custom-toast toast-error">
            <div @click="closeToaster" class='close-icon'>
                <svg width="6" height="6" viewBox="0 0 6 6">
                    <path fill-rule="evenodd" clip-rule="evenodd"
                        d="M3.64204 2.93428L5.86947 0.706848L5.16237 -0.000258455L2.93494 2.22717L0.70752 -0.000244141L0.000412762 0.706863L2.22783 2.93428L0.000488281 5.16162L0.707595 5.86873L2.93494 3.64139L5.16229 5.86874L5.8694 5.16164L3.64204 2.93428Z" />
                </svg>
            </div>
            <div class="toast-inner">
                <div class='left-icon'>
                    <img v-if="inviteSuccess" src="/icons/toast/success.svg" alt="Success" />
                    <img v-else src="/icons/toast/error.svg" alt="Error" />
                </div>
                <div>
                    <h3>{{ errorMessage }}</h3>
                    <p> {{ responseText }} </p>
                </div>
            </div>
        </div>
    </transition>
    <div v-if="isLoading" class='fullscreen-loader'>
        <Vue3Lottie animationLink="/lottie-files/loader.json" />
    </div>
    <div class="toggle-buttons">
        <button data-bs-toggle="offcanvas" href="#new-admin" role="button" aria-controls="offcanvasExample"
            :class="{ active: !showCandidates }">Add New Admin</button>
    </div>
    <MazTable class="users-table" size="sm" v-model:search-query="searchQuery" v-model:page="page"
        v-model:page-size="pageSize" search pagination color="secondary" sortable hoverable background-even :headers="[
            { label: 'Name', key: 'name' },
            { label: 'Email', key: 'email' },
            { label: 'Action', key: 'action' },
        ]" :rows="competitions">
        <template #cell-index="{ value }">
            <span class="maz-text-base">{{ value }}</span>
        </template>
        <template #cell-name="{ row, value }">
            <div class="maz-flex maz-items-center maz-gap-2">
                <span>{{ value }}</span>
            </div>
        </template>
        <template #cell-action="{ row }">
            <MazSwitch class="delete" :color="primary" :model-value="row?.isActive"
                @update:model-value="(switchValue) => handleSuperAdminActivation(switchValue, row)" />
        </template>
    </MazTable>

    <div class="offcanvas new-admin offcanvas-end" tabindex="-1" id="new-admin" aria-labelledby="offcanvasExampleLabel">
        <div class="offcanvas-header">
            <h5 class="offcanvas-title" id="offcanvasExampleLabel">Add Admin Users</h5>
            <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
        <div class="form-container">
            <div class="form">
                <div class="form-group">
                    <input v-model="name" type="text" id="name" name="name" class="form-input"
                        placeholder="Full Name" />
                </div>
                <div class="form-group">
                    <input v-model="email" type="email" id="email" name="email" class="form-input"
                        placeholder="you@example.com" />
                </div>
                <div class="form-group">
                    <input v-model="password" type="password" id="password" name="password" class="form-input"
                        placeholder="Password" />
                </div>
                <p v-if="inviteSuccess === false" class="error-message">Failed to create New Super Admin!</p>
                <button data-bs-toggle="offcanvas" href="#new-admin" role="button" aria-controls="offcanvasExample"
                    @click="handleAddNewAdmin" type="submit" class="submit-button">Add new Super Admin</button>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from "vue-router";
import Cookies from 'js-cookie';
import { getAllSuperAdmins, addNewAdmin, toggleUserActivation } from '~/services/admin';

// Define page meta
definePageMeta({
    layout: 'admin',
});

// State variables
const router = useRouter();
const isLoading = ref(false);
const name = ref("");
const email = ref("");
const password = ref("");
const competitions = ref([]);
const errorMessage = ref("");
const inviteSuccess = ref(null);
const responseText = ref("");

const handleAddNewAdmin = async () => {
    try {
        isLoading.value = true;
        const success = await addNewAdmin({
            name: name.value,
            email: email.value,
            password: password.value,
            isSuperAdmin: true,
        });

    if (success) {
        inviteSuccess.value = true;
        errorMessage.value = "";
        responseText.value = "Created New Super Admin!";
        competitions.value = await getAllSuperAdmins();
    } else {
        inviteSuccess.value = false;
        errorMessage.value = 'Failed adding new Super Admin!';
        responseText.value = 'Fail!';
    }
    } catch (error) {
        inviteSuccess.value = false;
        errorMessage.value = 'An error occurred while adding the admin.';
    } finally {
        isLoading.value = false;
    }
};

const handleSuperAdminActivation = async (switchValue, row) => {
    try {
        await toggleUserActivation(row._id, switchValue);
    } catch (error) {
        console.error('Error toggling user activation:', error);
        errorMessage.value = 'An error occurred while toggling user activation.';
    }
};

const closeToaster = () => {
    responseText.value = '';
};

onMounted(async () => {
    try {
        isLoading.value = true;
        const token = Cookies.get('access_token');
        if (token) {
            if (localStorage.getItem("role")) {
                const role = atob(localStorage.getItem("role"));
                if (role === 'SuperAdmin') {
                    competitions.value = await getAllSuperAdmins()
                } else {
                    router.push("/user-registration/login");
                }
            }
        } else {
            router.push("/admin");
        }
    } catch (error) {
        console.error('Authentication error:', error);
        router.push("/user-registration/login");
    } finally {
        isLoading.value = false;
    }
});
</script>

<style scoped>
.form-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 40px;
}

.toggle-buttons {
    position: absolute;
    right: 370px;
    margin-top: 9px;
    z-index: 100;
}

.form {
    margin-top: 32px;
    width: 100%;
    max-width: 400px;
    background-color: white;
    padding: 32px;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.form-group {
    margin-bottom: 16px;
}

/* .form-label {
    display: block;
    font-size: 14px;
    font-weight: bold;
    color: #4b5563;
    margin-bottom: 4px;
} */

.form-input {
    width: 100%;
    padding: 12px 12px;
    border: 1px solid #d1d5db;
    border-radius: 5px;
    outline: none;
    transition: border-color 0.3s;
}

.form-input:focus {
    border-color: #3b82f6;
}

.error-message {
    color: #ef4444;
    padding-top: 8px;
}

.success-message {
    color: #10b981;
    padding-top: 8px;
}

.submit-button {
    width: 100%;
    background-color: #3b82f6;
    color: white;
    font-size: 14px;
    font-weight: bold;
    padding: 8px 16px;
    border-radius: 8px;
    cursor: pointer;
    transition: background-color 0.3s;
}

.submit-button:hover {
    background-color: #2563eb;
}

.users-table {
    margin-top: 15px;
}


.delete {
    transform: scale(0.6);
}

.toggle-buttons {
    position: absolute;
    right: 370px;
    margin-top: 23px;
    z-index: 100;
}

.toggle-buttons button {
    margin-right: 10px;
    padding: 4px 14px;
    cursor: pointer;
    border: none;
    border: 1px solid rgba(193, 193, 193, 0.531);
    border-radius: 4px;
    transition: background-color 0.3s;
}

.toggle-buttons button:hover {
    background-color: #3b82f6;
    color: aliceblue;
}

.toggle-buttons button.active {
    background-color: #3b82f6;
    color: aliceblue;
}
</style>