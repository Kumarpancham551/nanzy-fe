<template>
  <div class="profile-section">
    <div class="profile-card">
      <div class="left-card">
        <div class="profile-image">
          <!-- <div class="profile-photo">AP</div> -->
          <!-- <button class="camera-btn">
                                <svg width="10" height="9" viewBox="0 0 10 9" fill="none">
                                    <path d="M3.53661 0.0483398L2.92685 1.26786H0.853663C0.380734 1.26786 0 1.64859 0 2.12152V7.48741C0 7.96034 0.380734 8.34107 0.853663 8.34107H9.14639C9.61932 8.34107 10.0001 7.96034 10.0001 7.48741V2.12152C10.0001 1.64859 9.61932 1.26786 9.14639 1.26786H7.07321L6.46345 0.0483398H3.53661ZM5.00003 2.12152C6.47601 2.12152 7.68297 3.3285 7.68297 4.80446C7.68297 6.28042 6.47601 7.48741 5.00003 7.48741C3.52407 7.48741 2.31709 6.28044 2.31709 4.80446C2.31709 3.32849 3.52407 2.12152 5.00003 2.12152ZM5.00003 3.09714C4.05134 3.09714 3.2927 3.85576 3.2927 4.80446C3.2927 5.75316 4.05134 6.51179 5.00003 6.51179C5.94874 6.51179 6.70736 5.75316 6.70736 4.80446C6.70736 3.85575 5.94874 3.09714 5.00003 3.09714Z" fill="#010101"/>
                                </svg>
                            </button> -->

          <img v-if="user?.profilePic" :src="user?.profilePic" alt="Profile" />
          <img v-else src="../public/assets/user.png" alt="Profile" />
        </div>
        <div class="profile-info">
          <div class="profile-title">{{ role ?? 'UI/UX Designer' }}</div>
          <div class="profile-name">{{ user?.name }}</div>
          <div class="profile-details">
            <div class="detail">
              <span class="icon">
                <svg width="11" height="12" viewBox="0 0 11 12" fill="none">
                  <path
                    d="M3.79484 0.779297C3.31465 0.779297 2.91911 1.17483 2.91911 1.65503V2.53076H1.45955C0.656014 2.53076 0 3.18678 0 3.99032V6.90942V9.82853C0 10.6321 0.656013 11.2881 1.45955 11.2881H9.04923C9.85278 11.2881 10.5088 10.6321 10.5088 9.82853V6.90942V3.99032C10.5088 3.18678 9.85278 2.53076 9.04923 2.53076H7.58968V1.65503C7.58968 1.17483 7.19414 0.779297 6.71395 0.779297H3.79484ZM3.79484 1.36312H6.71395C6.87862 1.36312 7.00586 1.49035 7.00586 1.65503V2.53076H3.50293V1.65503C3.50293 1.49035 3.63017 1.36312 3.79484 1.36312ZM4.37866 6.61751H6.13013C6.29134 6.61751 6.42204 6.74821 6.42204 6.90942C6.42204 7.07064 6.29134 7.20133 6.13013 7.20133H4.37866C4.21744 7.20133 4.08675 7.07064 4.08675 6.90942C4.08675 6.74821 4.21744 6.61751 4.37866 6.61751ZM0.583822 8.07365C0.82826 8.25817 1.13107 8.36898 1.45955 8.36898H9.04923C9.37772 8.36898 9.68053 8.25817 9.92497 8.07365V9.53662V9.82853C9.92497 10.3187 9.53944 10.7043 9.04923 10.7043H1.45955C0.969351 10.7043 0.583822 10.3187 0.583822 9.82853V9.53662V8.07365Z"
                    fill="#010101"
                  />
                </svg>
              </span>
              <span>{{ experience }} • Experience</span>
            </div>
            <div class="detail">
              <span class="icon">
                <svg
                  width="11"
                  height="9"
                  viewBox="0 0 11 9"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M10.4062 1.96777C10.4738 2.07847 10.5117 2.2098 10.5117 2.34863V7.7793C10.5117 8.19222 10.1755 8.53022 9.76074 8.53027H0.750977C0.336156 8.53027 0 8.19225 0 7.7793V2.34863C3.21206e-05 2.2098 0.037926 2.08043 0.105469 1.96973C0.141625 2.00587 4.64894 6.51126 4.67578 6.53809C4.97881 6.85673 5.53291 6.85662 5.83594 6.53809L10.4062 1.96777ZM9.75977 0.683594C9.89678 0.683594 10.0289 0.721565 10.1396 0.791016L5.57031 5.35938C5.40137 5.5263 5.10835 5.52638 4.93945 5.35938L0.371094 0.789062C0.481767 0.721532 0.61307 0.683639 0.75 0.683594H9.75977Z"
                    fill="#010101"
                  />
                </svg>
              </span>
              <span>{{ user?.email }}</span>
            </div>
            <div class="detail">
              <span class="icon">
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 11 11"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M10.0543 8.76236C10.0102 8.52188 9.86335 8.31078 9.65407 8.18228L8.04048 7.20751C7.70638 7.00741 7.28049 7.05514 6.99963 7.325L6.34244 7.96199C6.29655 7.96934 6.01935 7.98585 5.23 7.41127C4.39722 6.86751 2.74741 5.04444 2.75912 4.25382C2.75911 4.25384 3.41814 3.61685 3.41814 3.61685C3.69716 3.34699 3.75958 2.92294 3.57051 2.58334L2.65081 0.936702C2.41811 0.495212 1.78897 0.358968 1.39518 0.665021C1.39518 0.665007 0.706785 1.16983 0.706785 1.16983C0.260707 1.49659 -0.00363856 2.01609 3.78495e-05 2.5558C0.0055396 3.51588 0.247856 5.98676 2.38647 8.19881C4.52508 10.4127 6.98678 10.7394 7.94502 10.7761C8.48885 10.799 9.01671 10.5471 9.35485 10.1171L9.88354 9.44709C10.0359 9.25434 10.0965 9.00467 10.0543 8.76236Z"
                    fill="#010101"
                  />
                </svg>
              </span>
              <span>{{ user?.phone ?? '+1 6508274556' }}</span>
            </div>
            <div class="detail">
              <span class="icon">
                <svg width="12" height="12" viewBox="0 0 13 17" fill="none">
                  <path
                    d="M12.0417 1.41668H1.41668V0.708322C1.41668 0.316625 1.10005 0 0.708322 0C0.316625 0 0 0.316625 0 0.708322V2.125V10.625V16.2917C0 16.6834 0.316625 17 0.708322 17C1.10002 17 1.41664 16.6834 1.41664 16.2917V11.3333H12.0416C12.4333 11.3333 12.75 11.0167 12.75 10.625V2.125C12.75 1.7333 12.4334 1.41668 12.0417 1.41668Z"
                    fill="#010101"
                  />
                </svg>
              </span>
              <span>{{ user?.location ?? 'New York, USA' }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="profile-actions">
        <MazBtn
          right-icon="arrow-right-white"
          class="action-btn move-forward-btn"
          color="black"
          @click="handleQualifyCandidate(true)"
        >
          Move Forward
        </MazBtn>
        <MazBtn
          class="action-btn notfit-btn"
          color="white"
          @click="handleQualifyCandidate(false)"
        >
          Not a Fit
          <svg width="18" height="13" viewBox="0 0 14 9" fill="none">
            <path
              d="M13.2755 4.13118C13.2755 4.03035 13.2146 3.8965 13.1527 3.83156L9.6673 0.128193C9.50457 -0.0400199 9.24094 -0.0596122 9.05122 0.111164C8.88161 0.263813 8.87738 0.561543 9.03423 0.727314L11.8321 3.69545H0.640762C0.400135 3.69545 0.205078 3.89052 0.205078 4.13112C0.205078 4.37172 0.400133 4.56679 0.640762 4.56679H11.8321L9.03423 7.53493C8.8774 7.7007 8.88853 7.99105 9.05122 8.15102C9.22299 8.3199 9.50705 8.30489 9.6673 8.13405L13.1527 4.43068C13.2551 4.33028 13.2738 4.23354 13.2755 4.13118Z"
              fill="#010101"
            />
          </svg>
        </MazBtn>
        <NuxtLink to="/my-profile">
          <button class="share-btn">
            Share Profile
            <span class="icon">
              <svg
                width="13"
                height="11"
                viewBox="0 0 13 11"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M6.68799 6.7323C5.35471 6.55486 4.00373 6.87195 2.87581 7.62707C1.7479 8.3822 0.916341 9.52627 0.529355 10.8554C0.516746 10.8986 0.490583 10.9362 0.454984 10.9624C0.419386 10.9885 0.376375 11.0017 0.332725 10.9998C0.289074 10.998 0.247263 10.9812 0.213875 10.9521C0.180488 10.923 0.15742 10.8833 0.148305 10.8391C-0.0603703 9.83 -0.0486962 8.78554 0.182479 7.78163C0.413654 6.77772 0.858525 5.83958 1.48477 5.03536C2.11102 4.23114 2.90292 3.58104 3.80295 3.13228C4.70297 2.68351 5.68852 2.44736 6.68799 2.44098V0.203153H6.68871C6.68857 0.165444 6.69864 0.128444 6.71778 0.0963268C6.73692 0.0642092 6.76437 0.0382515 6.79703 0.0213812C6.8297 0.00451095 6.86628 -0.00260069 6.90265 0.000848346C6.93903 0.00429738 6.97374 0.0181698 7.00288 0.0409012L9.96231 2.33882L12.9186 4.6354C12.9348 4.64723 12.9491 4.66169 12.9609 4.6782C12.992 4.72116 13.0054 4.77509 12.998 4.82819C12.9907 4.88129 12.9634 4.92924 12.9219 4.96155L7.0169 9.5468C6.9886 9.57321 6.95348 9.59056 6.91582 9.59675C6.87815 9.60294 6.83955 9.5977 6.80471 9.58167C6.76987 9.56563 6.7403 9.5395 6.71958 9.50644C6.69885 9.47338 6.68788 9.43481 6.68799 9.39543V6.7323Z"
                  fill="#010101"
                />
              </svg>
            </span>
          </button>
        </NuxtLink>
        <!-- <button class="share-btn">
          Review questions
          <span class="icon">
            <svg
              width="11"
              height="11"
              viewBox="0 0 11 11"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6.59816 0.000750241C6.48076 0.0051705 6.37859 0.0321825 6.28722 0.0827683C6.04358 0.217827 5.97039 0.471749 5.90654 0.695698C5.84268 0.919646 5.78325 1.14312 5.6408 1.3263C5.49884 1.50949 5.2719 1.67206 4.81557 1.75948C4.35924 1.8469 4.09301 1.77667 3.89555 1.6588C3.69808 1.54093 3.56399 1.35774 3.42497 1.17258C3.28596 0.987417 3.12681 0.775249 2.85174 0.739403C2.57666 0.703551 2.29226 0.853346 1.89782 1.19909C1.50339 1.54485 1.31525 1.80859 1.3074 2.09197C1.29954 2.37535 1.47932 2.57131 1.6365 2.74026C1.79418 2.90871 1.95087 3.0698 2.03438 3.28738C2.11789 3.50495 2.1454 3.78931 1.99116 4.23722C1.83692 4.68562 1.64192 4.88748 1.44346 5.00289C1.24502 5.1188 1.02349 5.14335 0.79753 5.1738C0.571573 5.20426 0.315172 5.24158 0.147663 5.4675C-0.0198339 5.69342 -0.0375267 6.02148 0.0577729 6.54405C0.153558 7.06661 0.28324 7.36325 0.519508 7.51157C0.755777 7.6599 1.00825 7.59752 1.22978 7.54202C1.45132 7.48702 1.67138 7.42857 1.89733 7.46295C2.12329 7.49733 2.37381 7.61422 2.67589 7.9752C2.97798 8.33618 3.05363 8.60827 3.05215 8.84204C3.05068 9.0758 2.96423 9.28749 2.8768 9.50309C2.78936 9.71869 2.68818 9.96378 2.79526 10.2251C2.90283 10.4868 3.16956 10.6661 3.65929 10.8424C4.14901 11.0187 4.46781 11.0521 4.71145 10.9171C4.95509 10.782 5.02827 10.5237 5.09262 10.2997C5.15647 10.0758 5.21542 9.85671 5.35787 9.674C5.49983 9.49131 5.72677 9.32776 6.18309 9.24034C6.63942 9.15292 6.91007 9.22315 7.10705 9.34102C7.30452 9.45889 7.43469 9.64159 7.5732 9.82675C7.71222 10.0119 7.87137 10.2246 8.14644 10.2604C8.42152 10.2963 8.70592 10.1465 9.10036 9.80072C9.49479 9.45497 9.68341 9.18681 9.69078 8.90343C9.69864 8.62005 9.51886 8.42852 9.36118 8.26005C9.20351 8.0916 9.04681 7.9305 8.9633 7.71293C8.8798 7.49536 8.85229 7.21099 9.00653 6.76308C9.16224 6.31517 9.35725 6.11283 9.5557 5.99692C9.75414 5.8815 9.97567 5.85253 10.2016 5.82208C10.4276 5.79163 10.6845 5.75921 10.852 5.53329C11.02 5.30737 11.0377 4.9788 10.9419 4.45625C10.8466 3.93369 10.7159 3.63754 10.4801 3.48872C10.2439 3.3404 9.9909 3.40278 9.76937 3.45827C9.54784 3.51328 9.3322 3.57123 9.10625 3.53685C8.88029 3.50247 8.62585 3.38116 8.32376 3.02067C8.02118 2.65969 7.94602 2.3876 7.947 2.15383C7.94848 1.92005 8.03542 1.7128 8.12236 1.49719C8.20979 1.28159 8.31541 1.0365 8.20832 0.774736C8.10075 0.512968 7.8296 0.333703 7.33988 0.157381C7.03336 0.0468765 6.79415 -0.00710783 6.59816 0.000750241ZM5.5008 3.53487C6.58832 3.53487 7.46612 4.41252 7.46612 5.49989C7.46612 6.58724 6.58833 7.46541 5.5008 7.46541C4.41328 7.46541 3.53498 6.58727 3.53498 5.49989C3.53498 4.41253 4.41325 3.53487 5.5008 3.53487Z"
                fill="#010101"
              />
            </svg>
          </span>
        </button> -->
        <div
          v-if="!userRole"
          class="public-profile-row d-flex align-items-center"
        >
          Publish Profile
          <MazSwitch />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { qualifyCandidate } from '~/services/candidate'

const props = defineProps({
  role: String,
  user: Object,
  experience: String,
  userRole: String,
  jobId: String,
  candidateId: String,
  title: String,
  companyName: String,
})

const router = useRouter()
const companyName = ref(null)

async function handleQualifyCandidate(isQualified) {
  await qualifyCandidate(props.jobId, props.candidateId, isQualified)
  if (isQualified) {
    router.push({
      path: '/dashboard/candidate-select',
      query: {
        email: encodeURIComponent(props?.user?.email),
        name: encodeURIComponent(props?.user?.name),
        title: encodeURIComponent(props.title),
      },
    })
  } else {
    await notifyCandidate(
      props?.user?.email,
      null,
      props.title,
      props.companyName,
      false
    )
    this.$router.push({
      path: '/dashboard',
    })
  }
}
</script>

<style scoped lang="scss">
.profile-section {
  margin-bottom: 2.8rem;
  margin-top: 3rem;

  @media screen and (max-width: 991px) {
    margin-top: 1.5rem;
  }

  .profile-card {
    padding: 0;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;

    @media screen and (max-width: 767px) {
      display: block;
    }

    .left-card {
      display: flex;

      @media screen and (max-width: 575px) {
        flex-direction: column;
      }
    }

    .profile-image {
      margin-right: 20px;
      width: 184px;
      height: 254px;
      border-radius: 18px;
      background: #d6e6ff;
      text-align: center;
      border: 3px solid #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;

      .profile-photo {
        font-size: 2rem;
        text-align: center;
      }

      .camera-btn {
        position: absolute;
        top: 0.8rem;
        right: 0.8rem;
        width: 24px;
        height: 24px;
        background-color: #ffffff;
        border: none;
        border-radius: 5px;
        cursor: pointer;
      }

      img {
        border-radius: 12px;
        object-fit: cover;
        width: 100%;
        height: 100%;
      }
    }

    .profile-info {
      flex: 1;

      .profile-title {
        font-size: 1.2rem;
        font-weight: 400;
      }

      .profile-name {
        font-size: 2.5rem;
        font-weight: 500;
        margin-bottom: 8px;
      }

      .profile-details {
        .detail {
          display: flex;
          align-items: center;
          font-size: 16px;
          padding: 5px 0;

          .icon {
            margin-right: 10px;
            background: #ffffff;
            width: 30px;
            height: 30px;
            background: #ffffff;
            box-shadow: 0px 4px 20px -4px rgba(0, 0, 0, 0.19);
            border-radius: 6px;
            display: flex;
            align-items: center;
            justify-content: center;
          }
        }
      }
    }

    .profile-actions {
      display: flex;
      flex-direction: column;
      align-items: flex-end;

      @media screen and (max-width: 767px) {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 15px;
      }

      .public-profile-row {
        margin-top: 1rem;
        justify-content: flex-end;
        color: #010101;
        font-weight: 400;

        .m-switch {
          transform: scale(0.8);
          margin-top: -6px;
        }
      }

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

        &.notfit-btn {
          svg {
            margin-left: auto;
            margin-right: 0;
            position: absolute;
            right: 15px;
            top: 50%;
            transform: translateY(-50%);
          }
        }
      }

      .share-btn {
        background-color: none;
        border: none;
        font-size: 14px;
        display: flex;
        align-items: center;
        cursor: pointer;
        margin-top: 8px;

        @media screen and (max-width: 767px) {
          justify-content: center;
        }

        .icon {
          margin-left: 5px;
          border: 1px solid #010101;
          width: 35px;
          height: 35px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
      }

      .review-access {
        font-size: 12px;
        color: #666;
        display: flex;
        align-items: center;

        .icon {
          margin-left: 5px;
        }
      }
    }
  }
}

@media (max-width: 768px) {
  .profile-card {
    .profile-image {
      margin-right: 0;
      margin-bottom: 15px;
      text-align: center;
    }

    .profile-info {
      margin-bottom: 15px;

      .profile-details {
        grid-template-columns: 1fr;
      }
    }

    .profile-actions {
      align-items: center;
    }
  }
}
</style>
