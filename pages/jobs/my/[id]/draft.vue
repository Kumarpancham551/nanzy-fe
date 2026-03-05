<template>
  <div class="container darft-details">
    <div v-if="isDraft" class="job-edit-modal">
      <div class="draft-card-left">
        <img src="/assets/icons/happy.png" alt="" />
        <div>
          <h5>Drafted the job details</h5>
          <p>Click any text to edit.</p>
        </div>
      </div>
      <MazBtn outline color="black" rounded  @click="isEditing ? saveChanges() : isEditing = true">
        {{ isEditing ? 'Save Changes' : 'Edit Job' }}
      </MazBtn>
    </div>
    <!-- Header -->
    <div class="details-header">
      <div class="left">
        <div class="left-row-1">
          <span class="n-badge">DESIGN</span>
          <span class="n-badge" style="--badge-bg: #D6E6FF">SOFTWARE</span>
        </div>

        <div class="left-row-2">
          <template v-if="isEditing">
            <input
              v-model="editableFields.title"
              type="text"
              class="job-title-input"
              aria-label="Job title"
              placeholder="Enter Job title"
            />
          </template>
          <template v-else>
            <h1 class="job-title">
              {{ parsedContent.jobTitle || jobDescription.title }}
            </h1>
          </template>
        </div>

        <div class="job-location-section">
          

          <!-- isRemote Toggle -->
          <div v-if="isEditing" class="location-select">
            <div class="remote-toggle">
            <span>Hiring Remotely? </span>
            <MazSwitch
              v-model="isRemote"
              name="isRemote-switch"
            />
          </div>
            <!-- Flex container for both country and city dropdowns -->
            <div class="location-flex">
              <JobCreationLocationSearch
                mode="country"
                v-model="selectedCountry"
                :disabled="isRemote"
                label="Select Country"
              />

              <JobCreationLocationSearch
                mode="city"
                :selectedCountry="selectedCountry.code"
                :disabled="isRemote || !selectedCountry"
                v-model="selectedCity"
                label="Select City"
              />
            </div>
          </div>

          <!-- If Remote, show Remote location text -->
          <div v-else>
            <p class="m-0">Location: <b>{{ location }}</b></p>
          </div>
        </div>

      </div>

      <div class="right">
        <p class="location-header">Salary Range</p>
        <div class="salary-range-inputs">
            <div class="salary-range-1">
              <CustomSelect
                v-model="editableFields.salaryRange"
                :options="salaryRangeOptions"
              />
            </div>

            <div class="salary-range-2">
              <CustomSelect
                v-model="editableFields.salaryFrequency"
                :options="salaryFreqOptions"
              />
            </div>

          <div class="salary-range-3">
            <CustomSelect
              v-model="editableFields.currency"
              :options="currencyOptions"
            />
          </div>
          </div>

        <template v-if="isDraft">
          <MazBtn
            color="black"
            rounded
            class="mt-3"
            right-icon="arrow-right-white"
            @click="handlePublish"
          >
            Publish Job
          </MazBtn>
        </template>
        <template v-else>
          <span class="published-badge">Published</span>
        </template>
      </div>
    </div>

    <!-- Cards -->
    <div class="card-row">
      <InfoCard
        :title="jobDetails?.companyId?.name" 
        iconBg="#F5F5F5"
      >
        <template #icon>
          <img src="/assets/icons/human-pc.png" alt="" />
        </template>
      </InfoCard>

      <InfoCard :title="jobDetails.workType" subtitle="Work type" iconBg="#FFE9E3">
        <template #icon>
          <img src="/assets/icons/human-pc.png" alt="" />
        </template>
      </InfoCard>

      <InfoCard :title="jobDetails.workSchedule" subtitle="Work Schedule" iconBg="#D6E6FF">
        <template #icon>
          <img src="/assets/icons/help-icon.png" alt="" />
        </template>
      </InfoCard>

      <InfoCard :title="jobDetails.experienceLevel" subtitle="Experience" iconBg="#F6E2F5">
        <template #icon>
          <img src="/assets/icons/briefcase-icon.png" alt="" />
        </template>
      </InfoCard>
    </div>

    <!-- Content -->
    <div class="content">
      <div class="company-details">
        <h2 class="company-details-title">About {{ jobDetails?.companyId?.name || 'Google' }}</h2>
        <template v-if="isEditing">
            <input
              v-model="editableFields.description"
              type="text"
              class="job-description-input"
              aria-label="About Company"
              placeholder="Enter Company Description"
            />
          </template>
          <template v-else>
            <p class="company-details-subtitle">{{ editableFields.description }}</p>
          </template>
      </div>

      <!-- Job sections including Role overview -->
      <div 
        v-for="section in parsedContent.sections" 
        :key="section.title" 
        :class="['job-section', section.title.toLowerCase().replace(/\s+/g, '-')]"
      >
        <h3 class="section-title">{{ section.title }}</h3>
        
        <!-- View Mode -->
        <template v-if="!isEditing">
          <!-- Paragraph Type -->
          <div v-if="section.type === 'paragraph'" class="paragraph-content">
            <p>{{ section.items[0] || '' }}</p>
          </div>
          
          <!-- Bullet Type -->
          <div v-else-if="section.type === 'bullets'" class="bullet-content">
            <ul class="bullet-list">
              <li v-for="(item, index) in section.items" :key="index" class="bullet-item">
                {{ item }}
              </li>
            </ul>
          </div>
        </template>
        
        <!-- Edit Mode -->
        <template v-else>
          <!-- Paragraph Edit -->
          <div v-if="section.type === 'paragraph'" class="paragraph-edit">
            <textarea 
              v-model="editableSections[section.title].items[0]" 
              class="input-edit paragraph-edit"
              rows="3"
            ></textarea>
          </div>
          
          <!-- Bullets Edit -->
          <div v-else-if="section.type === 'bullets'" class="bullets-edit">
            <div 
              v-for="(item, index) in editableSections[section.title]?.items || []" 
              :key="index" 
              class="bullet-edit-item"
            >
              <div class="bullet-input-container">
                <input 
                  v-model="editableSections[section.title].items[index]" 
                  class="bullet-input" 
                  type="text" 
                  placeholder="Enter Here..."
                />
                <button 
                  @click="removeItem(section.title, index)" 
                  class="remove-btn" 
                  aria-label="Remove item"
                  :disabled="editableSections[section.title].items.length <= 1"
                >
                  <span class="remove-icon">×</span>
                </button>
              </div>
            </div>
            
            <MazBtn @click="addItem(section.title)" color="black" outline class="add-btn">
              <span class="add-icon">+</span> Add Item
            </MazBtn>
          </div>
        </template>
      </div>
    </div>

    <!-- Footer -->
    <footer class="bottom-footer">
      <div class="container">
        <div class="row">
          <div class="col-sm-6 footer-left">
            © 2025 Nenzy.ai / Crafted with love ♡ in India
          </div>
          <div class="col-sm-6 footer-right">
            <nav class="ft-social" aria-label="Social media links">
              <ul>
                <li><a href="https://medium.com/@nenzyy.ai" target="_blank" rel="noopener noreferrer"><img src="/assets/icons/social/medium.svg" alt="Medium"></a></li>
                <li><a href="https://www.linkedin.com/company/nenzy-ai" target="_blank" rel="noopener noreferrer"><img src="/assets/icons/social/linkedIn.svg" alt="LinkedIn"></a></li>
                <li><a href="https://www.instagram.com/nenzy.ai" target="_blank" rel="noopener noreferrer"><img src="/assets/icons/social/instagram.svg" alt="Instagram"></a></li>
                <li><a href="https://www.facebook.com/profile.php?id=61554610506177" target="_blank" rel="noopener noreferrer"><img src="/assets/icons/social/facebook.svg" alt="Facebook"></a></li>
                <li><a href="https://x.com/nenzy_ai" target="_blank" rel="noopener noreferrer"><img src="/assets/icons/social/twitter.svg" alt="Twitter"></a></li>
                <li><a href="https://www.youtube.com/@Nenzy-ai" target="_blank" rel="noopener noreferrer"><img src="/assets/icons/social/youtube.svg" alt="YouTube"></a></li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script lang="ts" setup>
