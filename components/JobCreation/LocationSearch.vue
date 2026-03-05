<template>
  <div class="chs-input margin-5">
    <MazInput
      class="n-input"
      v-model="searchQuery"
      @focus="showSuggestions = true"
      @blur="handleBlur"
      :placeholder="placeholder"
      :disabled="disabled"
    />

    <div 
      v-if="showSuggestions && filteredItems.length > 0" 
      class="n-input-data"
      :class="{ 'disabled-styles': disabled }"
    >
      <ul class="list-group scrollable">
        <li
          v-for="item in filteredItems"
          :key="item.code"
          @mousedown.prevent
          @click="selectItem(item)"
          class="list-group-item"
          :class="[
            item.type,
            { 'selected': isSelected(item) }
          ]"
        >
          <span class="flag-container">
            <img
              v-if="item.type === 'country' && item.flag"
              :src="`https://flagcdn.com/16x12/${item.code.toLocaleLowerCase()}.png`"
              width="16"
              height="12"
              :alt="item.name"
            />
            <img 
              v-else
              src="/icons/globe-icon.svg" 
              alt="Globe Icon"
              width="16"
              height="12"
            />
          </span>
          <span class="name" v-html="highlightMatch(item.name)"></span>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import locationsData from '~/public/data/locations.json'
import type { PropType } from 'vue'

interface LocationItem {
  type: 'country' | 'city'
  name: string
  code: string
  flag?: string
  countryCode?: string
  countryName?: string
  searchString: string
}

const props = defineProps({
  modelValue: {
    type: [String, Object] as PropType<string | LocationItem>,
    default: ''
  },
  mode: {
    type: String as PropType<'country' | 'city' | 'both'>,
    default: 'both',
    validator: (value: string) => ['country', 'city', 'both'].includes(value)
  },
  selectedCountry: {
    type: String,
    default: ''
  },
  placeholder: {
    type: String,
    default: 'Search location...'
  },
  disabled: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue'])

const searchQuery = ref('')
const showSuggestions = ref(false)
const selectedItem = ref<LocationItem | null>(null)

// Initialize with modelValue
watch(() => props.modelValue, (newVal) => {
  if (!newVal) {
    searchQuery.value = ''
    selectedItem.value = null
  } else if (typeof newVal === 'string') {
    searchQuery.value = newVal
  } else {
    selectedItem.value = newVal
    searchQuery.value = newVal.name
  }
}, { immediate: true })

// Filter items based on mode and search query
const filteredItems = computed(() => {
  const query = searchQuery.value.toLowerCase().trim();
  const { mode, selectedCountry } = props;

  // Get base items based on mode
  const baseItems = locationsData.countries.flatMap(country => {
    const countryItem = {
      type: 'country' as const,
      name: country.name,
      code: country.code,
      flag: country.flag,
      searchString: country.searchString
    };

    const cityItems = country.cities.map(city => ({
      type: 'city' as const,
      name: city,
      code: `${country.code}_${city}`,
      countryCode: country.code,
      countryName: country.name,
      searchString: city.toLowerCase()
    }));

    if (mode === 'both') return [countryItem, ...cityItems];
    if (mode === 'country') return [countryItem];
    if (mode === 'city' && (!selectedCountry || selectedCountry === country.code)) return cityItems;
    return [];
  });

  // Apply search filter if needed
  const filtered = query
    ? baseItems.filter(item => item.searchString.includes(query))
    : baseItems;

  return filtered.slice(0, 150);
});

const selectItem = (item: LocationItem) => {
  if (props.disabled) return

  selectedItem.value = item
  searchQuery.value = item.name
  showSuggestions.value = false
  emit('update:modelValue', item)
}

const isSelected = (item: LocationItem) => {
  return selectedItem.value?.code === item.code
}

const highlightMatch = (text: string) => {
  if (!searchQuery.value.trim()) return text
  const regex = new RegExp(`(${escapeRegExp(searchQuery.value)})`, 'gi')
  return text.replace(regex, '<strong>$1</strong>')
}

const escapeRegExp = (string: string) => {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

const handleBlur = () => {
  setTimeout(() => {
    showSuggestions.value = false
  }, 200)
}
</script>

<style scoped>
::v-deep .m-input {
    border-radius: 10px;
    box-shadow: 0px 23px 13px 0px #00000015;
}

.n-input-data {
    position: absolute;
    width: 100%;
    border-radius: 10px;
    box-shadow: 0px 15px 33px 3px #00000029;
    z-index: 10;
    overflow: hidden; /* Keep this as hidden */
    background: white; /* Add background to cover content */
}

.n-input-data .list-group {
    padding: 15px 20px;
    background-color: #fff;
    text-align: left;
}

.n-input-data .list-group-item {
    border: none;
    gap: 10px;
    cursor: pointer;
    padding: 5px 0;
    font-size: 14px;
}

.n-input-data .list-group-item p {
    margin: 0;
    font-size: 16px;
    color: var(--maz-color-black);
    text-decoration: none;
}

.scrollable {
    max-height: 246px;
    overflow-y: auto;
    scrollbar-width: thin;
    scrollbar-color: #c7c1c1 transparent;
}

.list-group-item {
    display: flex;
    align-items: center;
    cursor: pointer;
    justify-content: flex-start;
}

.list-group-item:hover p {
    color: #696767;
}

.icon-container {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 30px;
    height: 30px;
    background-color: #F7F7F7;
    border-radius: 54px;
}

strong {
    font-weight: 800;
}

.job-title-input-container {
    position: relative;
    width: 100%;
}

/* Search button styling */
.search-button {
    position: absolute;
    border-radius: 10px;
    width: 40px;
    height: 40px;
    right: 20px;
    background: #FF6641;
    border: none;
    cursor: pointer;
}

.search-button:hover {
    background: #E55C3A;
}

.search-icon {
    width: 14px;
    height: 14px;
}

.n-input ::v-deep .m-input-input::placeholder {
    color: #696767 !important;
}
</style>