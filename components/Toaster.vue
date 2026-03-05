<template>
  <transition name="toast-fade">
    <div v-if="internalShow" class="my-custom-toast" :class="toastClass">
      <div class='close-icon'>
        <svg width="6" height="6" viewBox="0 0 6 6">
          <path fill-rule="evenodd" clip-rule="evenodd"
            d="M3.64204 2.93428L5.86947 0.706848L5.16237 -0.000258455L2.93494 2.22717L0.70752 -0.000244141L0.000412762 0.706863L2.22783 2.93428L0.000488281 5.16162L0.707595 5.86873L2.93494 3.64139L5.16229 5.86874L5.8694 5.16164L3.64204 2.93428Z" />
        </svg>
      </div>
      <div class="toast-inner">
        <div class='left-icon'>
          <img :src="iconSrc" alt="" />
        </div>
        <div>
          <h3>Connection Error</h3>
          <p>{{ message }}</p>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { ref, watch, computed } from 'vue';
import { defineProps, defineEmits } from 'vue';

const props = defineProps({
  type: {
    type: String,
    default: 'info',
    validator: value => ['error', 'info', 'success', 'warning'].includes(value)
  },
  message: {
    type: String,
    default: ''
  },
  show: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['update:show']);
const internalShow = ref(false);
const currentToastId = ref(0);

watch(() => props.show, (newVal) => {
  if (newVal) {
    internalShow.value = true;
    const toastId = ++currentToastId.value;
    setTimeout(() => {
      if (toastId === currentToastId.value) {
        internalShow.value = false;
        emit('update:show', false);
      }
    }, 5000);
  }
});

const toastClass = computed(() => {
  return {
    'toast-error': props.type === 'error',
    'toast-info': props.type === 'info',
    'toast-success': props.type === 'success',
    'toast-warning': props.type === 'warning'
  };
});

const iconSrc = computed(() => {
  switch (props.type) {
    case 'error':
      return '/icons/toast/error.svg';
    case 'success':
      return '/icons/toast/success.svg';
    case 'warning':
      return '/icons/toast/warning.svg';
    default:
      return '/icons/toast/info.svg';
  }
});
</script>

<style lang="scss" scoped>
.my-custom-toast {
  position: fixed;
  top: 40px;
  right: 40px;
  padding: 1.1rem;
  border-radius: 10px;
  z-index: 1000;
  background: #ffffff;
  transition: all 0.5s cubic-bezier(0.68, -0.55, 0.25, 1.35);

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

    &:hover {
      transform: scale(1.1);
    }

    svg {
      fill: #ffffff;
    }
  }

  .toast-inner {
    display: flex;
    align-items: center;

    .left-icon {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 10px;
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
  }

  &.toast-error {
    .toast-inner {
      .left-icon {
        background: #FFE9E3;
        fill: #010101;
      }
    }
  }

  &.toast-info {
    .toast-inner {
      .left-icon {
        background: #D6E6FF;
        fill: #010101;
      }
    }
  }

  &.toast-success {
    .toast-inner {
      .left-icon {
        background: #E2F2F6;
        fill: #010101;
      }
    }
  }

  &.toast-warning {
    .toast-inner {
      .left-icon {
        background: #EAEAEA;
        fill: #010101;
      }
    }
  }

  img {
    width: 16px;
    height: 16px;
  }

  p {
    margin: 0;
  }
}

.toast-fade-enter-active,
.toast-fade-leave-active {
  transition: opacity 0.5s;
}

.toast-fade-enter-from,
.toast-fade-leave-to {
  opacity: 0;
}
</style>
