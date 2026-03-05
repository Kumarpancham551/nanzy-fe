<template>
  <NuxtLayout name="job-creation">
    <template #title>What's the Job Title?</template>
    <template #subtitle>Give the title, rest I'll handle</template>

    <template #default>
      <JobCreationTitleInput v-model="state.step1.jobTitle" />
    </template>

    <template #footer>
      <JobCreationStepFooter 
        @next="nextStep"
        @back="goBack"
        :disable-next="!isStep1Valid"
      />
    </template>
  </NuxtLayout>
</template>

<script lang="ts" setup>
const { state, resetJobCreation, setLoading } = useJobCreation()

const isStep1Valid = computed<boolean>(() => {
  return !!state.value.step1.jobTitle?.title?.trim();
});

const goBack = async () => {
  resetJobCreation()
  await navigateTo('/dashboard', { replace: true });
}

const nextStep = async () => {
  if (!isStep1Valid.value) return

  setLoading(true)
  try {
    // TODO: Get from localStorage for now. Update this to use a more secure method later.
    const companyId = localStorage.getItem('companyId');
    const userData = localStorage.getItem('user') || '{}';
    const parsedUser = JSON.parse(userData);
    
    // Update state correctly
    state.value.companyId = companyId || '';
    state.value.userId = parsedUser._id || '';
    setLoading(false);

    await navigateTo('/jobs/create/step-2');
  } catch (error) {
    console.error('Navigation error:', error);
  } finally {
    setLoading(false);
  }
}

useEnterKeyNavigation(nextStep, isStep1Valid)
</script>
