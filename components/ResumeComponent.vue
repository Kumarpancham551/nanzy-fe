<template>
  <div class="resume-section">
    <div class="resume-header">
      <h2 class="section-title">Resume</h2>

      <MazBtn
        v-if="showUploadButton"
        fab
        right-icon="arrow-right-white"
        class="action-btn move-forward-btn"
      >
        Upload Resume
      </MazBtn>
    </div>

    <div class="resume-card">
      <!-- Skills -->
      <div id="skills">
        <template v-if="resumeData?.skills?.length">
          <h3>Skills & Expertise</h3>
          <div class="skills-container mb-4">
            <div class="skill-row">
              <div
                v-for="(skill, index) in resumeData.skills"
                :key="index"
                class="skill-tag"
                :class="getSkillTagClass(index)"
              >
                {{ skill }}
              </div>
            </div>
          </div>
        </template>
      </div>

      <!-- Experience -->
      <div id="experience">
        <template v-if="resumeData?.experience?.length">
          <h3>Experience</h3>
          <div>
            <div
              v-for="(exp, index) in resumeData.experience"
              :key="exp._id?.$oid || index"
              class="experience-item"
            >
              <div class="experience-marker">
                <div class="marker">{{ getInitial(exp.company) }}</div>
              </div>
              <div class="experience-content">
                <div class="job-title">{{ exp.jobTitle }}</div>
                <div class="company-info">
                  <span class="company">{{ exp.company }}</span> /
                  <span class="location">{{ exp.location }}</span> /
                  <span class="duration">{{ exp.duration }}</span>
                  <!-- <span v-if="exp.isCurrent" class="current-badge">Current</span> -->
                </div>
                <ul v-if="exp.summary" class="job-responsibilities">
                  <li v-for="(point, i) in exp.summary.split(';')" :key="i">
                    {{ point.trim() }}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </template>
      </div>

      <!-- Education -->
      <div id="education">
        <template v-if="resumeData?.education?.length">
          <h3>Education</h3>
          <div>
            <div
              v-for="(edu, index) in resumeData.education"
              :key="edu._id?.$oid || index"
              class="education-item"
            >
              <div class="education-marker">
                <div class="marker">{{ getInitial(edu.institution) }}</div>
              </div>
              <div class="education-content">
                <div class="degree">{{ edu.degree }}</div>
                <div class="institution-info">
                  <span class="institution">{{ edu.institution }}</span> /
                  <span class="location">{{ edu.location }}</span> /
                  <span class="duration">{{ edu.duration }}</span>
                  <span v-if="edu.score" class="score">
                    / ({{ edu.score }})</span
                  >
                </div>
              </div>
            </div>
          </div>
        </template>
      </div>

      <!-- Projects -->
      <div id="projects">
        <template v-if="resumeData?.projects?.length">
          <h3>Projects</h3>
          <ul class="projects-list">
            <li v-for="(project, index) in resumeData.projects" :key="index">
              <strong>{{ project.title }}</strong>
              <span v-if="project.description">
                - {{ project.description }}</span
              >
            </li>
          </ul>
        </template>
      </div>

      <!-- Awards -->
      <div id="awards">
        <template v-if="resumeData?.awards?.length">
          <h3>Awards / Certifications</h3>
          <ul class="awards-list">
            <li v-for="(award, index) in resumeData.awards" :key="index">
              <strong v-if="award.title">{{ award.title }}</strong>
              <span v-if="award.description"> - {{ award.description }}</span>
              <span v-if="award.date" class="award-date"
                >({{ award.date }})</span
              >
            </li>
          </ul>
        </template>
      </div>

      <!-- Interests -->
      <div id="interests">
        <template v-if="resumeData?.interests?.length">
          <h3>Interests</h3>
          <ul class="interests-list">
            <li v-for="(interest, index) in resumeData.interests" :key="index">
              {{ interest }}
            </li>
          </ul>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useResume } from '~/composables/useResume'

const { resumeData, fetchResume, getInitial, getSkillTagClass } = useResume()

const route = useRoute()
const showUploadButton = computed(() => route.path.includes('/my-profile'))

const props = defineProps({
  force: true,
  candidateResumeId: String,
})

// Fetch resume data when component mounts
onMounted(async () => {
  await fetchResume({ candidateResumeId: props.candidateResumeId })
})
</script>

<style scoped lang="scss">
.resume-section {
  .resume-header {
    display: flex;
    justify-content: space-between;
    align-items: center;

    .action-btn {
      height: 40px;
      padding: 8px 15px;
      font-weight: 400;
      font-size: 14px;
      border-radius: 6px;
      max-width: 170px;
      width: 100%;
      margin-bottom: 0.6rem;

      @media screen and (max-width: 767px) {
        max-width: 100%;
        width: 100%;
      }

      &.move-forward-btn {
        background: #ff6641;

        &:hover,
        &:focus,
        &:active {
          background: #f3603c !important;
        }
      }
    }
  }

  .resume-card {
    background-color: rgba(255, 255, 255, 0.56);
    border-radius: 10px;
    padding: 2.2rem;
    margin-bottom: 20px;

    h3 {
      font-size: 1.4rem;
      font-weight: 500;
      margin-bottom: 20px;
    }
  }

  .skills-container {
    .skill-row {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 10px;
      max-width: 800px;

      .skill-tag {
        padding: 8px 12px;
        border-radius: 6px;
        font-size: 14px;

        &.skill1 {
          background-color: #e0f7fa; // Light cyan
        }

        &.skill2 {
          background-color: #fff3e0; // Light orange
        }

        &.skill3 {
          background-color: #e8f5e9; // Light green
        }

        &.skill4 {
          background-color: #f3e5f5; // Light purple
        }

        &.skill5 {
          background-color: #fffde7; // Light yellow
        }
      }
    }
  }

  .experience-item,
  .education-item {
    display: flex;
    margin-bottom: 25px;

    .experience-marker,
    .education-marker {
      margin-right: 15px;
      position: relative;

      &::after {
        content: '';
        width: 1px;
        display: block;
        height: 100%;
        position: absolute;
        top: 30px;
        background: #cecece;
        left: 15px;
      }

      .marker {
        width: 30px;
        height: 30px;
        border-radius: 15px;
        background-color: #ffffff;
        border: 1px solid #ff6641;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 400;
      }
    }

    .experience-content,
    .education-content {
      flex: 1;

      .job-title,
      .degree {
        font-size: 1.4rem;
        font-weight: 500;
        margin-bottom: 5px;
        color: #010101;
      }

      .company-info,
      .institution-info {
        font-size: 1rem;
        color: #010101;
        margin-bottom: 10px;

        .company,
        .institution {
          font-weight: 500;
        }
      }

      .job-responsibilities {
        padding-left: 20px;

        li {
          font-size: 15px;
          margin-bottom: 5px;
          color: #010101;
          font-weight: 400;
        }
      }
    }
  }

  .projects-list,
  .awards-list,
  .interests-list {
    padding-left: 20px;
    margin-bottom: 1.6rem;

    li {
      font-size: 16px;
      margin-bottom: 10px;
      font-weight: 400;
    }
  }
}

.experience-item {
  &:last-child {
    .experience-marker {
      &::after {
        display: none;
      }
    }
  }
}

.education-item {
  &:last-child {
    .education-marker {
      &::after {
        display: none;
      }
    }
  }
}

.section-title {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 15px;
}
</style>
