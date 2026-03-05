<template>
    <div v-if="isLoading" class='fullscreen-loader'>
        <Vue3Lottie animationLink="/lottie-files/loader.json" />
    </div>
    <UnlockProModal />
    <transition name="toast-fade">
        <div v-if="errorMesaage" class="my-custom-toast toast-error">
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
                    <h3>{{ errorMesaage }}</h3>
                    <p> {{ responseText }} </p>
                </div>
            </div>
        </div>
    </transition>
    <div class="container-fluid">
        <div class="dash-header">
            <div class="dash-title">
                <h4>Team</h4>
                <h1>Management</h1>
            </div>
            <div class="dash-title-action">
                <div class="search-filter">
                    <div class="dropdown-search">
                        <div class="search-input">
                            <img class="search-icon" src="/assets/icons/search-icon.svg" width="10px" height="10px"
                                alt="">
                            <input class="ip-search" type="text" placeholder="Search" v-model="searchQuery"
                                @input="searchCandidate" />
                        </div>
                        <!-- <ul class="search-drop" v-if="searchedCandidates?.length && searchQuery">
                            <li v-for="result in searchedCandidates" :key="result?._id">
                                <a class="search-d-item" href="#">
                                    <div class="sd-avatar">
                                        <img v-if="result.employeeId?.profilePic" :src="result.employeeId?.profilePic"
                                            alt="Company Icon" />
                                        <MazAvatar v-else size="0.7rem" square="true"
                                            :caption="result?.employeeId?.name" />
                                    </div>
                                    <div class="sd-item-text">
                                        <p class="emp-email">{{ result.employeeId?.email }}</p>
                                        <span>{{ result.role }}</span>
                                    </div>
                                </a>
                            </li>
                        </ul> -->
                    </div>
                </div>
            </div>
        </div>
        <div class="dash-highlights">
            <div class="row">
                <div class="col-lg-2">
                    <div class="dh-block dh-hire h-small" data-bs-toggle="offcanvas" href="#global-drawer" role="button"
                        aria-controls="offcanvasExample">
                        <div class="hire-icon">
                            <img src="/assets/icons/plusBig.svg" alt="">
                        </div>
                        <div class="hire-text">
                            <h4>Invite</h4>
                            <p>Member</p>
                        </div>
                        <div class="hire-msked">
                            <img src="/assets/mask-result.png" alt="">
                        </div>
                    </div>
                </div>
                <div class="col-lg-2">
                    <div class="dh-block h-small">
                        <div class="dh-icon">
                            <img src="/assets/icons/teams.png" alt="" />
                        </div>
                        <div class="dh-text">
                            <h1 v-if="companyEmployees">{{ Math.abs(companyEmployees.length) ?? 0 }}</h1>
                            <span v-else>
                                <MazSpinner size="1.6em" color="transparent" />
                            </span>
                            <p>Team members</p>
                        </div>
                    </div>
                </div>
                <div class="col-lg-2">
                    <div class="dh-block h-small">
                        <div class="dh-icon">
                            <img src="/assets/icons/human-pc.png" alt="" />
                        </div>
                        <div class="dh-text">
                            <h1 v-if="departments">{{ departments?.length }}</h1>
                            <span v-else>
                                <MazSpinner size="1.6em" color="transparent" />
                            </span>
                            <p>Departments</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="filters">
            <ul style="flex-wrap: wrap">
                <li v-if="departments" v-for="(dept, index) in departments" :key="index"
                    :class="{ active: activeFilters.includes(dept) }" @click.prevent="toggleFilter(dept)">
                    {{ dept }}
                </li>
                <li class="add" data-bs-toggle="offcanvas" href="#manage-department-drawer" role="button"
                    aria-controls="offcanvasExample">
                    <img src="/assets/icons/plus.svg" alt="" />
                </li>
            </ul>
        </div>
        <div class="list-block">
            <div class="table-row table-responsive">
                <table class="table job-table-ls">
                    <thead>
                        <tr>
                            <th scope="col">Roles</th>
                            <th scope="col">Date</th>
                            <th scope="col">Assign Department</th>
                            <th scope="col">Jobs Post</th>
                            <th scope="col">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="mini-loader" v-if="!companyEmployees">
                            <MazSpinner color="transparent" size="4em" />
                        </tr>
                        <tr v-for="(employee, index) in filteredEmployees" :key="index" class="job-tr">
                            <th scope="row">
                                <div class="tb-icon-text">
                                    <div class="tb-icon">
                                        <span>{{ employee?.name ? employee?.name[0] : '' }}</span>
                                    </div>
                                    <div class="tb-text">
                                        <p>{{ employee?.name }}</p>
                                        <span>{{ employee?.role }}</span>
                                    </div>
                                </div>
                            </th>
                            <td>
                                <span class="tb-date">{{ formatDate(employee?.createdAt) }}</span>
                            </td>
                            <td>
                                <div class="job-dep">
                                    <ul>
                                        <li v-for="(dept, deptIndex) in employee?.departments"
                                            :key="'dept-' + deptIndex">
                                            {{ dept }}
                                        </li>
                                    </ul>
                                </div>
                            </td>
                            <td>
                                <p class="ql-box">0</p>
                            </td>
                            <td>
                                <div class="btn-group dropstart job-drop">
                                    <button type="button" class="btn btn-link dropdown-toggle" data-bs-toggle="dropdown"
                                        aria-expanded="false">
                                        <img src="/icons/menu-dots.svg" alt="">
                                    </button>
                                    <ul class="dropdown-menu">
                                        <li><a @click="handleOpenEdit(employee?._id, employee?.email, employee?.role, employee?.departments.map(dept => dept))"
                                                class="dropdown-item" data-bs-toggle="offcanvas" href="#global-drawer"
                                                role="button" aria-controls="offcanvasExample">Edit</a></li>
                                        <li v-if="employee?.role !== 'owner'">
                                            <hr class="dropdown-divider">
                                        </li>
                                        <li v-if="employee?.role !== 'owner'"><a
                                                @click="handleOpenDelete(employee?._id)" class="dropdown-item"
                                                data-bs-toggle="modal" href="#warnBeforeModal">Delete</a></li>
                                    </ul>
                                </div>
                            </td>
                        </tr>
                        <tr class="spacer"></tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- OffCanvas Global Page -->
        <div class="offcanvas result-drawer offcanvas-end" tabindex="-1" id="global-drawer"
            aria-labelledby="offcanvasExampleLabel">
            <div class="offcanvas-header global-header">
                <h5 class="offcanvas-title" id="offcanvasExampleLabel"> {{ !isEditing ? "Assign Role" : "Update Role" }}
                </h5>
                <button @click="toggleModalOff" type="button" class="btn-close" data-bs-dismiss="offcanvas"
                    aria-label="Close"></button>
            </div>
            <div class="offcanvas-body scrollable">
                <div class="off-body-inner">
                    <div v-if="!isEditing">
                        <div class="fl-email-block">
                            <MazInput v-model="newUserEmail" left-icon="mail" placeholder="Email" />
                            <span v-if="emailError" class="error-text">{{ emailError }}</span>
                        </div>
                        <div class="fl-outer-block">
                            <h3 class="fl-title">Roles</h3>
                            <p class="fl-subtitle">Assign the roles</p>
                            <div class='teamDptList'>
                                <div v-for="(role, index) in roles" :key="index">
                                    <input type="radio" class="btn-check" :name="'departmentsOptions'"
                                        :id="'option' + role.id" autocomplete="off" v-model="selectedRole"
                                        :value="role.val">
                                    <label class="btn" :for="'option' + role.id">
                                        <div class="dpl-icon">
                                            <img :src="role.img" alt="" />
                                        </div>
                                        <div class="role-text">
                                            <p class="dpl-text">{{ role?.name }}</p>
                                            <span>{{ role.text }}</span>
                                        </div>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="fl-outer-block">
                        <h3 class="fl-title">Departments</h3>
                        <p class="fl-subtitle">Choose the department for access.</p>
                        <div class="roles-list">
                            <div class="form-check" v-for="dept in departments" :key="dept.id">
                                <label class="form-check-label role-label">
                                    <div class="role-icon">
                                        <img src="/assets/icons/shakehand-icon.png" />
                                    </div>
                                    <div class="role-text">
                                        <p>{{ dept }}</p>
                                        <span>{{ dept }}</span>
                                    </div>
                                </label>
                                <input required class="form-check-input" type="checkbox" :value="dept"
                                    v-model="selectedDepartments">
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="fl-footer">
                <MazBtn @click="clearAll" color="transparent" outline>Clear all</MazBtn>
                <MazBtn v-if="canInvite" @click="submitForm" color="black" data-bs-toggle="offcanvas"
                    :href="isEditing ? '#global-drawer' : '#invite-drawer'" role="button"
                    aria-controls="offcanvasExample"> {{ !isEditing ? "Assign Role" : "Update Role" }} </MazBtn>
            </div>
        </div>
        <!-- End of OffCanvas Global Page -->

        <!-- OffCanvas Manage Department Page -->
        <div class="offcanvas manage-department-drawer offcanvas-end" tabindex="-1" id="manage-department-drawer"
            aria-labelledby="offcanvasExampleLabel">
            <div class="offcanvas-header global-header">
                <h5 class="offcanvas-title" id="offcanvasExampleLabel">Departments</h5>
                <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
            </div>
            <div class="offcanvas-body scrollable">
                <div class="off-body-inner">
                    <div class="add-new-text" style="display: flex; flex-direction: column; gap: 12px">
                        <input type="text" id="showDrop" placeholder="Add New" v-model="newDepartment" />
                        <MazBtn data-bs-toggle="offcanvas" href="#manage-department-drawer"
                            aria-controls="offcanvasExample" color="black" class="add-btn" size="sm"
                            style="margin-inline: auto" @click="handleAddNewDepartment">+ Add</MazBtn>
                    </div>
                    <ul class="dpList">
                        <li v-if="departments" v-for="(dept, index) in departments" :key="index">
                            <div class="dpl-icon">
                                <img src="/assets/icons/shakehand-icon.png" alt="" />
                            </div>
                            <p class="dpl-text">{{ dept }}</p>
                            <div class="dpl-active">
                                <img src="/icons/check-filled.svg" alt="" />
                            </div>
                            <div class="delete-icon" @click="handleDeleteDepartment(dept)">
                                <img src="/public/assets/icons/delete-icon.svg" alt="Delete" />
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
        <!-- End of OffCanvas Manage Department Page -->

        <!-- Delete job role Modal Start -->
        <div class="modal fade sure-modal" id="warnBeforeModal" tabindex="-1" aria-labelledby="warnBeforeModal"
            aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <button type="button" class="close-btn" data-bs-dismiss="modal" aria-label="Close">
                        <img src='/icons/toast/warning.svg' />
                    </button>
                    <div class="modal-body">
                        <div class='animation-circle'>
                            <Vue3Lottie animationLink="/lottie-files/sure.json" />
                        </div>
                        <h2>Are you sure?</h2>
                        <p>You want to remove this employee?</p>
                    </div>
                    <div class="modalfooter">
                        <MazBtn color="transparent" outline size='lg' data-bs-toggle="modal" href="#warnBeforeModal">
                            Cancel</MazBtn>
                        <MazBtn @click="handleDeleteEmployee" color="black" size='lg' data-bs-toggle="modal"
                            href="#warnBeforeModal">
                            Yes,
                            Delete it</MazBtn>
                    </div>
                </div>
            </div>
        </div>
        <!-- Delete job role Modal End -->
    </div>
