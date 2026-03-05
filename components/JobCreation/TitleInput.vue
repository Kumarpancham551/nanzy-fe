<template>
    <div class="chs-input margin-5">
        <MazInput
            class="n-input"
            ref="inputRef"
            v-model="inputValue"
            @focus="showSuggestions  = true"
            @blur="onBlur"
            @keydown.enter="onEnter"
            :placeholder="placeholder"
        >
            <template v-if="showRightIcon" #right-icon>
                <button 
                    class="search-button"
                    @click.stop="handleSearch"
                    @mousedown.prevent
                    aria-label="Search jobs"
                >
                    <img 
                        src="/assets/icons/search-icon-white.svg" 
                        alt="Search" 
                        class="search-icon"
                    />
                </button>
            </template>
        </MazInput>
        <div v-if="showSuggestions && filteredTitles.length" class="n-input-data">
            <ul class="list-group scrollable">
                <li
                    v-for="item in filteredTitles"
                    :key="item.title"
                    @click="selectTitle(item)"
                    @mousedown.prevent
                    class="list-group-item"
                >
                    <span class="icon-container">
                        <span>{{ item.icon }}</span>
                    </span>
                    <p v-html="highlightMatch(item.title)"></p>
                </li>
            </ul>
        </div>
        <div v-if="loading">Loading suggestions...</div>
        <div v-if="error" class="error-message">Failed to load suggestions</div>
    </div>
</template>

<script setup lang="ts">
import { useCachedFetch } from '~/composables/useCachedFetch';

interface JobTitle {
    _id: string;
    icon: string;
    title: string;
}

const props = withDefaults(defineProps<{
    modelValue: JobTitle | null;
    showRightIcon?: boolean;
    onSearch?: () => void;
    placeholder?: string;
    onEnter?: () => void;
}>(), {
    modelValue: null,
    showRightIcon: false,
    onSearch: undefined,
    placeholder: 'E.g. Frontend Developer, Sales, Manager, etc.',
    onEnter: undefined,
});

const emit = defineEmits<{
    (e: 'update:modelValue', value: JobTitle | null): void;
}>();

// Use the composable
const { data: jobTitles, loading, error, fetchData } = useCachedFetch<JobTitle[]>(
    'jobTitles',
    '/job-titles'
);

// Refs
const inputRef = ref<HTMLInputElement | null>(null)
const inputValue = ref('')
const showSuggestions = ref(false)
const selectedTitle = ref<JobTitle | null>(null)

// Initialize with prop value
onMounted(() => {
    fetchData();
    if (props.modelValue) {
        selectedTitle.value = props.modelValue;
        inputValue.value = props.modelValue.title;
    }
});

const filteredTitles = computed(() => {
    if (!jobTitles.value) return [];

    const query = inputValue.value.trim().toLowerCase();

    if (!query) {
        return jobTitles.value.slice(0, 100)
    }

    return jobTitles.value
        .filter(item => item.title.toLowerCase().includes(query))
        .slice(0, 10)
});

// Handle title selection
const selectTitle = (item: JobTitle) => {
    selectedTitle.value = item
    inputValue.value = item.title
    showSuggestions.value = false
    emit('update:modelValue', item)
}

const onBlur = () => {
    setTimeout(() => {
        showSuggestions.value = false
        if (selectedTitle.value && inputValue.value !== selectedTitle.value.title) {
            selectedTitle.value = null;
        }
    }, 200)
}

const highlightMatch = (title: string) => {
    const query = inputValue.value.trim();
    if (!query) return title;

    const regex = new RegExp(`(${query})`, 'ig');
    return title.replace(regex, '<strong>$1</strong>');
};

// Handle search action
const handleSearch = () => {
    if (props.onSearch) {
        props.onSearch(); // Pass the full object if available
    }
    showSuggestions.value = false

    emit('update:modelValue', selectedTitle.value);
    (document.activeElement as HTMLElement)?.blur();
};

const onEnter = () => {
    if (props.onEnter) {
        props.onEnter();
    }

    emit('update:modelValue', selectedTitle.value);
    (document.activeElement as HTMLElement)?.blur();
};

// Handle input clearing
watch(inputValue, debounce((newVal) => {
    if (!newVal.trim()) {
        selectedTitle.value = null;
        emit('update:modelValue', null);
    }
}, 300))

// Watch for external modelValue changes
watch(() => props.modelValue, (newVal) => {
    if (!newVal) {
        inputValue.value = '';
        selectedTitle.value = null;
    } else {
        selectedTitle.value = newVal;
        inputValue.value = newVal.title;
    }
});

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
    padding: 18px 30px;
    background-color: #fff;
}

.n-input-data .list-group-item {
    border: none;
    gap: 15px;
    cursor: pointer;
    padding: 5px 0;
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