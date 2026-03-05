<template>
  <div class="container darft-details">
    <!-- Header -->
    <div class="header">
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
            />
          </template>
          <template v-else>
            <h1 class="job-title">
              {{ parsedContent.jobTitle || jobDescription.title }}
            </h1>
          </template>
        </div>



        <div class="left-row-3">
          <p class="location">{{ jobDetails.location || 'New York, USA' }}</p>
        </div>

      </div>

      <div class="right">
        <template v-if="isEditing">
          <input
            v-model="editableFields.salary"
            class="salary-input"
            placeholder="Enter Salary"
          />
        </template>
        <template v-else>
          <span class="salary">{{ jobDescription.salary || '$100K – 150K/yr' }}</span>
        </template>

        <template v-if="isDraft">
          <div class="edit-publish-row" >
            <MazBtn
              color="black"
              outline
              rounded
              @click="isEditing ? saveChanges() : isEditing = true"
            >
              {{ isEditing ? 'Save Changes' : 'Edit Job' }}
            </MazBtn>

            <MazBtn
              color="black"
              rounded
              right-icon="arrow-right-white"
              @click="handlePublish"
            >
              Publish Job
            </MazBtn>
          </div>
        </template>
        <template v-else>
          <span class="published-badge">Published</span>
        </template>
      </div>
    </div>

    <!-- Cards -->
    <div class="card-row">
      <InfoCard
        :title="jobDetails.companyName || 'Google Inc'" 
        :subtitle="jobDetails.companyWebsite || 'www.google.com'" 
        :link="jobDetails.companyWebsite ? `https://${jobDetails.companyWebsite}` : 'https://www.google.com'"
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
        <h2 class="company-details-title">About {{ jobDetails.companyName || 'Google' }}</h2>
        <p class="company-details-subtitle">{{ jobDetails.companyDescription || "At Google, we're passionate about organizing the world's information..." }}</p>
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
              rows="4"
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
            
            <button @click="addItem(section.title)" class="add-btn">
              <span class="add-icon">+</span> Add Item
            </button>
          </div>
        </template>
      </div>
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
</template>

<script lang="ts" setup>
import InfoCard from '~/components/JobCreation/InfoCard.vue';
import { publishJob } from '~/services/jobs'
import { parseJobDescription } from '~/utils/markdownParser.ts';

const { state, updatePreview, setLoading } = useJobCreation();
const isEditing = ref(false);

// Computed
const jobDetails = computed(() => state.value.preview?.jobDetails || {});
const jobDescription = computed(() => state.value.preview?.jobDescription || {});
const isDraft = computed(() => jobDetails.value.status === 'draft');

// Parse markdown content using the utility
const parsedContent = computed(() => {
  return parseJobDescription(
    jobDescription.value.content,
    jobDetails.value.title || ''
  );
});

// Initialize editable fields
const editableFields = reactive({
  title: jobDetails.value.title || '',
  salary: jobDetails.value.salary || '',
  jobSummary: parsedContent.value.jobSummary || ''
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

const saveChanges = () => {
  // Update your state/store here
  isEditing.value = false
}

const handlePublish = async () => {
  const route = useRoute()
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

      await navigateTo(`/jobs/my/${jobId}/invite`, { replace: true });
    } else {
      console.error('Failed to publish job');
    }
  } catch (error) {
    console.error("Publishing error:", error);
  } finally {
    setLoading(false);
  }
};

</script>


<style scoped>

.paragraph-edit {
  width: 100%;
}

.edit-publish-row {
  display: flex;
  gap: 15px;
  .m-btn {
    padding: 10px 20px;
  }
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: stretch; /* to allow full height for children */
}

.left {
  /* 75% width */
  flex: 3;
  display: flex;
  flex-direction: column;
}

.left-row-1 {
  margin-top: 40px;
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

.job-section {
  margin-bottom: 20px;
}

.location {
  font-size: 22px;
}

.right {
  /* 25% width */
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-end;
  padding: 1rem 0; /* equidistant from top and bottom */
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

.bottom-footer{
  border-top: 1px solid #DBC6BE;
  padding-top: 1.5rem;
  padding-bottom: 1.5rem;
  margin-top: 2rem;
}
</style>