</template>


<script>
// import { Vue3Lottie } from 'vue3-lottie'
import axios from 'axios';
import { addNewDepartment, getDepartments, deleteDepartment } from '~/services/department';
import { isAuthorizedUser } from '~/services/utils';

definePageMeta({
    layout: 'dashboard'
})

export default {
    data() {
        return {
            newUserEmail: '',
            emailError: "",
            companyId: "",
            selectedDepartments: [],
            selectedRole: '',
            isEditing: false,
            currentEmployeeId: "",
            searchQuery: "",
            searchedCandidates: [],
            departments: null,
            activeFilters: [],
            roles: [
                { id: 1, name: 'Owner', val: "owner", text: "Can manage everything", img: "/assets/icons/human-icon.png" },
                { id: 2, name: 'Approver', val: "admin", text: "Can qualify applicants only", img: "/assets/icons/human-pc.png" },
                { id: 3, name: 'Job Creator', val: "maintainer", text: "Can create and update jobs only", img: "/assets/icons/help-icon.png" }
            ],
            newDepartment: "",
            companyEmployees: null,
            role: "",
            isLoading: false,
            responseText: "",
            errorMesaage: "",
            addSuccess: false,
            isLoading: false,
            subscription: {}
        };
    },

    watch: {
        newUserEmail(newVal) {
            this.validateEmail(newVal)
        },
    },

    methods: {
        async submitForm() {
            if (!this.newUserEmail || this.emailError || !this.selectedRole || !this.selectedDepartments) {
                return
            }
            if (this.isEditing) {
                await this.handleEditEmployee();
            } else {
                await this.inviteMember();
            }
        },
        async inviteMember() {
            const config = useRuntimeConfig();
            const apiUrl = config?.public?.apiUrl;
            try {
                const res = await axios.post(`${apiUrl}/invite-employee`, {
                    newUserEmail: this.newUserEmail,
                    role: this.selectedRole,
                    companyId: this.companyId,
                    departments: [...this.selectedDepartments]
                }, {
                    withCredentials: true
                });
                this.addSuccess = true
                this.errorMesaage = "Employee Invited!"
                this.responseText = res?.data?.message
                this.clearAll()
                setTimeout(() => {
                    this.closeToaster()
                }, 4000)
            } catch (error) {
                if (error.response) {
                    this.emailError = error.response.data.message
                    this.addSuccess = false
                    this.errorMesaage = "Failed to invite Employee!"
                    this.responseText = error.response.data.message
                    setTimeout(() => {
                        this.closeToaster()
                    }, 4000)
                } else {
                    console.error('Error setting up request:', error.message);
                    this.addSuccess = false
                    this.errorMesaage = "Failed to invite Employee!"
                    this.responseText = "Something went wrong"
                    setTimeout(() => {
                        this.closeToaster()
                    }, 4000)
                }
            }
        },
        validateEmail(email) {
            const regex = /^[\w\.-]+@[a-zA-Z\d\.-]+\.[a-zA-Z]{2,}$/;
            if (regex.test(email)) {
                this.emailError = '';
            } else {
                this.emailError = "Please enter a valid email address.";
            }
        },
        clearAll() {
            this.newUserEmail = "";
            this.emailError = "";
            this.selectedDepartments = [];
            this.selectedRole = "";
            this.isEditing = false;
        },

        async handleAddNewDepartment() {
            try {
                if (!this.newDepartment) {
                    return
                } else if (!this.subscription) {
                    this.addSuccess = false
                    this.errorMesaage = "Failed to add department!"
                    this.responseText = "Upgrade to add more departments"
                    this.newDepartment = "";
                    setTimeout(() => {
                        this.closeToaster()
                    }, 4000)
                    this.openUnlockModal()
                    return
                } else {
                    this.departments = await addNewDepartment(this.companyId, this.newDepartment);
                    this.newDepartment = "";
                    this.addSuccess = true
                    this.errorMesaage = "Added new department!"
                    setTimeout(() => {
                        this.closeToaster()
                    }, 4000)
                    this.responseText = ""
                }
            } catch (error) {
                this.addSuccess = false
                this.errorMesaage = "Failed to add department!"
                setTimeout(() => {
                    this.closeToaster()
                }, 4000)
                this.responseText = ""
                console.log(error)
            }
        },

        openUnlockModal() {
            const modalElement = document.getElementById('unlockProModal');
            if (modalElement) {
                const modalInstance = new bootstrap.Modal(modalElement);
                modalInstance.show();
            }
        },
        closeUnlockModal() {
            const modalElement = document.getElementById('unlockProModal');
            if (modalElement) {
                const modalInstance = new bootstrap.Modal(modalElement);
                modalInstance.hide();
            }
            const backdrop = document.querySelector('.modal-backdrop');
            if (backdrop) {
                backdrop.remove();
            }
        },

        closeToaster() {
            this.errorMesaage = ""
        },

        async getCompanyEmployees() {
            const config = useRuntimeConfig();
            const apiUrl = config?.public?.apiUrl;
            try {
                const res = await axios.get(`${apiUrl}/get-company-employees/${this.companyId}`, {
                    withCredentials: true
                });
                this.companyEmployees = res?.data.companyEmployees
            } catch (error) {
                console.error('Error inviting user:', error);
            }
        },
        handleOpenEdit(id, email, role, departmentNames) {
            this.isEditing = true
            this.newUserEmail = email;
            this.selectedRole = role;
            this.selectedDepartments = departmentNames
            this.currentEmployeeId = id
        },
        async handleDeleteDepartment(department) {
            this.departments = await deleteDepartment(department, this.companyId);
            this.errorMesaage = "Department Deleted!"
            this.responseText = ""
            setTimeout(() => {
                this.closeToaster()
            }, 4000)
        },
        async handleEditEmployee() {
            console.log("updating employee...", this.currentEmployeeId)
            const config = useRuntimeConfig();
            const apiUrl = config?.public?.apiUrl;
            try {
                const res = await axios.post(`${apiUrl}/update-company-employee/${this.currentEmployeeId}`, {
                    departments: this.selectedDepartments
                }, {
                    withCredentials: true
                })
                this.isEditing = false
                this.addSuccess = true
                this.errorMesaage = "Employee Edited!"
                this.responseText = res?.data?.message
                setTimeout(() => {
                    this.closeToaster()
                }, 4000)
                await this.getCompanyEmployees();
            } catch (error) {
                console.log("error updating: ", error)
                this.addSuccess = false
                this.errorMesaage = "Failed to edit Employee!"
                this.responseText = "Something went wrong"
                setTimeout(() => {
                    this.closeToaster()
                }, 4000)
            }
        },

        handleOpenDelete(id) {
            this.currentEmployeeId = id
        },

        async handleDeleteEmployee() {
            this.isLoading = true
            const config = useRuntimeConfig();
            const apiUrl = config?.public?.apiUrl;
            try {
                const res = await axios.delete(`${apiUrl}/delete-company-employee/${this.currentEmployeeId}`, {
                    withCredentials: true
                });
                this.addSuccess = true
                this.errorMesaage = "Employee Deleted!"
                this.responseText = res?.data?.message
                setTimeout(() => {
                    this.closeToaster()
                }, 4000)
                await this.getCompanyEmployees();
            } catch (error) {
                console.log("Error deleting employee:", error);
                this.addSuccess = false
                this.errorMesaage = "Failed to delete Employee!"
                this.responseText = "Something went wrong"
                setTimeout(() => {
                    this.closeToaster()
                }, 4000)
            }
            this.isLoading = false
        },
        async searchCandidate() {
            const config = useRuntimeConfig();
            const apiUrl = config?.public?.apiUrl;
            try {
                const res = await axios.get(`${apiUrl}/get-company-employees/${this.companyId ?? ""}?employeeName=${encodeURIComponent(this.searchQuery)}`, {
                    withCredentials: true,
                });
                const validResults = res?.data?.companyEmployees.filter(result => result?.employeeId !== null);
                if (validResults.length && this.searchQuery.length) {
                    this.searchedCandidates = validResults;
                } else {
                    this.searchedCandidates = [];
                }
            } catch (error) {
                console.log("error getting candidate results: ", error);
            }
        },
        formatDate(dateStr) {
            const date = new Date(dateStr);

            const day = date.getUTCDate();
            const month = date.toLocaleString('en-US', { month: 'short' });
            const year = date.getUTCFullYear();

            function getOrdinalSuffix(day) {
                if (day > 3 && day < 21) return 'th';
                switch (day % 10) {
                    case 1: return 'st';
                    case 2: return 'nd';
                    case 3: return 'rd';
                    default: return 'th';
                }
            }
            const dayWithSuffix = day + getOrdinalSuffix(day);
            const formattedDate = `${dayWithSuffix} ${month} ${year}`;
            return formattedDate

        },
        toggleModalOff() {
            this.isEditing = false
            this.clearAll()
        },
        toggleFilter(dept) {
            if (this.activeFilters.includes(dept)) {
                this.activeFilters = this.activeFilters.filter(filter => filter !== dept);
            } else {
                this.activeFilters.push(dept);
            }
        },
    },
    computed: {
        filteredEmployees() {
            if (this.searchedCandidates.length > 0) {
                return this.searchedCandidates;
            } else if (this.activeFilters.length === 0) {
                return this.companyEmployees
            }
            return this.companyEmployees.filter(employee => {
                return this.activeFilters.some(filter => employee.departments.includes(filter));
            });
        },
        canInvite() {
            return this.selectedDepartments.length > 0 && this.selectedRole && this.newUserEmail.trim() && !this.emailError.trim()
        }
    },


    async mounted() {
        // this.isLoading = true
        const userId = JSON.parse(localStorage.getItem('user'))._id;
        const page = this.$route.path
        const { isAuthorized, role } = await isAuthorizedUser(userId, page);

        if (!isAuthorized) {
            console.log(`Unauthorized access as role: ${role} for page ${page}`);
        } else {
            console.log(`User is authorized with role: ${role} for page ${page}`);
        }


        let sub = localStorage.getItem("sub")
        if (sub) {
            sub = JSON.parse(sub)
            this.subscription = sub
        }

        this.companyId = localStorage.getItem('companyId');
        console.log(this.companyId)
        this.departments = await getDepartments(this.companyId);
        if (this.companyId) {
            this.getCompanyEmployees()
        }
        this.closeUnlockModal()
        // this.isLoading = false
    },
}
</script>

<style>
.error-text {
    color: red;
    font-size: 12px;
    margin-top: 5px;
}

.filters ul {
    list-style-type: none;
    display: flex;
    padding: 0;
}

.filters li {
    padding: 8px 16px;
    margin: 4px;
    cursor: pointer;
}

.filters li.active {
    background-color: black;
    color: white;
}

.emp-email {
    display: inline-block;
    max-width: 110px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
}
</style>