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
                    <img v-if="addSuccess" src="/icons/toast/success.svg" alt="" />
                    <img v-else src="/icons/toast/error.svg" alt="" />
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
            :class="{ active: !showCandidates }">Add New Department</button>
    </div>
    <MazTable class="users-table" size="sm" v-model:search-query="searchQuery" v-model:page="page"
        v-model:page-size="pageSize" search pagination color="secondary" sortable hoverable background-even :headers="[
            { label: 'Name', key: 'name' },
        ]" :rows="competitions">
        <template #cell-name="{ row, value }">
            <div class="maz-flex maz-items-center maz-gap-2">
                <span>{{ value }}</span>
            </div>
        </template>
    </MazTable>

    <div class="offcanvas new-admin offcanvas-end" tabindex="-1" id="new-admin" aria-labelledby="offcanvasExampleLabel">
        <div class="offcanvas-header">
            <h5 class="offcanvas-title" id="offcanvasExampleLabel">Add New Department</h5>
            <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
        <div class="offcanvas-body scrollable">
            <div class="off-body-inner">
                <div class="add-new-text" style="display: flex; flex-direction: column; gap: 12px">
                    <input type="text" id="showDrop" placeholder="Add New" v-model="newDepartment" />
                    <MazBtn @click="handleAddNewDepartment" data-bs-toggle="offcanvas" href="#new-admin" role="button"
                        aria-controls="offcanvasExample" color="black" class="add-btn" size="sm"
                        style="margin-inline: auto">+ Add</MazBtn>
                </div>
                <ul v-for="(dept, index) in competitions" class="dpList">
                    <li :key="index">
                        <div class="dpl-icon">
                            <img src="/assets/icons/shakehand-icon.png" alt="" />
                        </div>
                        <p class="dpl-text">{{ dept.name }}</p>
                        <div class="dpl-active">
                            <img src="/icons/check-filled.svg" alt="" />
                        </div>
                    </li>
                </ul>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from "vue-router";
import Cookies from 'js-cookie';
import { getDefaultDepartments, addNewDepartment } from "~/services/admin";

// Define page meta
definePageMeta({
    layout: 'admin',
});

// State variables
const router = useRouter();
const isLoading = ref(false);
const addSuccess = ref(false);
const newDepartment = ref("");
const competitions = ref([]);
const errorMessage = ref("");
const responseText = ref("");

const handleAddNewDepartment = async () => {
    try {
        if (!newDepartment.value.trim()) {
            return
        }
        const { message, success } = await addNewDepartment(newDepartment.value);
        responseText.value = message
        if (success) {
            addSuccess.value = true
            errorMessage.value = "Success!"
        } else {
            addSuccess.value = false
            errorMessage.value = "Failed adding new Super Admin!"
        }

        competitions.value = await getDefaultDepartments()
    } catch (error) {
        console.log(error)
    } finally {
        newDepartment.value = "";
    }
};

const closeToaster = () => {
    responseText.value = '';
};

onMounted(async () => {
    isLoading.value = true;
    const token = Cookies.get('access_token');
    if (token) {
        if (localStorage.getItem("role")) {
            const role = atob(localStorage.getItem("role"));
            if (role === 'SuperAdmin') {
                competitions.value = await getDefaultDepartments()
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
.dpList li {
    position: relative;
}

.dpList li .delete-icon {
    position: absolute;
    right: 10px;
    top: 50%;
    transform: translateY(-50%);
    cursor: pointer;
    z-index: 1000;
    width: 14px;
    opacity: 0;
    transition: 300ms;
}

.dpList li:hover .delete-icon {
    opacity: 1;
}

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
    background-color: rgb(255, 101, 101);
    width: fit-content;
    padding: 2px;
    border-radius: 5px;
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