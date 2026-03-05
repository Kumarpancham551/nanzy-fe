<template>
    <div class="jobs-page__card">
        <div class="job-card">
            <div class='card-left'>
                <div class="job-card__header">
                    <!-- <div class="job-card__company-logo">
                        <img src="../public/assets/google-icon.png" alt="job.companyName" />
                        <span class="job-card__company-name">job.companyId?.name</span>
                    </div> -->
                    <div class="job-card__company-logo">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgqhB3HC4-MpEPQ9mOMXQ6JlQg2koqsi4ImA&s"
                            alt="job.companyName || 'Default Company'" />
                        <span class="job-card__company-name">Name</span>
                    </div>
                </div>

                <div>
                    <!-- Badges -->
                    <div class="job-card__badge-container">
                        <p class="n-badge" style="--badge-bg: #D6E6FF;">
                            publishedAt
                        </p>
                    </div>
                    <!-- Job Details -->
                    <h3 class="jobs-page__card-title">job.contentId.title</h3>
                    <p class="jobs-page__card-details">location / workType / workSchedule / experienceLevel</p>
                </div>
            </div>

            <!-- Footer with Actions -->
            <div class="job-card__footer">
                <p class="job-card__salary">job.salary</p>
                <div class="job-card__actions">
                    <MazBtn size="sm" color="black" outline rounded>View Job</MazBtn>
                    <!-- <MazBtn right-icon="arrow-right-white" size="sm" color="black" rounded>
                        Start Interview
                    </MazBtn> -->
                    <MazBtn right-icon="arrow-right-white" size="sm" class="grade-btn result-grade-1" rounded>
                        View Result
                    </MazBtn>
                    <!-- <MazBtn right-icon="arrow-right-white" size="sm" class="grade-btn result-grade-2" rounded>
                        View Result
                    </MazBtn>
                    <MazBtn right-icon="arrow-right-white" size="sm" class="grade-btn result-grade-3" rounded>
                        View Result
                    </MazBtn> -->
                </div>
            </div>

            <div class="job-mobile-details">
                <ul>
                    <li>
                        <div>job.location</div> <label>Location</label>
                    </li>
                    <li>
                        <div>job.workType</div> <label>Work</label>
                    </li>
                    <li>
                        <div>job.workSchedule</div> <label>Job</label>
                    </li>
                    <li>
                        <div>job.experienceLevel</div> <label>Experience</label>
                    </li>
                </ul>
            </div>

        </div>
    </div>
</template>

<script>
export default {
  data() {
    return {
      status: 'viewResult', 
      grade: 1 // or 2, 3
    };
  }
};
</script>

