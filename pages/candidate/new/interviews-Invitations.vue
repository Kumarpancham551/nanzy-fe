<template>
    <section>
        <div class="container">
            <div class="row mb-4 mt-3">
                <div class="col-12">
                    <p class="subheading">Company Interview</p>
                    <h1 class="main-hading">Invitations</h1>
                </div>
            </div>
            <div class="row">
                <div class="col-12">
                    <p class="jobs-page__openings"><span>20</span> Jobs invitations</p>
                </div>
            </div>
            <div>
                <JobCard />
                <JobCard />
                <JobCard />
            </div>
        </div>
    </section>
</template>

<script lang="ts" setup>
definePageMeta({
    layout: 'new-default',
});
</script>

<style lang="scss" scoped>
.subheading {
    margin-bottom: 0;
    color: #503030;
    font-weight: 300;
    font-size: 1rem;
}
.main-hading  {
    margin-top: 0;
    color: #503030;
    font-size: 3rem;
    font-weight: 500;
}
.jobs-page__openings {
    font-size: 12px;
    font-weight: 400;
}

.jobs-page__openings span {
    font-size: 20px;
    margin-right: 3px;
}
</style>