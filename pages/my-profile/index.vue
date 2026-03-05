<template>
    <div class="container position-relative">
        <div class="result-container">
            <ProfileSection />
            <FinishProfile />
            <TabSection />
            <FeedbackSection />
            <ResumeComponent />
        </div>
    </div>
</template>

<script setup>
definePageMeta({
  layout: 'new-default'
});

const router = useRouter();
const { isCandidate, isAuthenticated } = useAuth();


onMounted(() => {
  if (!isAuthenticated.value || !isCandidate.value) {
    router.replace('/');
  }
});


</script>

<style lang="scss" scoped>
.result-container {
    max-width: 1000px;
    margin: auto;
    width: 100%;
}

.back-button {
    position: absolute;
    top: 0;
    left: 0;

    @media screen and (max-width:991px) {
        position: initial;
        margin-top: 1rem;
    }
}
</style>