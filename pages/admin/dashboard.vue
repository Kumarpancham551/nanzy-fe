<template>
    <div v-if="isLoading" class='fullscreen-loader'>
        <Vue3Lottie animationLink="/lottie-files/loader.json" />
    </div>
    <div>
        <div class="toggle-buttons">
            <button @click="toggleCandidates(true)" :class="{ active: showCandidates }">Candidates</button>
            <button @click="toggleCandidates(false)" :class="{ active: !showCandidates }">Company</button>
        </div>

        <MazTable
            class="users-table"
            size="sm"
            :key="userType"
            v-model:search-query="searchQuery"
            v-model:page="page"
            v-model:page-size="pageSize"
            :total-items="totalItems"
            :headers="tableHeaders"
            :rows="competitions"
            no-paginate-rows
            search
            color="secondary"
            sortable
            hoverable
            :loading="isLoading"
            scrollable       
        >
            <template #cell-name="{ row }">
                <div class="maz-flex maz-items-center maz-gap-2">
                    <span>{{ getUserDetails(row).name }}</span>
                </div>
            </template>
            <template #cell-email="{ row }">
                <div class="maz-flex maz-items-center maz-gap-2">
                    <span>{{ getUserDetails(row).email }}</span>
                </div>
            </template>
            <template #cell-company_name="{ row }">
                <div class="maz-flex maz-items-center maz-gap-2">
                    <span>{{ showCandidates ? row?.profileDetails?.companyNames || '--' : getUserDetails(row).company_name }}</span>
                </div>
            </template>
            <template #cell-subscription="{ row }">
                <div class="maz-flex maz-items-center maz-gap-2">
                    <span>{{ getSubscriptionDetails(row).subName }}</span>
                </div>
            </template>
            <template #cell-expiry="{ row }">
                <div class="maz-flex maz-items-center maz-gap-2">
                    <span>{{ getSubscriptionDetails(row).expDate }}</span>
                </div>
            </template>
            <template #cell-interviews_count="{ row }">
                <div class="maz-flex maz-items-center maz-gap-2">
                    <span>{{ getSubscriptionDetails(row).interviewsCount }}</span>
                </div>
            </template>
            <template #cell-role="{ value }">
                <MazBadge :color="getBadgeColor(value)">{{ value }}</MazBadge>
            </template>
            <template #cell-actions="{ row }">
                <MazSwitch
                    class="delete"
                    :color="primary"
                    :model-value="row?.isActive"
                    @update:model-value="(switchValue) => handleUserActivation(switchValue, row)"
                />
            </template>
        </MazTable>

        <div class="pagination-footer">
            <span>
                Showing {{ startItem }} to {{ endItem }} of {{ pagination.total }} entries
            </span>
            <MazPagination
                v-model="currentPage"
                :results-size="pagination.total"
                :total-pages="pagination.pages"
                active-color="secondary"
                size="sm"
                @update:model-value="handlePageChange"
            />
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import Cookies from 'js-cookie';
import { getUsers } from "~/services/utils";
import { toggleUserActivation } from "~/services/admin";
import { CANDIDATE_HEADERS, COMPANY_HEADERS, AdminDsTabs } from '~/utils/tableConstants';

definePageMeta({
    layout: 'admin'
});

// Reactive state
const router = useRouter();
const showCandidates = ref(true);
const searchQuery = ref('');
// TODO: Implement Page size with dropdown if needed
const pageSize = ref(10);
const competitions = ref([]);
const isLoading = ref(false);
const currentPage = ref(1);
const pagination = ref({
    total: 0,
    page: 1,
    limit: 10,
    pages: 0,
});

// Computed properties
const userType = computed(() => showCandidates.value ? AdminDsTabs.CANDIDATE : AdminDsTabs.COMPANY);

const tableHeaders = computed(() => userType.value === AdminDsTabs.CANDIDATE ? CANDIDATE_HEADERS : COMPANY_HEADERS);
const startItem = computed(() => (currentPage.value - 1) * pageSize.value + 1);
const endItem = computed(() => Math.min(currentPage.value * pageSize.value, pagination.value.total));

