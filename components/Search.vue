<template>
    <div class="banner-row">
        <div class="banner-upper">
            <div class="animated-circle">
                <Vue3Lottie animationLink="/lottie-files/login-circle.json" />
            </div>
            <img class="banner-img" src="/assets/login-user.png" />
            <p>Hi I’m Nenzy, your AI Interviewer</p>
            <h1>
                Your next job
                <div>is one click away.</div>
            </h1>
        </div>
        <div class="banner-center">
            <div class="josearch-card-ai">
                <input type="text" :placeholder="'Looking for ' + placeholderText" class="form-control" />
                <div class="search-action">
                    <ul>
                        <li
                            v-for="(item, index) in menuItems"
                            :key="index"
                            :class="{ active: activeIndex === index }"
                            @click="activeIndex = index"
                        >
                            <NuxtLink :to="item.link">
                                <img :src="$route.path === item.link ? item.iconactive : item.icon" />
                                <span>{{ item.name }}</span>
                            </NuxtLink>
                        </li>
                    </ul>
                    <MazBtn class="search-btn">
                        <img src="/assets/icons/search-icon-white.svg" alt="Search" class="search-icon" />
                    </MazBtn>
                </div>
            </div>
            <div class="search-below-text">
                No reapplying I No waiting I Instant interview results.
            </div>
        </div>
    </div>
</template>

<script>
export default {
  data() {
    return {
      messages: ["senior designer jobs in New York, 5+ yrs exp", "sales manager jobs in Mumbai, 10+ yrs exp", "java developer jobs in Paris, 5+ yrs exp"],
      placeholderText: "",
      messageIndex: 0,
      charIndex: 0,
      isDeleting: false,
      menuItems: [
        {
          name: "Job Market",
          link: "/jobs",
          icon: "/assets/menu-icons/icon-jobmarket.svg",
          iconactive: "/assets/menu-icons/icon-jobmarket-active.svg",
        },
        {
          name: "Talent Market",
          link: "/talent",
          icon: "/assets/menu-icons/icon-talent-market.svg",
          iconactive: "/assets/menu-icons/icon-talent-market-active.svg",
        },
        {
          name: "Mock Interviews",
          link: "/mock-interviews",
          icon: "/assets/menu-icons/icon-mockinterviews.svg",
          iconactive: "/assets/menu-icons/icon-mockinterviews-active.svg",
        },
      ],
    };
  },
 
  mounted() {
    this.typeWriterEffect();
  },

  methods: {
    typeWriterEffect() {
      const currentMessage = this.messages[this.messageIndex];
      if (this.isDeleting) {
        this.placeholderText = currentMessage.substring(0, this.charIndex--);
      } else {
        this.placeholderText = currentMessage.substring(0, this.charIndex++);
      }

      let typeSpeed = this.isDeleting ? 50 : 100;

      if (!this.isDeleting && this.charIndex === currentMessage.length) {
        typeSpeed = 500; // pause before deleting
        this.isDeleting = true;
      } else if (this.isDeleting && this.charIndex === 0) {
        this.isDeleting = false;
        this.messageIndex = (this.messageIndex + 1) % this.messages.length;
        typeSpeed = 300; // pause before typing next message
      }

      setTimeout(this.typeWriterEffect, typeSpeed);
    },
  },
};

</script>

