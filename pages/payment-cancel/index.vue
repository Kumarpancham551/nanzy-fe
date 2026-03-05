<template>
    <div class="modal fade coupon-modal show" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel"
        aria-hidden="true" style="display: block;">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <a href="/home">
                    <img src="public/assets/logo.png" alt="nenzy" class="nenzy-icon">
                </a>
                <h1>Payment Failed</h1>
                <div class="modal-body">
                    <div class="planacces-card">
                        <div class="badge">{{ planName }}</div>
                        <h1><sub>$</sub> {{ price }}</h1>
                    </div>
                    <!-- <h3>Thank you!</h3> -->
                    <p>Sorry your payment has been failed, Please retry!</p>
                </div>
                <div class="modalfooter">
                    <MazBtn @click="retry" color="black" size='lg'>Retry</MazBtn>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            price: "",
            planName: ""
        }
    },
    mounted() {
        document.addEventListener('DOMContentLoaded', function () {
            var modal = new bootstrap.Modal(document.getElementById('exampleModal'));
            modal.show();
        });
        this.price = localStorage.getItem("price")
        this.planName = localStorage.getItem("planName")
    },
    methods: {
        retry() {
            this.$router.push("/pricing")
        }
    }
}
</script>

<style scoped>
.modal.show {
    display: block !important;
}

.modal-backdrop {
    display: none !important;
}

.nenzy-icon {
    width: 150px;
    align-self: center;
    margin-top: -10px;
    margin-bottom: 25px
}
</style>
