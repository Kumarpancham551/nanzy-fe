<template>
  <div class="custom-select-wrapper">
    <label :for="id" class="select-label">{{ label }}</label>
    <MazSelect
      :id="id"
      :model-value="modelValue"
      @update:model-value="updateValue"
      :options="options"
      :disabled="disabled"
      :list-position="listPosition"
      class="select-dropdown"
    />
  </div>
</template>

<script setup>
defineProps({
  modelValue: [String, Number],
  label: String,
  id: {
    type: String,
    default: () => `custom-select-${Math.random().toString(36).substring(7)}`,
  },
  options: {
    type: Array,
    default: () => [],
  },
  disabled: Boolean,
  listPosition: {
    type: String,
    default: "bottom",
  },
})

const emit = defineEmits(["update:modelValue"])

function updateValue(value) {
  emit("update:modelValue", value)
}
</script>

<style scoped>
.select-label {
  font-weight: 300;
  font-size: 14px;
  line-height: 49px;
  color: #696767;
}

.m-select {
  box-shadow: 0px 13px 5px 0px #00000007;
  border-radius: 6px;
}

::v-deep(.m-input-wrapper) {
  border-radius: 6px;
  border-color: #f7f7f7 !important;
}

::v-deep(.m-select-input) {
  height: 60px !important;
}

::v-deep(.m-select-menu) {
  min-width: auto !important;
  width: 100% !important;
}

::v-deep(.m-select-list-item.--is-selected) {
  background-color: #FFE9E3 !important;
}
</style>