// Methods
const fetchUsers = async () => {
    try {
        isLoading.value = true;
        const options = {
            page: currentPage.value,
            limit: pageSize.value,
        };
        
        const result = await getUsers(userType.value, options);
        competitions.value = result.users;
        pagination.value = result.pagination;
    } catch (error) {
        console.error("Error fetching users:", error);
    } finally {
        isLoading.value = false;
    }
};

const handlePageChange = async (newPage) => {
    currentPage.value = newPage;
    await fetchUsers(); // Fetch new data for the updated page
};

const toggleCandidates = async (value) => {
    showCandidates.value = value;
    currentPage.value = 1; // Reset to first page when toggling user type
    await fetchUsers();
};

const getBadgeColor = (role) => {
    switch (role) {
        case 'owner': return 'success';
        case 'admin': return 'secondary';
        case 'maintainer': return 'warning';
        default: return 'secondary';
    }
};

const getUserDetails = (user) => {
    return {
        name: user.name || user?.employee_name || 'Invalid Username',
        email: user.email || user?.employee_email || 'Invalid Email',
        company_name: user?.company_name || '--',
        isActive: user.isActive || false
    };
};

const getSubscriptionDetails = (row) => {
    if (!row.subscription) {
        if (!row.role || row.role === "Candidate") {
            return { subName: "--", expDate: "--", interviewsCount: "--" };
        } else {
            return { subName: "No Active Plan", expDate: "--", interviewsCount: "--" };
        }
    }
    
    const type = row.subscription.purchase_method;
    const subName = type === 'coupon' 
        ? (row.subscription?.coupon || '') + " " + '(' + (row.subscription.name || ' -- ') + ')' 
        : (row.subscription.name || ' -- ');
    const expDate = formatDate(row.subscription.expiry_date);
    const interviewsCount = row.subscription.interviewLimit && row.subscription.interviewLimit !== 'Unlimited' 
        ? row.subscription.interviewUsage + "/" + row.subscription.interviewLimit 
        : 'Unlimited';
    
    return { subName, expDate, interviewsCount };
};

const handleUserActivation = async (switchValue, row) => {
    const userId = row?.role === "Candidate" ? row?._id : row?.employeeId?._id;
    if (userId) {
        await toggleUserActivation(userId, switchValue);
    }
};

const formatDate = (dateStr) => {
    if (!dateStr) return '--';
    
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return '--';

    const day = date.getUTCDate();
    const month = date.toLocaleString('en-US', { month: 'short' });
    const year = date.getUTCFullYear();

    const getOrdinalSuffix = (day) => {
        if (day > 3 && day < 21) return 'th';
        switch (day % 10) {
            case 1: return 'st';
            case 2: return 'nd';
            case 3: return 'rd';
            default: return 'th';
        }
    };
    
    const dayWithSuffix = day + getOrdinalSuffix(day);
    return `${dayWithSuffix} ${month} ${year}`;
};

// Lifecycle hook
onMounted(async () => {
    isLoading.value = true;
    const token = Cookies.get('access_token');
    
    if (token && localStorage.getItem("role")) {
        const role = atob(localStorage.getItem("role"));
        if (role === 'SuperAdmin') {
            await fetchUsers();
        } else {
            router.push("/user-registration/login");
        }
    } else {
        router.push("/admin");
    }
    isLoading.value = false;
});
</script>

<style scoped>
.users-table {
    margin-top: 15px;
}

.delete {
    transform: scale(0.6);
}

.toggle-buttons {
    position: absolute;
    right: 370px;
    margin-top: 9px;
    z-index: 100;
}

.toggle-buttons button {
    margin-right: 10px;
    padding: 4px 14px;
    cursor: pointer;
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
.pagination-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px;
    background-color: #f5f5f5;
    border-top: 1px solid #ddd;
}
</style>