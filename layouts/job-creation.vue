<template>
  <div class="jc">
    <!-- Loader overlay -->
    <GlobalLoader />

    <div class="jc__container">
     <div class="jc__container_inner">
       <img
        src="/assets/login-user.png"
        alt="AI Assistant"
        class="jc__avatar"
        loading="lazy"
      />

      <div class="jc__header">
        <h3 class="jc__title"><slot name="title" /></h3>
        <p class="jc__subtitle"><slot name="subtitle" /></p>
      </div>

      <!-- <main class="jc__main"> -->
        <slot />
      <!-- </main> -->

     </div>


      <footer class="jc__footer">
          <div class="jc__prog-bg"></div>
        <div
          class="jc__prog-active"
          :style="activeStepStyle"
          :aria-label="`Step ${currentStepIndex + 1} of ${steps.length}`"
        ></div>
        <div>
            <div class="jc__actions">
            <slot name="footer" />
          </div>
        </div>
      </footer>

    </div>
  </div>
</template>

<script setup lang="ts">
// steps can be dynamic based on routes or props
const steps = ['step-1', 'step-2', 'step-3', 'step-4']
const route = useRoute()
const currentStepIndex = computed(() => {
  const index = steps.findIndex(step => route.path.includes(step))
  return index !== -1 ? index : 0
})

const activeStepStyle = computed(() => {
  const stepWidthPercent = 100 / steps.length
  return {
    left: `${currentStepIndex.value * stepWidthPercent}%`,
    width: `${stepWidthPercent}%`,
  }
})
</script>

<style scoped>
.jc {
    background: linear-gradient(180deg, #E4F0F8 0%, #F7E1D7 100%) 0% 0% no-repeat;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
}

.jc__container {
    margin: 0 auto;
    /* max-width: 600px; */
    width: 100%;
    flex: 1;
    display: flex;
    flex-direction: column;
    min-height: 100vh; /* Ensure full height for content layout */
}

.jc__container_inner {
  max-width: 600px;
  width: 92%;
  margin: auto;
  padding-top: 2rem;
  padding-bottom: 2rem;
}

.jc__actions {
  max-width: 600px;
  width: 92%;
  margin: auto;
}

.jc__avatar {
    width: 100%;
    max-width: 120px;
    height: auto;
    /* margin-top: 10vh; */
}

.jc__main {
    flex: 1 1 auto; /* Grow to fill but shrink if content is less */
    min-height: 0; /* Prevent scroll issue due to flex */
}

.jc__footer {
    /* padding-top: 1rem; */
    position: relative;
    height: auto;
}

.jc__prog-bg {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    width: 100vw;
    transform: translateX(0);
    height: 1px;
    background-color: #010101;
    opacity: 0.25;
}

.jc__prog-active {
    position: absolute;
    top: 0;
    left: 0;
    height: 2px;
    background-color: #010101;
    transition: left 0.3s ease;
}

/* Responsive */
@media (max-width: 768px) {
  .jc__prog-bg { left: -5vw; }
  .jc__avatar { max-width: 90px; margin-top: 5vh; }
}
</style>