<style lang="scss">
.banner-row {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 2rem 0;
    width: 100%;;

    .banner-upper {
        text-align: center;
        margin-bottom: 1rem;
        width: 100%;

        .banner-img {
            max-width: 150px;
            margin-bottom: -40px;
            position: relative;
            z-index: 1;
        }

        p {
            color: #503030;
            font-size: 1.2rem;
            max-width: 800px;
            margin: auto;
            position: relative;
            z-index: 1;

            @media screen and (max-width: 767px) {
                font-size: 1rem;
            }
        }

        h1 {
            color: #503030;
            font-size: 3.6rem;
            max-width: 880px;
            margin: auto auto 1rem auto;
            font-weight: 600;
            line-height: 0.80;
            margin-bottom: 1.2rem;
            letter-spacing: -4px;
            position: relative;
            z-index: 1;

            @media screen and (min-width: 1921px) {
                font-size: 7.2rem;
                max-width: 1300px;
            }

            @media screen and (max-width: 1400px) {
                font-size: 4rem;
            }

            @media screen and (max-width: 991px) {
                font-size: 3rem;
            }

            @media screen and (max-width: 767px) {
                font-size: 2.1rem;
            }

            span {
                color: #503030;
            }
        }

        .hr-line {
            position: relative;
            width: 100%;
            max-width: 400px;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: auto auto 1.2rem auto;

            hr {
                margin: 0;
                width: 100%;
                border-color: #cecece;
            }

            div {
                content: "+";
                position: absolute;
                left: 0;
                right: 0;
                margin: auto;
                z-index: 1;
                font-size: 1.5rem;
                color: #816464;
                top: -13px;
                line-height: 1;
            }
        }
    }

    .banner-center {
        position: relative;
        width: 100%;

        .search-below-text {
            text-align: center;
            margin-top: 1rem;
            font-weight: normal;
        }

        .josearch-card-ai {
            height: 120px;
            background: #FFFFFF;
            box-shadow: 0px 23px 18px rgba(0, 0, 0, 0.0509804);
            border-radius: 15px;
            padding: 10px 15px 15px 15px;
            width: 100%;
            max-width: 600px;
            margin: auto;

            input {
                border: 0;
                border-radius: 0;
                outline: none !important;
                box-shadow: none !important;
                min-height: 55px;
                padding-top: 0;
                @media screen and (max-width: 767px) {
                    min-height: 65px;
                    font-size: 14px;
                }
                @media screen and (max-width: 576px) {
                    font-size: 12px;
                }
            }

            .search-action {
                margin-top: auto;
                display: flex;
                align-items: flex-end;
                justify-content: space-between;

                ul {
                    display: flex;
                    list-style-type: none;

                    li {
                        a {
                            font-size: 11px;
                            display: flex;
                            align-items: center;
                            padding: 5px 12px;
                            border-radius: 6px;
                            background: #ffffff;
                            color: #010101;
                            position: relative;
                            @media screen and (max-width: 767px) {
                                padding: 5px 10px;
                            }
                            * {
                                position: relative;
                                z-index: 1;
                            }
                            &::before {
                                content: '';
                                position: absolute;
                                left: 0;
                                right: 0;
                                bottom: 0;
                                height: 100%;
                                background-color: var(--color-primary);
                                transition: width 0.2s ease-in;
                                width: 0;
                                z-index: 0;
                                border-radius: 5px;
                            }
                            &.router-link-active {
                                font-weight: 500;
                                &::before {
                                    width: 100%;
                                }
                            }
                        }

                        img {
                            margin-right: 5px;
                            width: 10px;
                        }
                    }
                }

                .search-btn {
                    background: #FF6641;
                    width: 40px;
                    height: 40px;
                    border-radius: 10px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 0;
                    overflow: hidden;
                    position: relative;

                    @media screen and (max-width: 767px) {
                        width: 30px;
                        height: 30px;
                        border-radius: 8px;
                    }

                    &::after {
                        content: " ";
                        width: 40px;
                        height: 150%;
                        position: absolute;
                        left: -120%;
                        display: block;
                        transform: rotate(25deg);
                        background: rgba(#ffffff, 0.1);
                        top: -25%;
                        z-index: 1;
                        transition: all ease-in 0.3s;
                    }

                    &:hover, &:active,
                    &:focus {
                        background: #FF6641 !important;

                        &::after {
                            left: 120%;
                        }
                    }

                    img {
                        width: 14px;
                    }
                }
            }
        }
    }

    .animated-circle {
        position: absolute;
        left: 0;
        right: 0;
        top: 0;
        margin: auto;
        filter: grayscale(1);
        opacity: 0.3;
        max-width: 700px;
        z-index: 0;
    }
}
</style>