<template>
  <div v-if="state.isLoading" class="global-loader-overlay">
    <Vue3Lottie 
      animationLink="/lottie-files/loader.json" 
      :height="200"
      :width="200"
    />
  </div>
</template>

<script setup lang="ts">
const { state } = useJobCreation()
// const isLoading = computed(() => state.value.isLoading)
</script>

<style scoped>
.global-loader-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.8);
  display: grid;
  place-items: center;
  z-index: 9999;
}
</style>