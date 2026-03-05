<template>
  <!-- Interview feedback section -->
  <div class="feedback-section">
    <h2 class="section-title">Interview feedback</h2>
    <div class="evaluation-criteria">
      <h3>Evaluation Criteria</h3>

      <div class="rating-cards">
        <div class="rating-card overall-card">
          <div class="rating-title">Overall Rating</div>
          <div class="rating-score">
            <span class="score">{{ overallRating ?? '08' }}</span>
            <span class="total">/10</span>
          </div>
          <CircleProgressBar
            :percent="countPercentage(overallRating ?? '8.5')"
            fill="#FF6641"
            size="74"
            border="4"
            borderbg="4"
            emptycolor="#FFFFFF"
            showpercent="{true}"
          />
        </div>

        <div class="rating-card">
          <div class="rating-title">Skills</div>
          <div class="rating-score-small">{{ skills ?? '9' }} / 10</div>
          <CircleProgressBar
            :percent="countPercentage(skills ?? '9')"
            fill="#20CEAC"
            size="126"
            border="8"
            borderbg="8"
            emptycolor="#FFFFFF"
            showpercent="{true}"
          />
        </div>

        <div class="rating-card">
          <div class="rating-title">Problem Solving</div>
          <div class="rating-score-small">{{ problemSolving ?? '7' }} / 10</div>
          <CircleProgressBar
            :percent="countPercentage(problemSolving ?? '7')"
            fill="#010101"
            size="126"
            border="8"
            borderbg="8"
            emptycolor="#FFFFFF"
            showpercent="{true}"
          />
        </div>

        <div class="rating-card">
          <div class="rating-title">Communication</div>
          <div class="rating-score-small">{{ communication ?? '3' }} / 10</div>
          <CircleProgressBar
            :percent="countPercentage(communication ?? '3')"
            fill="#FF6641"
            size="126"
            border="8"
            borderbg="8"
            emptycolor="#FFFFFF"
            showpercent="{true}"
          />
        </div>
      </div>
    </div>

    <!-- Nenzy's View -->
    <div class="nenzy-view">
      <h3>Nenzy's View</h3>
      <div class="feedback-card">
        <div class="feedback-left">
          <div class="quote-icon">
            <svg
              width="26"
              height="25"
              viewBox="0 0 26 25"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10.3564 5.02051C8.24512 5.41829 6.76107 6.94824 5.9043 9.61035C5.47591 10.9261 5.26172 12.2266 5.26172 13.5117C5.26172 13.6647 5.26172 13.8024 5.26172 13.9248C5.29232 14.0166 5.32292 14.2461 5.35352 14.6133H10.3564V24.6191H0.580078V15.3936C0.580078 10.8649 1.48275 7.37663 3.28809 4.92871C5.09342 2.48079 7.44954 1.07324 10.3564 0.706055V5.02051ZM25.8242 5.02051C24.1413 5.2959 22.8561 6.24447 21.9688 7.86621C21.112 9.48796 20.6836 11.3545 20.6836 13.4658C20.6836 13.6494 20.6836 13.833 20.6836 14.0166C20.7142 14.2002 20.7601 14.3991 20.8213 14.6133H25.8242V24.6191H16.002V15.3936C16.002 11.7523 16.7669 8.50879 18.2969 5.66309C19.8268 2.78678 22.3359 1.13444 25.8242 0.706055V5.02051Z"
                fill="#010101"
              />
            </svg>
          </div>
          <h4 class="feedback-title">{{ summaryTitle ?? 'Excellent' }}</h4>
          <p class="feedback-text">
            {{
              summaryText ??
              `Amelia creates intuitive, user-centric payment
            experiences with a strong focus on usability, security, and design
            consistency. She is skilled in crafting scalable solutions and would
            benefit from strengthening her usability testing approach and
            communication with non-design stakeholders.`
            }}
          </p>
        </div>
        <div class="reviewer-info">
          <img
            src="../public/assets/login-user.png"
            alt="Reviewer"
            class="reviewer-image"
          />
        </div>
      </div>
    </div>

    <!-- Other Evaluation Criteria -->
    <div class="other-evaluation">
      <h3>Other Evaluation Criteria</h3>

      <div class="rating-cards">
        <div class="rating-card">
          <div class="rating-title">Confidence</div>
          <div class="rating-score-small">{{ confidence ?? '3' }}/ 10</div>
          <CircleProgressBar
            :percent="countPercentage(confidence ?? '3')"
            fill="#FF6641"
            size="126"
            border="8"
            borderbg="8"
            emptycolor="#FFFFFF"
            showpercent="{true}"
          />
        </div>

        <div class="rating-card">
          <div class="rating-title">Adaptability</div>
          <div class="rating-score-small">{{ adaptability ?? '4.5' }} / 10</div>
          <CircleProgressBar
            :percent="countPercentage(adaptability ?? '4.5')"
            fill="#FF6641"
            size="126"
            border="8"
            borderbg="8"
            emptycolor="#FFFFFF"
            showpercent="{true}"
          />
        </div>

        <div class="rating-card">
          <div class="rating-title">Collaboration</div>
          <div class="rating-score-small">{{ collaboration ?? '3' }} / 10</div>
          <CircleProgressBar
            :percent="countPercentage(collaboration ?? '3')"
            fill="#010101"
            size="126"
            border="8"
            borderbg="8"
            emptycolor="#FFFFFF"
            showpercent="{true}"
          />
        </div>

        <div class="rating-card">
          <div class="rating-title">Leadership</div>
          <div class="rating-score-small">{{ leadership ?? '5' }} / 10</div>
          <CircleProgressBar
            :percent="countPercentage(leadership ?? '5')"
            fill="#010101"
            size="126"
            border="8"
            borderbg="8"
            emptycolor="#FFFFFF"
            showpercent="{true}"
          />
        </div>
      </div>
    </div>

    <!-- Resume Section -->
    <!-- <div class="resume-section">
      <h2 class="section-title">Resume</h2>

      <div class="resume-card">
        <h3>Skills & Expertise</h3>
        <div class="skills-container mb-4">
          <div class="skill-row">
            <div class="skill-tag ui-design">UI Design</div>
            <div class="skill-tag ux-design">UX Design</div>
            <div class="skill-tag figma">Figma</div>
            <div class="skill-tag adobe-xd">Adobe XD</div>
            <div class="skill-tag javascript">Java Script</div>
            <div class="skill-tag html-design">HTMLDesign</div>
            <div class="skill-tag illustrator">Illustrator</div>
            <div class="skill-tag adobe-xd">Adobe XD</div>
            <div class="skill-tag javascript">Java Script</div>
            <div class="skill-tag html-design">HTMLDesign</div>
            <div class="skill-tag illustrator">Illustrator</div>
            <div class="skill-tag ui-design">UI Design</div>
            <div class="skill-tag figma">Figma</div>
          </div>
        </div>

        <h3>Experience</h3>

        <div>
          <div class="experience-item">
            <div class="experience-marker">
              <div class="marker">H</div>
            </div>
            <div class="experience-content">
              <div class="job-title">UI/UX Engineer</div>
              <div class="company-info">
                <span class="company">Harper Tech Inc</span> /
                <span class="location">Boston, USA</span> /
                <span class="duration">Dec 2024 - Present</span>
              </div>
              <ul class="job-responsibilities">
                <li>
                  Lead the design of engaging, user-friendly interfaces aligned
                  with business objectives.
                </li>
                <li>
                  Ensure seamless navigation and accessibility for optimal user
                  experience.
                </li>
                <li>
                  Collaborate with development and marketing teams to enhance
                  final products.
                </li>
              </ul>
            </div>
          </div>

          <div class="experience-item">
            <div class="experience-marker">
              <div class="marker">I</div>
            </div>
            <div class="experience-content">
              <div class="job-title">Senior UI/UX Designer</div>
              <div class="company-info">
                <span class="company">IMC Middle East Consultancy</span> /
                <span class="location">Dubai, UAE</span> /
                <span class="duration">Apr 2022 - Jul 2024</span>
              </div>
              <ul class="job-responsibilities">
                <li>
                  Designed user experiences for Discover Your City & TradePro
                  applications.
                </li>
                <li>
                  Created beta solutions, increasing conversion rates by 28%.
                </li>
                <li>
                  Developed an AI Coach for automation and quick learning tools.
                </li>
              </ul>
            </div>
          </div>

          <div class="experience-item">
            <div class="experience-marker">
              <div class="marker">D</div>
            </div>
            <div class="experience-content">
              <div class="job-title">UI/UX Designer</div>
              <div class="company-info">
                <span class="company">Digitronics Innovations</span> /
                <span class="location">Mumbai, India</span> /
                <span class="duration">Dec 2018 - Aug 2022</span>
              </div>
              <ul class="job-responsibilities">
                <li>
                  Led the design of 12+ digital products for global clients.
                </li>
                <li>
                  Optimized UX/UI strategies to enhance engagement and
                  usability.
                </li>
                <li>
                  Spearheaded design solutions that aligned with business goals.
                </li>
              </ul>
            </div>
          </div>
        </div>

        <h3>Education</h3>

        <div>
          <div class="education-item">
            <div class="education-marker">
              <div class="marker">B</div>
            </div>
            <div class="education-content">
              <div class="degree">Bachelor of Computer Application</div>
              <div class="institution-info">
                <span class="institution">Dr Harisingh Gour Sagar</span> /
                <span class="location">Sagar, India</span> /
                <span class="duration">Dec 2024 - Present</span>
              </div>
            </div>
          </div>

          <div class="education-item">
            <div class="education-marker">
              <div class="marker">A</div>
            </div>
            <div class="education-content">
              <div class="degree">Diploma in UI/UX & Web Design</div>
              <div class="institution-info">
                <span class="institution">Arena Animation</span> /
                <span class="location">Mumbai, India</span> /
                <span class="duration">Dec 2024 - Present</span>
              </div>
            </div>
          </div>
        </div>

        <h3>Projects</h3>

        <ul class="projects-list">
          <li>
            <strong>Nenzy.ai</strong> - AI-powered virtual interviewer for
            automated candidate assessment.
          </li>
          <li>
            <strong>Samespace.com</strong> - AI-driven communication software
            for businesses.
          </li>
          <li>
            <strong>Netzergeen</strong> - Eco-conscious hiring platform with
            Green Concierge service.
          </li>
          <li>
            <strong>Zenlab.ai (Beta)</strong> - AI-powered medical assistant for
            healthcare automation.
          </li>
          <li>
            <strong>Discover Your City</strong> - Activity booking platform
            covering 150+ cities.
          </li>
        </ul>

        <h3>Awards</h3>

        <ul class="awards-list">
          <li>
            Designed a SaaS platform that boosted user engagement by 300%.
          </li>
          <li>Developed 40+ HTML presentation slides for global clients.</li>
          <li>
            Acquired 11+ new clients through design-driven business strategies.
          </li>
          <li>
            Recognized for enhancing digital experience & usability in
            enterprise products.
          </li>
        </ul>

        <h3>Interests</h3>

        <ul class="interests-list">
          <li>UI/UX Design</li>
          <li>AI & Automation</li>
          <li>Brainstorming New Ideas</li>
          <li>Outdoor Adventure</li>
          <li>Cricket</li>
          <li>Photography</li>
          <li>Music</li>
        </ul>
      </div>
    </div> -->
  </div>
