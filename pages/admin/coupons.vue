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
    <div class="toggle-buttons">
        <button data-bs-toggle="offcanvas" href="#new-admin" aria-controls="offcanvasExample">Add New Coupon</button>
    </div>
    <MazTable class="users-table" size="sm" v-model:search-query="searchQuery" v-model:page="page"
        v-model:page-size="pageSize" search pagination color="secondary" sortable hoverable background-even :headers="[
            { label: 'Coupon Code', key: 'couponCode' },
            { label: 'Duration (Months)', key: 'monthLimit' },
            { label: 'Usage Limit', key: 'usageLimit' },
            { label: 'Expiry', key: 'expirationDate' },
            { label: 'Actions', key: 'actions' },
        ]" :rows="competitions">
        <template #cell-couponCode="{ row, value }">
            <div class="maz-flex maz-items-center maz-gap-2">
                <span>{{ value }}</span>
            </div>
        </template>
        <template #cell-monthLimit="{ row, value }">
            <div class="maz-flex maz-items-center maz-gap-2">
                <span>{{ value }}</span>
            </div>
        </template>
        <template #cell-usageLimit="{ row, value }">
            <div class="maz-flex maz-items-center maz-gap-2">
                <span>{{ value }}</span>
            </div>
        </template>
        <template #cell-expirationDate="{ value }">
            <div class="maz-flex maz-items-center maz-gap-2">
                <span>{{ formatDate(value) }}</span>
            </div>
        </template>
        <template #cell-actions="{ row }">

            <div class="maz-flex maz-items-center maz-gap-2">
                <MazSwitch class="delete" :color="primary" :model-value="row?.IsActive"
            @update:model-value="(switchValue) => handleTokenActivation(switchValue, row)" />

            <button @click="openDeleteConfirmationModal(row)" style="color:red">Delete</button>

            </div>

        </template>
    </MazTable>


    <div class="modal fade" id="deleteConfirmationModal" tabindex="-1" aria-labelledby="deleteConfirmationModalLabel" aria-hidden="true">
                    <div class="modal-dialog modal-dialog-centered">
                        <div class="modal-content">
                            <div class="modal-header">
                                <h5 class="modal-title" id="deleteConfirmationModalLabel">Confirm Deletion</h5>
                                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                            </div>
                            <div class="modal-body">
                                Are you sure you want to delete this Coupon, <br> This will delete the Coupon and all related subscriptions? 
                                
                                <p style="font-weight:bold;color:red">This action can not be undone</p>
                            
                            </div>
                            <div class="modal-footer">
                                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                                <button type="button" class="btn btn-danger" @click="handleDeleteCoupon()">Delete</button>
                            </div>
                        </div>
                    </div>
                </div>

    <div class="offcanvas new-admin offcanvas-end" tabindex="-1" id="new-admin" aria-labelledby="offcanvasExampleLabel">
        <div class="offcanvas-header">
            <h5 class="offcanvas-title" id="offcanvasExampleLabel">Create new Coupon</h5>
            <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
        <div class="form-container">
            <div class="coupon-form" @submit.prevent="submitForm">
                <div class="form-group">
                    <label for="name">Coupon Name</label>
                    <input v-model="couponName" type="text" id="name" name="name" placeholder="eg: XUT769FS" />
                </div>
                <div class="form-group">
                    <label for="discount_duration">Discount Duration (Months)</label>
                    <input v-model="duration" min="0" type="number" placeholder="eg: 5" />
                </div>
                <div class="form-group">
                    <label for="discount_duration">Coupon Usage Limit</label>
                    <input v-model="usageLimit" min="0" type="number" placeholder="eg: 100" />
                </div>
                <div class="form-group">
                    <label for="discount_duration">Expiry Date</label>
                    <MazPicker class="post-date fl-email-block" v-model="expiry" color="black" auto-close="true"
                        label="Select expiry date" :min-date="tomorrowDate" />
                </div>
                <button @click="handleAddNewCoupon" data-bs-toggle="offcanvas" href="#new-admin"
                    aria-controls="offcanvasExample" class="form-btn" type="submit">Add Coupon</button>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import Cookies from "js-cookie";
import { addNewCoupon, getCoupons, toggleCouponActivation, deleteCoupon } from "~/services/admin";

definePageMeta({
    layout: 'admin'
});
const router = useRouter();
const isLoading = ref(true);
const errorMessage = ref('');
const couponName = ref('');
const duration = ref('');
const expiry = ref('');
const usageLimit = ref
const selectedCoupon = ref({});
const competitions = ref([]);

const tomorrowDate = computed(() => {
    return new Date(Date.now() + 86400000).toISOString().split("T")[0];
});

const formatDate = (dateString) => {
    const dateObject = new Date(dateString);
    return dateObject.toLocaleDateString("en-GB"); // DD/MM/YYYY format
};

const openDeleteConfirmationModal = (row) => {
    selectedCoupon.value = row;
    const modalElement = document.getElementById("deleteConfirmationModal");
    if (modalElement) {
        const modalInstance = new bootstrap.Modal(modalElement);
        modalInstance.show();
    }
};

const closeModal = (modalId) => {
    const modalElement = document.getElementById(modalId);
    if (modalElement) {
        const modalInstance = bootstrap.Modal.getInstance(modalElement);
        if (modalInstance) modalInstance.hide();
    }
};

const showMessage = (message) => {
    errorMessage.value = message;
    setTimeout(() => {
        errorMessage.value = "";
    }, 4000);
};

const handleDeleteCoupon = async () => {
    if (!selectedCoupon.value) return;

    await deleteCoupon(selectedCoupon.value._id);
    closeModal("deleteConfirmationModal");

    competitions.value = await getCoupons();
    showMessage("Deleted Coupon Successfully!");
};

const handleAddNewCoupon = async () => {
    const monthLimit = parseInt(duration.value, 10);
    let expirationDate = new Date();
    expirationDate.setMonth(expirationDate.getMonth() + monthLimit);
    expiry.value = expirationDate.toISOString().split("T")[0];

    await addNewCoupon({
        couponCode: couponName.value,
        monthLimit: duration.value,
        usageLimit: parseInt(usageLimit.value, 10),
        expirationDate: expiry.value,
    });

    showMessage("Added Coupon!");
    competitions.value = await getCoupons();
};

const handleTokenActivation = async (switchValue, row) => {
    await toggleCouponActivation(row._id, switchValue);
};

onMounted(async () => {
    isLoading.value = true;
    try {
        const token = Cookies.get('access_token');
        if (token) {
            if (localStorage.getItem("role")) {
                const role = atob(localStorage.getItem("role"));
                if (role === 'SuperAdmin') {
                    competitions.value = await getCoupons();
                    expiry.value = new Date(new Date().getTime() + 6 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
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
.offcanvas-title {
    margin-top: -15px;
}

.coupon-form {
    width: 100%;
    max-width: 24rem;
    padding: 1.5rem;
    background-color: white;
    border-radius: 0.375rem;
    box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
}

.form-group {
    margin-bottom: 1rem;
}

label {
    display: block;
    font-size: 0.875rem;
    font-weight: bold;
    color: #4a5568;
}


.delete {
    transform: scale(0.6);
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
    background-color: #4299e1;
    border-radius: 0.375rem;
    cursor: pointer;
    transition: background-color 0.3s ease;
}

.form-btn:hover {
    background-color: #2b6cb0;
}

.form-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 40px;
}

.toggle-buttons {
    position: absolute;
    right: 400px;
    margin-top: 9px;
    z-index: 100;
}

.form-group {
    margin-bottom: 10px;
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