import InfoCard from '~/components/JobCreation/InfoCard.vue';
import { getDraftJob, publishJob, updateDraftJob } from '~/services/jobs'
import { parseJobDescription } from '~/utils/markdownParser.ts';
import { currencyOptions, salaryFreqOptions, countryCurrencyMap } from '~/utils/constants/jobConstants.ts';
import { generateSalaryRanges } from '~/utils/formatUtils';

const route = useRoute()
const jobId = route.params.id as string

const { state, updatePreview, setLoading } = useJobCreation();
const isEditing = ref(false);

// Computed
const jobDetails = computed(() => state.value.preview?.jobDetails || {});
const jobDescription = computed(() => state.value.preview?.jobDescription || {});
const isDraft = computed(() => jobDetails.value.status === 'draft');
// Parse markdown content using the utility
const parsedContent = computed(() => parseJobDescription(
    jobDescription.value.content,
    jobDescription.value.title || ''
));

// Location state
const isRemote = ref<boolean>(true)
const selectedCountry = ref<string>('')
const selectedCity = ref<string>('')

// Initialize editable fields
const editableFields = reactive({
  title: jobDescription.value.title || '',
  description: jobDetails.value.companyId?.description || '',
  salary: jobDetails.value.salary || '',
  jobSummary: parsedContent.value.jobSummary || '',
  salaryRange: 'Not Disclosed',
  salaryFrequency: "year",
  currency: "USD" 
});

