<template>
  <div class="metrics-container">
    <ul>
      <li>
        <div class="metrics-logo">
          <img v-if="companyLogo" :src="companyLogo" alt="Google HR" />
          <img v-else src="/public/assets/google.png" alt="Google HR" />
          <span>{{ companyName ?? 'Google HR' }}</span>
        </div>
      </li>
      <li>
        <div class="cols">
          <h1>{{ duration ?? 15 }}</h1>
          <div class="right-dtls">
            <label>MINUTES</label>
            <p>Duration</p>
          </div>
        </div>
      </li>
      <li>
        <div class="cols">
          <h1>{{ questions ?? 15 }}</h1>
          <div class="right-dtls">
            <label>AVERAGE</label>
            <p>Questions</p>
          </div>
        </div>
      </li>
      <li>
        <div class="cols">
          <h1>{{ questions ?? 15 }}</h1>
          <div class="right-dtls">
            <label>DATE</label><br />
            <p style="display: inline-flex">{{ ratingDate ?? 'Mar 25' }}</p>
          </div>
        </div>
      </li>
      <li>
        <div class="cols">
          <div class="right-dtls">
            <label>JOB TITLE</label> <br />
            <p style="display: inline-flex">{{ jobTitle }}</p>
          </div>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup>
const props = defineProps({
  companyLogo: String,
  companyName: String,
  duration: Number,
  questions: [Number, String],
  ratingDate: String,
  jobTitle: String,
})
</script>

<style scoped lang="scss">
.metrics-container {
  margin-bottom: 20px;
  margin-top: 1.5rem;

  @media screen and (max-width: 991px) {
    margin-bottom: 0;
  }

  ul {
    margin: auto;
    background: #fff;
    border-radius: 10px;
    padding: 10px 0;
    width: 100%;
    max-width: 685px;
    justify-content: space-between;
    display: flex;
    list-style-type: none;
    align-items: center;

    @media screen and (max-width: 991px) {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      grid-gap: 0.5rem;
    }

    li {
      position: relative;
      padding: 0 15px;

      &::after {
        content: ' ';
        position: absolute;
        width: 1px;
        height: 100%;
        top: 0;
        background: #eaeaea;
        right: -5px;
      }

      .metrics-logo {
        display: flex;
        align-items: center;
        font-size: 14px;
        white-space: nowrap;
        font-weight: 500;

        img {
          width: 30px;
          margin-right: 6px;
        }
      }

      &:last-child {
        &::after {
          display: none;
        }
      }

      .cols {
        display: flex;
        align-items: center;

        h1 {
          margin: 0 8px 0 0;
          font-size: 2.1rem;
          font-weight: 300;
        }

        .right-dtls {
          line-height: 1.1;

          label {
            text-transform: uppercase;
            color: #696767;
            font-size: 10px;
          }

          p {
            margin-bottom: 0;
            margin-top: 2px;
            font-size: 13px;
            font-weight: 500;
          }
        }
      }

      .last-cols {
        .watch-icon {
          display: flex;
        }

        .right-dtls {
          display: flex;
          align-items: center;
          text-align: right;
          line-height: 1.1;

          @media screen and (max-width: 991px) {
            flex-direction: row-reverse;
            text-align: left;
            justify-content: flex-end;
          }
        }

        label {
          color: #696767;
          font-size: 10px;
        }

        p {
          margin-bottom: 0;
          font-size: 13px;
        }

        .watch-icon {
          margin-left: 8px;
          box-shadow: 0px 5px 8px #00000031;
          border-radius: 8px;
          overflow: hidden;

          @media screen and (max-width: 991px) {
            margin-left: 0;
            margin-right: 8px;
          }
        }
      }
    }
  }

  .google-metrics {
    background-color: white;
    border-radius: 12px;
    padding: 15px 20px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    display: flex;
    justify-content: space-between;
    align-items: center;

    .google-logo {
      display: flex;
      align-items: center;

      img {
        width: 24px;
        height: 24px;
        margin-right: 8px;
      }

      span {
        font-weight: 500;
      }
    }

    .metrics {
      display: flex;
      gap: 20px;

      .metric {
        text-align: center;

        .metric-value {
          font-size: 20px;
          font-weight: 600;
        }

        .metric-label {
          font-size: 12px;
          color: #666;
        }
      }

      .metric-role {
        display: flex;
        align-items: center;
        margin-left: 10px;
        padding-left: 10px;
        border-left: 1px solid #eee;

        .role {
          font-weight: 500;
          color: #333;
        }
      }
    }
  }
}

@media (max-width: 768px) {
  .google-metrics {
    flex-direction: column;

    .metrics {
      margin-top: 15px;
      flex-wrap: wrap;
      justify-content: center;

      .metric-role {
        margin-left: 0;
        padding-left: 0;
        border-left: none;
        margin-top: 10px;
      }
    }
  }
}
</style>
