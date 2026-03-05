<template>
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
    <div class="steps-page">
        <div class="choose-option justify-content-start">
            <div class="step-select">
                <h3>What are your company’s departments?</h3>
                <p>What departments does your company have?</p>
                <div class="border-input">
                    <MazInput placeholder="Type Department (press Enter to insert)" v-model="newDepartment"
                        @keydown.enter="addDepartment" />
                </div>
                <div class="dp-select">
                    <div class="col-md-12">
                        <div class="row">
                            <div class="col-md-12">
                                <div class="dp-list scrollable">
                                    <ul class="list-group">
                                        <li v-for="department in departments" :key="department" class="list-group-item"
                                            :class="{ active: selectedDepartment.includes(department) }"
                                            @click="toggleDepartment(department)">
                                            <div class="dp-icon">
                                                <img :src="getDepartmentIcon(department)" alt="">
                                            </div>
                                            <p class="dp-text">{{ department }}</p>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="steps-navigation-fixed">
            <div class="stepper-stripe">
                <span class="stripe-black" style="width: 100%; left: 0%;"></span>
            </div>
            <div class="btn-group">
                <NuxtLink
                    :to="`/choose/company/step-2?userType=${userType}&companyName=${companyName}&companySize=${companySize}&depts=${selectedDepartment}`">
                    <MazBtn color="transparent" left-icon="arrow-left-black">Back</MazBtn>
                </NuxtLink>
                <MazBtn v-if="selectedDepartment.length" color="black" right-icon="arrow-right-white"
                    @click="saveAndProceed">
                    Done</MazBtn>
            </div>
        </div>
    </div>
</template>


<script>
import axios from "axios";
import { getDefaultDepartments } from "~/services/admin";
import { getUserDetails } from "~/services/utils"

definePageMeta({
    layout: 'registration',
    keepAlive: true
})

export default {
    data() {
        return {
            companyName: '',
            companySize: '',
            newDepartment: '',
            departments: [],
            selectedDepartment: [],
            userType: this.$route.query.userType || "",
            userId: "",
            responseText: "",
            errorMesaage: "",
            addSuccess: false,
        };
    },
    async mounted() {
        const isCompanyCreated = localStorage.getItem("isCompanyCreated")
        if (isCompanyCreated) {
            this.$router.push("/dashboard")
        }
        const departments = await getDefaultDepartments()
        departments.reverse()
        departments.map(dept => this.departments.push(dept.name))
        console.log(this.departments)
        this.loadQuery()
    },
    methods: {
        loadQuery() {
            this.companyName = this.$route.query.companyName;
            this.companySize = this.$route.query.companySize;
            this.selectedDepartment = this.$route.query.depts?.split(',').filter(Boolean) || [];
        },
        toggleDepartment(department) {
            const index = this.selectedDepartment.indexOf(department);
            if (index > -1) {
                this.selectedDepartment.splice(index, 1);
            } else {
                this.selectedDepartment.push(department);
            }
            console.log("depts", this.selectedDepartment)
        },
        addDepartment() {
            if (this.newDepartment && !this.departments.includes(this.newDepartment)) {
                this.departments.unshift(this.newDepartment);
                this.toggleDepartment(this.newDepartment)
                this.newDepartment = '';
            }
        },
        closeToaster() {
            this.errorMesaage = ""
        },
        getDepartmentIcon(department) {
            const icons = {
                'Sales': '/assets/icons/shakehand-icon.png',
                'Marketing': '/assets/icons/briefcase-icon.png',
                'Human Resource': '/assets/icons/human-icon.png',
                'Design': '/assets/icons/mountain-icon.png',
                'Help & Support': '/assets/icons/help-icon.png',
                'IT': '/assets/icons/setting-icon.png',
                'Customer Support': '/assets/icons/hand-icon.png',
            };
            return icons[department] || '/assets/icons/human-pc.png';
        },
        async saveAndProceed() {
            localStorage.setItem('companyName', this.companyName);
            localStorage.setItem('companySize', this.companySize);
            localStorage.setItem('selectedDepartment', this.selectedDepartment);
            localStorage.removeItem('isCompanyCreated')

            let user = localStorage.getItem('user');
            if (user) {
                user = JSON.parse(user);
                this.userId = user._id;
            }

            try {
                const config = useRuntimeConfig();
                const apiUrl = config?.public?.apiUrl;
                const response = await axios.post(`${apiUrl}/create-company`, {
                    name: this.companyName,
                    size: parseInt(this.companySize, 10),
                    departments: this.selectedDepartment,
                    ownerId: this.userId
                }, {
                    withCredentials: true
                });
                if (response && response.data?.success) {
                    this.addSuccess = true
                    this.errorMesaage = "Company Created!"
                    this.responseText = response.data?.message
                    setTimeout(() => {
                        this.closeToaster()
                    }, 4000)
                    localStorage.setItem('isCompanyCreated', 'true');
                    const { userDetails, employeeDetails } = await getUserDetails(this.userId);
                    this.role = response.data.owner.role;
                    localStorage.setItem('role', btoa(response.data.owner.role));
                    localStorage.setItem("companyEmployee", JSON.stringify(employeeDetails));
                    localStorage.setItem('companyId', employeeDetails?.companyId);
                } else {
                    console.error('Unexpected response format:', response);
                }
            } catch (error) {
                console.error('Error creating company:', error);
                this.addSuccess = false
                this.errorMesaage = "Failed to create company!"
                this.responseText = error.response?.data?.message
                setTimeout(() => {
                    this.closeToaster()
                }, 4000)
            }

            this.$router.push({
                name: 'dashboard'
            });
        }
    },
}
</script>