// Reactive location string
const location = computed(() => {
  return isRemote.value 
    ? 'Remote' 
    : `${selectedCity.value}${selectedCity.value && selectedCountry.value ? ', ' : ''}${selectedCountry.value}`
})

// Computed property for salary range options
const salaryRangeOptions = computed(() => {
  const selectedCurrency = currencyOptions.find(c => c.value === editableFields.currency) || currencyOptions[0];
  return generateSalaryRanges(selectedCurrency, editableFields.salaryFrequency);
});

// change currency based on selectedCountry
watch(selectedCountry, (newCountry) => {
  const newCurrency = countryCurrencyMap[newCountry?.code];

  if (newCurrency && currencyOptions.some(opt => opt.value === newCurrency)) {
    editableFields.currency = newCurrency;
  }
});


// Initialize and watch jobDetails for changes
watch(() => jobDetails.value, (newJobDetails) => {
  if (newJobDetails?.location) {
    isRemote.value = newJobDetails.location.isRemote ?? true
    selectedCountry.value = newJobDetails.location.country || ''
    selectedCity.value = newJobDetails.location.city || ''
  }

  // update salary
  if (newJobDetails?.salary?.isDisclosed) {
    const { currency, period, min, max } = newJobDetails.salary;

    editableFields.currency = currency || 'USD';
    editableFields.salaryFrequency = period || 'year';

    // Match the correct salaryRange from salaryRangeOptions
    const matchingRange = salaryRangeOptions.value.find(opt => {
      const { min: optMin, max: optMax } = opt.meta;
      const lowerMatch = optMin === null || (min >= optMin);
      const upperMatch = optMax === null || (max <= optMax);
      return lowerMatch && upperMatch && opt.meta.isDisclosed;
    });

    editableFields.salaryRange = matchingRange?.value || 'Not Disclosed';
  } else {
    // If not disclosed, reset to default
    editableFields.salaryRange = 'Not Disclosed';
    editableFields.currency = 'USD';
    editableFields.salaryFrequency = 'year';
  }

}, { immediate: true })

// Watcher for currency change
watch(() => editableFields.currency, () => {
  // Reset to default values when currency changes
  editableFields.salaryFrequency = 'year';
  editableFields.salaryRange = 'Not Disclosed';
});

// Create reactive editable sections from parsed content
const editableSections = reactive<Record<string, { type: string; items: string[] }>>({});

// Initialize editable sections when parsed content changes
watchEffect(() => {
  // Clear previous sections to avoid accumulation
  Object.keys(editableSections).forEach(key => {
    delete editableSections[key];
  });
  
  // Add new sections
  parsedContent.value.sections.forEach(section => {
    editableSections[section.title] = {
      type: section.type,
      items: [...section.items]
    };
  });
});

const addItem = (sectionTitle: string) => {
  if (!editableSections[sectionTitle]) {
    editableSections[sectionTitle] = { type: 'bullets', items: [] };
  }
  editableSections[sectionTitle].items.push('');
};

const removeItem = (sectionTitle: string, index: number) => {
  if (editableSections[sectionTitle]) {
    editableSections[sectionTitle].items.splice(index, 1);
  }
};

// Generate markdown content from editable sections
const generateMarkdownContent = () => {
  let content = `**Job Title:** ${editableFields.title}\n\n`
  
  Object.entries(editableSections).forEach(([title, section]) => {
    content += `**${title}:**\n`
    if (section.type === 'paragraph') {
      content += `${section.items[0]}\n\n`
    } else {
      section.items.forEach(item => {
        content += `- ${item}\n`
      })
      content += '\n'
    }
  })
  
  return content
}