</template>

<script setup>
const props = defineProps({
  summaryText: String,
  summaryTitle: String,
  overallRating: Number,
  communication: Number,
  confidence: Number,
  problemSolving: Number,
  skills: Number,
  adaptability: Number,
  collaboration: Number,
  leadership: Number,
})

const ratingsPercentage = computed(() => {
  const rating = props.overallRating
  const maxRating = 10

  const percentage = (rating / maxRating) * 100
  return percentage
})

function countPercentage(percent) {
  return (percent / 10) * 100
}
</script>

<style scoped lang="scss">
.rating-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;

  @media screen and (max-width: 800px) {
    grid-template-columns: repeat(2, 1fr);
  }

  .rating-card {
    background-color: rgba(255, 255, 255, 0.56);
    padding: 1.6rem;
    display: flex;
    flex-direction: column;
    align-items: left;
    border-radius: 8px;

    &.overall-card {
      background: linear-gradient(
        180deg,
        rgba(254, 230, 218, 1) 0%,
        rgba(243, 247, 246, 1) 99%
      );
      box-shadow: 0px 13px 28px rgba(0, 0, 0, 0.109804);
    }

    .rating-title {
      font-size: 1.2rem;
      font-weight: 400;
      margin-bottom: 0px;
    }

    .rating-score {
      display: flex;
      align-items: baseline;
      margin-bottom: 15px;

      .score {
        font-size: 32px;
        font-weight: 500;
      }

      .total {
        font-size: 16px;
        color: #666;
      }
    }

    .rating-score-small {
      font-size: 14px;
      margin-bottom: 15px;
    }

    .circle-progress {
      width: 80px;
      height: 80px;
    }
  }
}

