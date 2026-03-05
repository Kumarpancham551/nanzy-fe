<template>
    <div v-if="isLoading" class='fullscreen-loader'>
        <Vue3Lottie animationLink="/lottie-files/loader.json" />
    </div>
    <transition name="toast-fade">
        <div v-if="errorMessage" class="my-custom-toast toast-error">
            <div @click="closeToaster" class='close-icon'>
                <svg width="6" height="6" viewBox="0 0 6 6">
                    <path fill-rule="evenodd" clip-rule="evenodd"
                        d="M3.64204 2.93428L5.86947 0.706848L5.16237 -0.000258455L2.93494 2.22717L0.70752 -0.000244141L0.000412762 0.706863L2.22783 2.93428L0.000488281 5.16162L0.707595 5.86873L2.93494 3.64139L5.16229 5.86874L5.8694 5.16164L3.64204 2.93428Z" />
                </svg>
            </div>
            <div class="toast-inner">
                <div class='left-icon'>
                    <img src="/icons/toast/success.svg" alt="" />
                </div>
                <div>
                    <h3>{{ errorMessage }}</h3>
                </div>
            </div>
        </div>
    </transition>
    <MazTable class="users-table" size="sm" v-model:search-query="searchQuery" v-model:page="page"
        v-model:page-size="pageSize" search pagination color="secondary" sortable hoverable background-even :headers="[
            { label: 'Plan name', key: 'planName' },
            { label: 'Interview Limit', key: 'interviewLimit' },
            { label: 'Member Limit', key: 'memberLimit' },
            { label: 'Price', key: 'price' },
            { label: 'Actions', key: 'actions' },
        ]" :rows="competitions">
        <template #cell-planName="{ row, value }">
            <div class="maz-flex maz-items-center maz-gap-2">
                <span>{{ value }}</span>
            </div>
        </template>
        <template #cell-planMonths="{ row, value }">
            <div class="maz-flex maz-items-center maz-gap-2">
                <span>{{ value }}</span>
            </div>
        </template>
        <template #cell-interviewLimit="{ row, value }">
            <div class="maz-flex maz-items-center maz-gap-2">
                <span>{{ value }}</span>
            </div>
        </template>
        <template #cell-memberLimit="{ row, value }">
            <div class="maz-flex maz-items-center maz-gap-2">
                <span>{{ value }}</span>
            </div>
        </template>
        <template #cell-price="{ row, value }">
            <div class="maz-flex maz-items-center maz-gap-2">
                <span>${{ value }}</span>
            </div>
        </template>
        <template #cell-actions="{ row }">
            <button class="edit-btn" data-bs-toggle="offcanvas" href="#new-admin" role="button"
                @click="selectPlan(row._id)" aria-controls="offcanvasExample">Edit</button>
        </template>
    </MazTable>

    <div class="offcanvas new-admin offcanvas-end" tabindex="-1" id="new-admin" aria-labelledby="offcanvasExampleLabel">
        <h5 class="offcanvas-title" id="offcanvasExampleLabel">Add new Plan</h5>
        <div class="offcanvas-header">
            <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
        <div class="form-container">
            <div class="coupon-form scrollable" @submit.prevent="submitForm">
                <div class="form-group">
                    <label for="name">Price</label>
                    <input v-model="selectedPlan.price" type="text" id="name" name="name" />
                </div>
                <div class="form-group">
                    <label for="discount_duration">Interview Limit</label>
                    <input v-model="selectedPlan.interviewLimit" type="text" />
                </div>
                <div class="form-group">
                    <label for="discount_duration">Member Limit</label>
                    <input v-model="selectedPlan.memberLimit" type="text" />
                </div>
                <label for="discount_duration">Features</label>
                <div class="form-group">
                    <input class="feats" v-model="feat1" type="text">
                    <input class="feats" v-model="feat2" type="text">
                    <input class="feats" v-model="feat3" type="text">
                    <input class="feats" v-model="feat4" type="text">
                    <input class="feats" v-model="feat5" type="text">
                </div>
                <button @click="handleUpdatePlan" data-bs-toggle="offcanvas" href="#new-admin" class="form-btn"
                    type="submit">Update Plan</button>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import Cookies from 'js-cookie';
import { updatePlan } from "~/services/admin";
import { getPlanDetails } from "~/services/payment";

definePageMeta({
    layout: 'admin'
});

const router = useRouter();
const errorMessage = ref("");
const competitions = ref([]);
const isLoading = ref(false);
const selectedPlan = ref({});
const feat1 = ref("");
const feat2 = ref("");
const feat3 = ref("");
const feat4 = ref("");
const feat5 = ref("");

// Select plan and update feature values
const selectPlan = (planId) => {
    const plan = competitions.value.find(plan => plan._id === planId);
    if (plan) {
        selectedPlan.value = plan;
        feat1.value = plan.features[0] || "";
        feat2.value = plan.features[1] || "";
        feat3.value = plan.features[2] || "";
        feat4.value = plan.features[3] || "";
        feat5.value = plan.features[4] || "";
    }
};

const closeToaster = () => {
    errorMessage.value = "";
};

const handleUpdatePlan = async () => {
    try {
        await updatePlan(
            selectedPlan.value._id,
            selectedPlan.value.price,
            selectedPlan.value.interviewLimit,
            selectedPlan.value.memberLimit,
            [feat1.value, feat2.value, feat3.value, feat4.value, feat5.value]
        );

        errorMessage.value = "Plan Updated!";
        setTimeout(() => {
            closeToaster();
        }, 4000);

        competitions.value = await getPlanDetails();
    } catch (error) {
        console.error("Error updating plan:", error);
        errorMessage.value = "Failed to update the plan!";
    }
};

onMounted(async () => {
    isLoading.value = true;
    const token = Cookies.get('access_token');
    if (token) {
        if (localStorage.getItem("role")) {
            const role = atob(localStorage.getItem("role"));
            if (role === 'SuperAdmin') {
                competitions.value = await getPlanDetails();
            } else {
                router.push("/user-registration/login");
            }
        }
    } else {
        router.push("/admin");
    }
    isLoading.value = false;
});
</script>

<style scoped>
.offcanvas-title {
    margin-top: -10px;
}

.edit-btn {
    background-color: black;
    color: white;
    border-radius: 5px;
    padding: 5px;
    width: 50px;
}

.feats {
    margin-bottom: 5px;
}

.coupon-form {
    width: 100%;
    max-width: 24rem;
    padding: 1rem;
    background-color: white;
    border-radius: 0.375rem;
    box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
}

.form-group {
    margin-bottom: 0.5rem;
}

label {
    display: block;
    font-size: 0.875rem;
    font-weight: bold;
    color: #4a5568;
    margin-top: 10px;
}

input[type="text"],
input[type="number"] {
    width: 100%;
    padding: 0.5rem 0.75rem;
    border: 1px solid #d1d5db;
    border-radius: 0.375rem;
    outline: none;
}

.form-btn {
    width: 100%;
    padding: 0.5rem 1rem;
    font-size: 0.875rem;
    font-weight: bold;
    color: white;
    background-color: black;
    border-radius: 0.375rem;
    cursor: pointer;
    transition: background-color 0.3s ease;
}

.form-btn:hover {
    background-color: rgba(0, 0, 0, 0.84);
}

.form-container {
    display: flex;
    flex-direction: column;
    align-items: center;
}

.toggle-buttons {
    position: absolute;
    right: 400px;
    margin-top: 9px;
    z-index: 100;
}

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
    background-color: black;
    color: aliceblue;
}

.toggle-buttons button.active {
    background-color: black;
    color: aliceblue;
}
</style>