const saveChanges = async () => {
  try {
    setLoading(true)

    // Prepare job content updates
    const contentUpdates = {
      title: editableFields.title,
      description: editableFields.description,
      content: generateMarkdownContent()
    }

    // Get the selected salary range option
    const selectedRange = salaryRangeOptions.value.find(
      (option) => option.value === editableFields.salaryRange
    );

    let salaryDetails = {};
    if (selectedRange && selectedRange.meta.isDisclosed) {
      salaryDetails = {
        min: selectedRange.meta.min,
        max: selectedRange.meta.max,
        currency: editableFields.currency || 'USD', // Default to USD
        period: editableFields.salaryFrequency || 'Yearly', // Default to Yearly
        isDisclosed: true
      };
    }

    // Prepare job details updates
    const detailsUpdates = {
      location: {
        isRemote: isRemote.value,
        city: isRemote.value ? undefined : selectedCity.value.name,
        country: isRemote.value ? undefined : selectedCountry.value.name
      },
      salary: {
        ...salaryDetails
      }
    }

    const result = await updateDraftJob(jobId, {
      ...detailsUpdates,
      ...contentUpdates
    });
  
    if (result.success) {
      updatePreview({
        jobDetails: detailsUpdates,
        jobDescription: contentUpdates
      });

      isEditing.value = false
    } else {
      // Handle error (e.g., show error message)
      console.error('Failed to update job:', result.message);
    }
  } catch (error) {
    console.error('Error saving changes:', error);
  } finally {
    setLoading(false)
  }
};

const handlePublish = async () => {
  const jobId = route.params.id as string;

  if (!jobId) {
    console.error('Missing job ID');
    return;
  }

  try {
    setLoading(true);    
    const { success } = await publishJob(jobId);

    if (success) {
      updatePreview({
        jobDetails: { status: 'published' },
      });

      await navigateTo(`/jobs/my/${jobId}/invite`);
    } else {
      console.error('Failed to publish job');
    }
  } catch (error) {
    console.error("Publishing error:", error);
  } finally {
    setLoading(false);
  }
};

onMounted(async () => {
  if (!jobDetails.value._id || jobDetails.value._id !== jobId) {
    setLoading(true);
    const result = await getDraftJob(jobId as string);
    if (result.success) {
      const { jobDetails, jobContent } = result.job;

      updatePreview({
        jobDetails: jobDetails,
        jobDescription: jobContent,
      });
    } else {
      console.error(result.message);
      // Optionally show toast/notification here
    }
    setLoading(false);
  }
});

</script>


