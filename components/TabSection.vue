<template>
  <div class="tabs-container">
    <div class="tabs">
      <button class="tab-btn active" @click="scrollToSection('feedback')">
        Feedback
      </button>

      <button class="tab-btn" @click="scrollToSection('skills')">Skills</button>

      <button class="tab-btn" @click="scrollToSection('experience')">
        Experience
      </button>

      <button class="tab-btn" @click="scrollToSection('education')">
        Education
      </button>

      <button class="tab-btn" @click="scrollToSection('projects')">
        Projects
      </button>

      <button class="tab-btn" @click="scrollToSection('awards')">Awards</button>

      <button class="tab-btn" @click="scrollToSection('interests')">
        Interests
      </button>

      <button class="tab-btn" @click="scrollToSection('other')">Other</button>
    </div>
  </div>
</template>

<script setup>
import { useSectionScroll } from '~/composables/useSectionScroll'

const { scrollToSection } = useSectionScroll()
</script>

<style scoped lang="scss">
.tabs-container {
  margin-bottom: 2rem;

  .tabs {
    display: flex;
    gap: 15px 22px;
    flex-wrap: wrap;

    .tab-btn {
      background: rgba(255, 255, 255, 0.6);
      border: none;
      padding: 10px 1.2rem;
      font-size: 15px;
      color: #010101;
      cursor: pointer;
      white-space: nowrap;
      border-radius: 6px;

      &.active,
      &:hover {
        color: #333;
        font-weight: 500;
        background: #ffffff;
        box-shadow: 0px 23px 18px rgba(0, 0, 0, 0.0509804);
        border-radius: 6px;
      }
    }
  }
}
</style>
