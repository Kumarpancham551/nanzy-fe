<template>
  <div class="col-lg-2">
    <NuxtLink :key="$route.fullPath" @click.prevent="moveToResult">
      <div class="user-card">
        <div class="user-card-header">
          <div class="user-icon" :style="{ backgroundColor: bgColor }">
            <img
              v-if="profilePic"
              :src="profilePic"
              alt="pfp"
              referrerpolicy="no-referrer"
              class="pfp"
            />
            <span class="initials" v-else>{{
              fullName?.[0].toUpperCase()
            }}</span>
          </div>
          <div v-if="rating" class="user-progress">
            <CircleProgressBar
              :percent="ratingsPercentage"
              fill="#FF6641"
              size="38"
              border="2"
              borderbg="1"
              emptycolor="#FFFFFF"
              showpercent="{true}"
              textClassName="circle-progress-text"
            />
            <div class="num-text">{{ rating }}/<sub>10</sub></div>
          </div>
        </div>
        <div class="user-text">
          <h4>{{ fullName }}</h4>
          <div class="exp-info">{{ experience ? experience : '1+ yrs' }}</div>
          <!-- <span>{{ formatDate(ratingDate ?? new Date()) }}</span> -->
          <span>{{ location ? location : 'New York, USA' }}</span>
          <p>{{ jobTitle }}</p>
        </div>
        <!-- <div class="user-rating">
                    <p>{{ rating ?? "--" }}<span>/10</span></p>
                </div> -->
        <button class="hire-btn">
          Hire Me <img src="/assets/icons/arrow-right.svg" class="mx-1" />
        </button>
      </div>
    </NuxtLink>
  </div>
</template>

<script>
import CircleProgressBar from './CircleProgressBar.vue'

export default {
  props: {
    fullName: String,
    profilePic: String,
    jobTitle: String,
    rating: Number,
    ratingDate: String,
    resultId: String,
    index: Number,
    experience: String,
    jobId: String,
    candidateId: String,
    resultObj: Object,
  },
  computed: {
    bgColor() {
      const colors = ['#f39c12', '#e74c3c', '#8e44ad', '#2980b9', '#2ecc71']
      return colors[this.index % colors.length]
    },
    ratingsPercentage() {
      const rating = this.rating
      const maxRating = 10

      const percentage = (rating / maxRating) * 100
      return percentage
    },
  },
  methods: {
    async moveToResult() {
      await navigateTo(
        `/jobs/${this.jobId}/result?resultId=${this.resultId}&candidateId=${this.candidateId}`
      )
    },
    formatDate(dateStr) {
      const date = new Date(dateStr)
      const day = date.getUTCDate()
      const month = date.toLocaleString('en-US', { month: 'short' })

      function getOrdinalSuffix(day) {
        if (day > 3 && day < 21) return 'th'
        switch (day % 10) {
          case 1:
            return 'st'
          case 2:
            return 'nd'
          case 3:
            return 'rd'
          default:
            return 'th'
        }
      }

      const dayWithSuffix = day + getOrdinalSuffix(day)
      return `${dayWithSuffix} ${month}`
    },
  },
}
</script>

<style scoped lang="scss">
.pfp {
  border-radius: 20px;
}

.initials {
  color: white;
}
.user-card {
  .user-card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    .num-text {
      font-size: 0.8rem;
      color: #010101;
    }
  }
  .user-text {
    .exp-info {
      font-size: 1.1rem;
      color: #010101;
    }
  }
  .hire-btn {
    width: 97px;
    height: 30px;
    background: #f7f7f7 !important;
    border-radius: 64px;
    color: #010101 !important;
    font-weight: 400 !important;
    font-size: 0.85rem !important;
  }
}
::v-deep .user-card .current-counter {
  font-size: 0.6rem;
  color: #010101;
  font-weight: 300;
  &::after {
    content: '%';
    right: -10px;
  }
}
</style>