<style lang="scss" scoped>
.jobs-page__skeleton {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.job-mobile-details {
    @media screen and (min-width:577px) {
        display: none;
    }

    ul {
        list-style-type: none;
        margin-top: 1rem;

        li {
            border-bottom: 1px solid #D5D2D1;
            display: flex;
            padding: 6px 0;
            font-size: 14px;
            justify-content: space-between;
            color: #010101;
            font-weight: 400;

            &:last-child {
                border: 0;
            }

            label {
                color: #696767;
            }
        }
    }
}

.jobs-page__skeleton-card {
    height: 120px;
    background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
    background-size: 200% 100%;
    border-radius: 8px;
    animation: shimmer 1.5s infinite;
}

@keyframes shimmer {
    0% {
        background-position: 200% 0;
    }

    100% {
        background-position: -200% 0;
    }
}

.jobs-page__error {
    text-align: center;
    padding: 2rem;
    color: #ff4d4f;
}

.jobs-page__error-message {
    margin-bottom: 1rem;
}

.jobs-page__error-button {
    padding: 0.5rem 1rem;
    background: #ff4d4f;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
}

.jobs-page__empty {
    text-align: center;
    padding: 2rem;
    color: #666;
}

.jobs-page__openings {
    font-size: 12px;
    font-weight: 400;
}

.jobs-page__openings span {
    font-size: 20px;
    margin-right: 3px;
}

.jobs-page__card {
    padding: 20px;
    margin-bottom: 15px;
    border-radius: 8px;
    background: rgba(255, 255, 255, 0.56);
    border: 1px solid #FFFFFF;
    border-radius: 13px;

}

.jobs-page__card .job-card {
    display: flex;
    justify-content: space-between;
    align-items: center;

    @media screen and (max-width:991px) {
        display: block;
    }
}

.card-left {
    display: flex;
    align-items: center;
    gap: 25px;

    @media screen and (max-width:576px) {
        width: 100%;
        display: block;
    }
}

.card-left .job-card__company-logo {
    background: #FFFFFF;
    width: 100%;
    width: 130px;
    max-width: 130px;
    min-height: 150px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 10px;

    @media screen and (max-width:576px) {
        max-width: 100%;
        width: 100%;
        min-width: 100%;
        margin-bottom: 1rem;
    }

    img {
        max-width: 60px;
    }

    span {
        font-weight: 400;
        font-size: 16px;
        color: var(--text-gray)
    }
}

.jobs-page__card-title {
    margin-bottom: 1rem;
    font-size: 28px;
    color: #333;
}

.jobs-page__card-details {
    color: #666;
    font-size: 15px;
    margin-bottom: 15px;
    font-weight: 500;

    @media screen and (max-width:576px) {
        display: none;
    }
}

.n-badge {
    min-width: 51px;
    height: 20px;
    border-radius: 74px;
    background-color: var(--badge-bg, #FFE9E3);
    font-size: 10px;
    font-weight: 300;
    padding: 0 8px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
}

.job-card__salary {
    text-align: right;
    font-size: 18px;
    font-weight: 400;
}

.job-card__actions {
    display: flex;
    gap: 10px;
    margin-top: 1.5rem;

    @media screen and (max-width:576px) {
        display: block;
        margin-top: 0.5rem;
    }

    .m-btn {
        padding: .625rem 1.2rem !important;

        &.result-grade-1 {
            background-color: #E2F2F6 !important;
            color: #010101 !important;
        }

        &.result-grade-2 {
            background-color: #FFFFFF !important;
            color: #010101 !important;
        }

        &.result-grade-3 {
            background-color: #FFE9E3 !important;
            color: #010101 !important;
        }

        @media screen and (max-width:576px) {
            width: 100%;
            margin-top: 0.6rem;
            padding: .825rem 1rem !important;
        }
    }

}

.jobs-page__pagination {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 15px;
    margin-top: 30px;
}

.jobs-page__pagination-button {
    padding: 8px 16px;
    border: 1px solid #ddd;
    background: white;
    border-radius: 4px;
    cursor: pointer;
}

.jobs-page__pagination-button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

.jobs-page__pagination-info {
    font-size: 14px;
    color: #666;
}

::v-deep(.form-section .m-radio-buttons__items) {
    width: 100px;
    height: 46px;
    border-radius: 74px;
    background: #FFFFFF;
    /* box-shadow: 0px 13px 5px 0px #00000007; */
    font-weight: 300;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 300;
    font-size: 14px;
    border: 1px solid #CECECE;
}

::v-deep(.form-section .--is-selected) {
    /* border: 3px solid #FFFFFF; */
    color: white !important;
}

::v-deep(.experience-section .--is-selected) {
    background-color: #FFF3DB !important;
    /* warm yellow */
}

::v-deep(.work-type-section .--is-selected) {
    background-color: #FFE9E3 !important;
    /* light red */
}

::v-deep(.work-schedule-section .--is-selected) {
    background-color: black !important;
    /* light blue */
}

::v-deep(.grade-btn) {
    .m-btn__icon-right {
        svg {
            path {
                fill: #010101 !important;
            }
        }
    }
}

/* Mobile styles */
@media (max-width: 768px) {
    .jobs-page__search {
        max-width: 100%;
    }

    .jobs-page__avatar {
        max-width: 120px;
    }

    .jobs-page__intro-line2 {
        font-size: 36px;
        line-height: 1.2;
    }

    .jobs-page__card {
        padding: 15px;
    }

    .jobs-page__pagination {
        flex-direction: column;
        gap: 10px;
    }

    .jobs-page__pagination-button {
        width: 100%;
        max-width: 200px;
    }
}
</style>