.nenzy-view {
  margin-bottom: 30px;

  h3 {
    font-size: 16px;
    font-weight: 500;
    margin-bottom: 15px;
  }

  .feedback-card {
    background-color: rgba(255, 255, 255, 0.56);
    border-radius: 10px;
    padding: 2rem 3rem;
    position: relative;
    display: flex;
    justify-content: space-between;

    @media screen and (max-width: 576px) {
      flex-direction: column-reverse;
    }

    .feedback-left {
      .quote-icon {
        margin-bottom: 1.5rem;

        svg {
          width: 30px;
          height: 30px;
        }
      }

      .feedback-title {
        font-size: 3rem;
        font-weight: 400;
      }

      .feedback-text {
        font-size: 17px;
        line-height: 1.6;
        font-style: italic;
        max-width: 800px;
        font-weight: 400;
        margin-bottom: 0;
      }
    }

    .reviewer-info {
      .reviewer-image {
        max-width: 180px;
        margin-bottom: -1.8rem;
      }
    }
  }
}

.other-evaluation {
  margin-bottom: 30px;

  h3 {
    font-size: 16px;
    font-weight: 500;
    margin-bottom: 15px;
  }
}

.resume-section {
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

        &.ui-design {
          background-color: #e2f2f6;
        }

        &.ux-design {
          background-color: #e2f2f6;
        }

        &.figma {
          background-color: #e4daf5;
        }

        &.adobe-xd {
          background-color: #ffe9e3;
        }

        &.javascript {
          background-color: #dee1e5;
        }

        &.html-design {
          background-color: #d6e6ff;
        }

        &.illustrator {
          background-color: #ffe9e3;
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

.evaluation-criteria {
  margin-bottom: 30px;

  h3 {
    font-size: 16px;
    font-weight: 500;
    margin-bottom: 5px;
  }
}

@media (max-width: 768px) {
  .rating-cards {
    grid-template-columns: 1fr;
  }
}

::v-deep .rating-card {
  .vue3-circular-progressbar {
    .current-counter {
      font-size: 1.8rem !important;

      &::after {
        content: '%';
        right: -10px;
      }
    }
  }

  &.overall-card {
    .vue3-circular-progressbar {
      .current-counter {
        font-size: 1.2rem !important;

        &::after {
          content: '%';
          right: -10px;
        }
      }
    }
  }
}
</style>
