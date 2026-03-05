<template>
    <div class="modal fade unlockpro-modal" id="unlockProModal" tabindex="-1" aria-labelledby="unlockProModalLebel"
        aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <MazBtn color='transparent' class="close-btn" data-bs-dismiss="modal" aria-label="Close">
                    <img src='/assets/icons/close.svg' />
                </MazBtn>
                <div class="modal-body">
                    <div class='unlockpro-inner'>
                        <div class='unlockpro-left'>
                            <div class='tags tag1'>Reliable</div>
                            <div class='tags tag2'>Intelligent</div>
                            <div class='tags tag3'>Seamless</div>
                            <div class='tags tag4'>Revolutionary</div>
                            <div class='circle-part'>
                                <img class='circle-img' src='/assets/circle.svg' />
                                <div class='wave-circle'>
                                    <div class='circles1 circles'></div>
                                    <div class='circles2 circles'></div>
                                    <div class='circles3 circles'></div>
                                </div>
                            </div>
                            <img class='left-img' src='/assets/unlock.png' />
                        </div>
                        <div class='unlockpro-right'>
                            <h1>Unlock Nenzy Pro Features</h1>
                            <p>Subscribe to access premium capabilities.</p>
                            <ul>
                                <li>Unlimited interview candidates </li>
                                <li>Invite unlimited team members </li>
                                <li>Enhanced security and compliance </li>
                                <li>24/7 priority support </li>
                                <li>Dedicated account manager</li>
                            </ul>
                            <NuxtLink to="/pricing">
                                <MazBtn data-bs-dismiss="offcanvas" color="black" @click="closeUnlockModal" size='lg'
                                    block>Upgrade</MazBtn>
                            </NuxtLink>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    methods: {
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
    }
}
</script>
