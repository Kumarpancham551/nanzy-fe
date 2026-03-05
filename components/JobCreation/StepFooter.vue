<template>
  <div class="step-footer">
    <MazBtn
      class="step-btn left-btn"
      color="transparent"
      left-icon="arrow-left-black"
      @click="handleBack"
    >
      {{ backButtonText }}
    </MazBtn>
    <MazBtn
      class="step-btn right-btn"
      color="black"
      right-icon="arrow-right-white"
      :disabled="disableNext"
      @click="handleNext"
    >
      Next
    </MazBtn>
  </div>
</template>

<script setup lang="ts">
interface Props {
  disableNext?: boolean
  backButtonText?: string
  nextButtonText?: string
}

const props = withDefaults(defineProps<Props>(), {
  disableNext: false,
  backButtonText: 'Back',
  nextButtonText: 'Next',
})

const emit = defineEmits(['next', 'back']);

const handleNext = () => {
  if (!props.disableNext) {
    emit('next')
  }
}

const handleBack = () => {
  emit('back')
}
</script>

<style scoped>
.step-footer {
  display: flex;
  justify-content: space-between;
  width: 100%;
  gap: 1rem;
  padding: 1rem 0;
  .m-btn  {
    height: 48px !important;
  }
}

::v-deep(.step-btn span) {
  font-size: 14px;
  line-height: 22px;
}

::v-deep(.left-btn span) {
  font-weight: 300;
}

::v-deep(.right-btn) {
  width: 130px;
  height: 50px;
}

::v-deep(.right-btn span) {
  font-weight: 400;
}

::v-deep(.right-btn span) {
  font-weight: 400;
}

::v-deep(.m-btn.--disabled) {
  background-color: #010101 !important;
}

</style>