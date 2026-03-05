<template>
    <div class="leftcommon-page container-fluid">
        <div class="row">
            <div class="left-col col-lg-5 col-md-5 bg-gradient-main">
                <div class='post-created-left cd-select-post'>
                    <div class="cheers-block">
                        <client-only>
                            <Vue3Lottie animationLink="/lottie-files/cheers.json" :height="400" :width="400" />
                        </client-only>
                    </div>
                    <div class="cd-qualified">
                        <NuxtLink to="/dashboard/results">
                            <MazBtn class="back-btn" left-icon="back-cheveron">Back</MazBtn>
                        </NuxtLink>
                        <div class="cd-image">
                            <MazAvatar :caption="name" size="4rem" rounded-size="xl" />
                        </div>
                    </div>
                    <div class="position-relative z-1">
                        <div class="wd-text">
                            <h3>Congratulations <img src="/assets/icons/shakehand-icon.png" alt="" /></h3>
                        </div>
                        <h1 class="pst-title">Best<br />Choice</h1>
                    </div>
                </div>
            </div>
            <div class="right-col col-lg-7 col-md-7 scrollable">
                <slot />
            </div>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            name: this.$route.query.name || ""
        }
    }
}
</script>