<template>
  <transition name="toast-fade">
    <div
      v-if="isOpen"
      class="my-custom-toast"
      :class="'toast-' + toastConfig.type"
      :style="positionStyle"
    >
      <div @click="hideToast" class="close-icon">
        <svg width="6" height="6" viewBox="0 0 6 6">
          <path fill-rule="evenodd" clip-rule="evenodd"
            d="M3.64204 2.93428L5.86947 0.706848L5.16237 -0.000258455L2.93494 2.22717L0.70752 -0.000244141L0.000412762 0.706863L2.22783 2.93428L0.000488281 5.16162L0.707595 5.86873L2.93494 3.64139L5.16229 5.86874L5.8694 5.16164L3.64204 2.93428Z" />
        </svg>
      </div>
      <div class="toast-inner">
        <div class="left-icon">
          <img :src="iconPath" :alt="toastConfig.type" />
        </div>
        <div>
          <h3>{{ toastConfig.title }}</h3>
          <p>{{ toastConfig.subtitle }}</p>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { computed } from 'vue'
import { useToast } from '~/composables/useToast'

const { isOpen, toastConfig, hideToast } = useToast()
console.log(toastConfig)

const iconPath = computed(() => {
  return `/icons/toast/${toastConfig.value.type}.svg`
})

const positionStyle = computed(() => {
  switch(toastConfig.value.position) {
    case 'top':
      return { top: '40px', left: '50%', transform: 'translateX(-50%)' }
    case 'top-right':
      return { top: '40px', right: '40px' }
    case 'top-left':
      return { top: '40px', left: '40px' }
    case 'bottom':
      return { bottom: '40px', left: '50%', transform: 'translateX(-50%)' }
    case 'bottom-right':
      return { bottom: '40px', right: '40px' }
    case 'bottom-left':
      return { bottom: '40px', left: '40px' }
    case 'center':
      return { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }
    default:
      return { top: '40px', right: '40px' }
  }
})
</script>

<style scoped>
.my-custom-toast {
  position: fixed;
  top: 40px;
  right: 40px;
  padding: 1.1rem;
  border-radius: 10px;
  z-index: 10000;
  background: #ffffff;
  transition: all 0.5s cubic-bezier(0.68, -0.55, 0.25, 1.35);
}

.close-icon {
  width: 20px;
  height: 20px;
  border-radius: 20px;
  border: 2px solid #fff;
  position: absolute;
  right: -8px;
  top: -8px;
  background: #010101;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all ease-in 0.1s;
}

.close-icon:hover {
  transform: scale(1.1);
}

.close-icon svg {
  fill: #ffffff;
}

.toast-inner {
  display: flex;
  align-items: center;
}

.left-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 10px;
}

.left-icon img {
  width: 16px;
  height: 16px;
}

h3 {
  font-size: 18px;
  font-weight: 500;
  color: #010101;
  margin: 0;
  line-height: 1;
}

p {
  color: #010101;
  font-size: 12px;
  margin: 0;
  font-weight: 300;
}

/* Toast Type Styles */
.toast-error .left-icon {
  background: #ffe9e3;
}

.toast-success .left-icon {
  background: #e2f2f6;
}

.toast-info .left-icon {
  background: #d6e6ff;
}

.toast-warning .left-icon {
  background: #eaeaea;
}

/* Animation */
.toast-fade-enter-active,
.toast-fade-leave-active {
  transition: opacity 0.5s;
}

.toast-fade-enter-from,
.toast-fade-leave-to {
  opacity: 0;
}
</style>
