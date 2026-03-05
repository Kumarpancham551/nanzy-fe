<template>
    <div class="leftcommon-page container-fluid">
        <div class="row">
            <div class="left-col col-lg-5 col-md-5 bg-gradient-main">
                <div class='post-created-left'>  
                    <div class="cheers-block">
                        <client-only>
                            <Vue3Lottie
                            animationLink="/lottie-files/cheers.json"
                            :height="400"
                            :width="400"
                            />
                        </client-only>
                    </div>
                    <div class="position-relative z-1">
                        <img class="pst-avatar" src="/assets/avatar-question.png" alt="">
                        <div class="wd-text">
                            <h3>Wonderful <img src="/assets/icons/shakehand-icon.png" alt="" /></h3>
                        </div>
                        <h1 class="pst-title">POST<br/>CREATED!</h1>
                        <p class="pst-tagline">Successfully</p>
                    </div>
                </div>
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