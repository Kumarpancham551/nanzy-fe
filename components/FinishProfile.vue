<template>
    <div class="finish-profile-banner">
        <div class="finish-profile-content">
            <div class="finish-profile-avatar">
                <img src="../public/assets/user.png" alt="Profile" />
            </div>
            <div class="finish-profile-text">
                <h3 class="finish-profile-title">Hi 👋 list your smart profile to get hired 10× faster.</h3>
                <p class="finish-profile-description">Nenzy shares your interview results with companies. No Multiple
                    Applies / Instant Result</p>
                <div class="finish-profile-tags">
                    <span class="finish-profile-tag done">Upload Resume</span>
                    <span class="finish-profile-tag">Live AI Interview</span>
                    <span class="finish-profile-tag">
                        <svg width="9" height="9" viewBox="0 0 5 4" fill="none">
                            <path
                                d="M5 0.612422L1.73197 4L0 2.20497L0.594896 1.59006L1.67326 2.70807C1.68934 2.72417 1.71082 2.73316 1.73317 2.73316C1.75552 2.73316 1.77699 2.72417 1.79307 2.70807L4.4051 0L5 0.612422Z"
                                fill="#010101" />
                        </svg>
                    </span>
                </div>
            </div>
            <div class="finish-profile-action">
                <MazBtn icon="check" color="black" right-icon="arrow-right-white">
                    Finish Profile
                </MazBtn>
            </div>
        </div>
    </div>
</template>

<script>

</script>

<style scoped>
.finish-profile-banner {
    background-color: #E4DAF5;
    border-radius: 10px;
    padding: 1rem;
    margin-bottom: 1.5rem;

    .finish-profile-content {
        display: flex;
        align-items: center;
        gap: 1rem;

        @media screen and (max-width: 767px) {
            flex-direction: column;
            align-items: center;
        }

        .finish-profile-avatar {
            width: 70px;
            height: 95px;
            border-radius: 10px;
            overflow: hidden;
            border: 1px solid #FFFFFF;
            background: #D6E6FF;

            img {
                width: 100%;
                height: 100%;
                object-fit: cover;
            }
        }

        .finish-profile-text {
            flex: 1;

            .finish-profile-title {
                font-size: 1rem;
                font-weight: 600;
                margin-bottom: 0.25rem;
            }

            .finish-profile-description {
                font-size: 0.875rem;
                margin-bottom: 0.5rem;
            }

            .finish-profile-tags {
                display: inline-flex;
                gap: 0.8rem;
                position: relative;

                &::before {
                    display: block;
                    content: " ";
                    position: absolute;
                    height: 1px;
                    width: 100%;
                    top: 50%;
                    transform: translateY(-50%);
                    background: #FFFFFF;
                    left: 0;
                    right: 0;
                    z-index: 0;
                }

                .finish-profile-tag {
                    background-color: #F2EDFA;
                    font-size: 0.70rem;
                    padding: 0.20rem 0.8rem;
                    border-radius: 1rem;
                    color: #010101;
                    font-weight: 400;
                    border: 2px solid #FFFFFF;
                    position: relative;
                    z-index: 1;

                    &.done {
                        background: #FFBCBC;
                    }

                    &:last-child {
                        padding: 0.20rem 0.5rem;
                    }
                }
            }
        }

        .finish-profile-action {
            display: flex;
            align-items: center;

            .m-btn {
                padding: 8px 22px !important;
                border-radius: 30px;
                font-weight: 300;
            }
        }
    }
}
</style>