<style scoped lang="scss">
.darft-details {
  font-size: 16px;
  
.salary-range-inputs {
  display: flex;
}

.bullets-edit {
  .bullet-edit-item {
    margin-bottom: 10px;
    .bullet-input-container {
      display: flex;
        position: relative;
            font-size: 16px;
      &::before {
          content: '';
          width: 5px;
          height: 5px;
          position: absolute;
          display: block;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          background: #010101;
          z-index: 2;
          border-radius: 5px;
        }
      .bullet-input {
        width: calc(100% - 15px);
        background: none;
        padding-left: 15px;
        padding-top: 4px;
        padding-bottom: 4px;
        border-bottom: 1px solid transparent;
            font-size: 16px;

        &:focus {
          outline: none;
              border-bottom: 1px solid #ccc;
        }
      }
    }
  }
}

.location-select {
  display: flex;
  align-items: center;
  .chs-input {
    max-width: 180px;
    .m-input-wrapper-input {
      .m-input-input {
        font-size: 16px;
        font-weight: 400;
      }
    }
  }
}

.remote-toggle {
  align-items: center;
  display: flex;
  margin-right: 10px;
  .m-switch__toggle {
    width: 68px !important;
    height: 30px !important;
    &::before {
      width: 68px !important;
      height: 30px !important;
      top: 0;
    }
    &::after {
      width: 20px !important;
      height: 20px !important;
      top: 5px !important;
      left: 10px !important;
    }
  }
}

.bullet-content {
  padding-left: 16px;
}

.job-location-section{
  display: flex;
  align-items: center;
}

.salary-range-inputs .custom-select-wrapper .select-label {
  display: none !important;
}
.salary-range-inputs {
  display: flex;
  justify-content: flex-end;
  gap: 6px;
  .m-select {
    .m-input {
      height: 40px !important; 
      font-size: 14px;
    }
  }
  .salary-range-1 {
    max-width: 180px;
  }
   .salary-range-2 {
    max-width: 120px;
  }
  .salary-range-3 {
    max-width: 100px;
  }
}

.left-row-2 {
  margin-bottom: 0.5rem;
}

.sejob-links {
  font-size: 14px;
  color: #010101 !important;
  margin-bottom: 1rem;
}

.details-header {
  display: flex;
  justify-content: space-between;
  align-items: stretch; /* to allow full height for children */
}

.left {
  flex: 2;
  display: flex;
  flex-direction: column;
  margin-top: 40px;

}

.left-row-1 {
  display: flex;
  gap: 5px;
}

.n-badge {
  min-width: 51px;
  height: 20px;
  border-radius: 74px;
  background-color: var(--badge-bg, #FFE9E3); /* Fallback to original color */
  font-size: 10px;
  font-weight: 300;
  padding: 0 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.job-title {
  margin: 8px 0;
  font-weight: 400;
  font-size: 50px;
  line-height: 100%;
}

.job-title-input {
  margin: 8px 0;
  font-weight: 400;
  font-size: 50px;
  line-height: 100%;
  width: 100%;
  padding: 0; /* Remove default input padding */
  font-family: inherit; /* Match surrounding text */
  color: inherit; /* Match surrounding text color */
  background: transparent; /* Remove default input background */
  border: none; /* Remove default border */
  border-bottom: 1px solid #ccc; /* Optional: visual cue for editing */
  outline: none; /* Remove focus outline (replace with custom if needed) */
}

/* Optional: Better focus state for accessibility */
.job-title-input:focus {
  border-bottom-color: grey; /* Example focus style */
}

.job-description-input {
  margin: 8px 0;
  font-weight: 400;
  font-size: 20px;
  line-height: 100%;
  background: transparent;
  border-bottom: 1px solid #ccc;
  outline: none;
}

.job-description-input:focus {
  border-bottom-color: grey;
}

.job-section {
  margin-bottom: 20px;
}

.location {
  font-size: 22px;
}

.right {
  /* 25% width */
  flex: 1;
  padding: 1rem 0; /* equidistant from top and bottom */
  text-align: right;
}

.salary {
  min-width: 244px;
  height: 60px;
  border-radius: 90px;
  background-color: #3C3C3C0F;
  padding: 0 8px;
  display: flex;
  align-items: center;
  justify-content: center;

  font-weight: 400;
  font-size: 20px;
  text-transform: uppercase;
}

.n-btn {
  height: 60px;
  padding: 0 40px;
}


.published-badge {
  padding: 8px 16px;
  background: #D6E6FF;
  color: black;
  border-radius: 20px;
  font-weight: 500;
}

.card-row {
  margin-top: 1.5rem;
  display: grid;
  gap: 25px;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  grid-template-columns: repeat(4, 1fr);
  @media screen and (max-width:800px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media screen and (max-width:480px) {
    grid-template-columns: repeat(1, 1fr);
  }
}

.content {
  width: 70%;
}

.company-details {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
}

.company-details-title {
  font-weight: 400;
  font-size: 40px;
}

.company-details-subtitle {
  font-weight: 400;
  font-size: 20px;
  line-height: 28px;
}

.section-title {
  margin-top: 10px;
  font-weight: 400;
  font-size: 30px;
}

.paragraph-content {
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
}

.bullet-list {
  font-weight: 400;
  font-size: 16px;
  line-height: 40px;
}

.footer-divider {
  margin: 30px -10vw;
}

.location-header {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 10px;
}

.location-flex {
  display: flex;
  gap: 20px;

}

.paragraph-edit {
  width: 100%;
  background: none;
  textarea {
    appearance: none;
    resize: none;
    &:focus {
      outline: none;
      border-bottom: 1px solid #ccc;
    }
  }
}

.location-flex  {
  .chs-input {
    flex: 1; 
    .m-input {
      background: none !important;
      height: 32px !important;
      min-height: 32px !important;
        box-shadow: none !important;
      margin-bottom: 0 !important;

      .m-input-wrapper {
      }
    }
  }
}

@media (max-width: 768px) {
  .location-flex {
    flex-direction: column; 
    gap: 15px; /* Adjust the gap between stacked elements */
  }
}

.job-edit-modal {
  background-color: #fff;
  padding: 12px 16px;
  border-radius: 8px;
  box-shadow: 0px 23px 18px 0px #0000000D;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 100;
  max-width: 450px;
  margin: 1rem auto;
  .draft-card-left {
    display: flex;
    align-items: center;
    img {
      width: 48px;
      margin-right: 8px;
    }
  }
  p {
    font-size: 15px;
    line-height: 1;
    margin-bottom: 0;
    font-weight: 500;
  }
  h5{
    font-size: 18px;
    line-height: 1.1;
    margin-bottom: 4px;
  }
  button {
    font-size: 13px;
    padding: 10px 14px !important;
    margin-left: 15px;
  }
}



.n-btn {
  font-weight: 600;
  padding: 8px 16px;
  background-color: #4caf50;
  color: white;
}

.n-btn:hover {
  background-color: #45a049;
}

.bottom-footer{
  border-top: 1px solid #DBC6BE;
  padding-top: 1.5rem;
  padding-bottom: 1.5rem;
  margin-top: 2rem;
}
}

</style>