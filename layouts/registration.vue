<template>
    <div class="leftcommon-page1 container-fluid">
        <div class="row">
            <div class="left-col col-lg-5 col-md-5 bg-gradient-main auth-left">
                <div class="scrollable-image"></div>
                <div class="scrollable-image2"></div>
                <!-- <div class="fixed-circle">
                    <client-only>
                        <Vue3Lottie
                            animationLink="/lottie-files/login-circle.json"
                        />
                    </client-only>
                </div>
                <div class='lg-img-animate'>                    
                    <img class='user-line' src="../public/assets/line.svg" alt="" />
                    <div class="user-img">
                        <img src="../public/assets/login-user.png" alt=""/>
                    </div>
                    <div class='user-content'>
                        <h3>Hi <img src="../public/assets/hand.png" width={18} height={24} alt="" /></h3>
                        <h3>I'm Nenzy, Your personal interviewer</h3>
                        <p>Excited to get started? Choose your profile, and let’s begin this journey together!</p>
                    </div>
                </div> -->

            </div>
            <div class="right-col col-lg-7 col-md-7 scrollable">
                <slot />
            </div>
        </div>
    </div>
</template>

<script setup>
    import { Vue3Lottie } from 'vue3-lottie'
</script>

<style lang="scss">
    .auth-slider-card {
        width: 180px;
        height: 230px;
        border-radius: 20px;
        overflow: hidden;
        position: relative;
    }
</style>