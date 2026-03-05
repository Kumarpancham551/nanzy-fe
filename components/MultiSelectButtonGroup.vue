<template>
  <div class="fl-outer-block">
    <h3 v-if="label" class="fl-title">{{ label }}</h3>
    <p v-if="subtitle" class="fl-subtitle">{{ subtitle }}</p>
    <div class="dprt-flex-2">
      <div v-for="(option, index) in normalizedOptions" :key="index">
        <button
          :class="{
            'btn btn-rounded': true,
            'selected': isSelected(option.value),
            'size-small': size === 'small',
            'size-medium': size === 'medium',
            'size-large': size === 'large'
          }"
          @click="toggleSelection(option.value)"
          @keydown.space.prevent="toggleSelection(option.value)"
          @keydown.enter="toggleSelection(option.value)"
          type="button"
          role="checkbox"
          :aria-checked="isSelected(option.value)"
        >
          {{ option.label }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'

interface Option {
  label: string
  value: string | number
}

const props = defineProps({
  options: {
    type: [Array, Array as PropType<Option[]>] as PropType<Array<string | number | Option>>,
    required: true,
    validator: (options: Array<string | number | Option>) => 
      options.every(opt => 
        typeof opt === 'string' || 
        typeof opt === 'number' || 
        (typeof opt === 'object' && opt.label && opt.value)
      )
  },
  modelValue: {
    type: Array as PropType<Array<string | number>>,
    default: () => []
  },
  label: {
    type: String,
    default: ''
  },
  subtitle: {
    type: String,
    default: ''
  },
  size: {
    type: String as PropType<'small' | 'medium' | 'large'>,
    default: 'medium',
    validator: (value: string) => ['small', 'medium', 'large'].includes(value)
  }
})

const emit = defineEmits(['update:modelValue'])

// Convert string/number options to {label, value} format
const normalizedOptions = computed(() => {
  return props.options.map(option => {
    if (typeof option === 'string' || typeof option === 'number') {
      return {
        label: String(option),
        value: option
      }
    }
    return option
  })
})

const isSelected = (value: string | number) => {
  return props.modelValue.includes(value)
}

const toggleSelection = (value: string | number) => {
  const newSelection = [...props.modelValue]
  const valueIndex = newSelection.indexOf(value)

  if (valueIndex !== -1) {
    newSelection.splice(valueIndex, 1) // Deselect
  } else {
    newSelection.push(value) // Select
  }

  emit('update:modelValue', newSelection)
}
</script>

<style scoped>
.btn.size-small {
  padding: 0.375rem 0.75rem;
  font-size: 0.75rem;
}

.btn.size-medium {
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
}

.btn.size-large {
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
}

.selected {
    background-color: black;
    color: white;
}
</style>