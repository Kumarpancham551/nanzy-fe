<template>
    <transition name="toast-fade">
        <div v-if="errorMesaage" class="my-custom-toast toast-error">
            <div @click="closeToaster" class='close-icon'>
                <svg width="6" height="6" viewBox="0 0 6 6">
                    <path fill-rule="evenodd" clip-rule="evenodd"
                        d="M3.64204 2.93428L5.86947 0.706848L5.16237 -0.000258455L2.93494 2.22717L0.70752 -0.000244141L0.000412762 0.706863L2.22783 2.93428L0.000488281 5.16162L0.707595 5.86873L2.93494 3.64139L5.16229 5.86874L5.8694 5.16164L3.64204 2.93428Z" />
                </svg>
            </div>
            <div class="toast-inner">
                <div class='left-icon'>
                    <img v-if="sentSuccess" src="/icons/toast/success.svg" alt="" />
                    <img v-else src="/icons/toast/error.svg" alt="" />
                </div>
                <div>
                    <h3>{{ errorMesaage }}</h3>
                    <p> {{ responseText }} </p>
                </div>
            </div>
        </div>
    </transition>
    <section class='contact-section'>
        <div class="contactinner-wrapper">
            <div class="contact-left">
                <NuxtLink to="/home">
                    <div data-aos="fade-up" data-aos-duration="800">
                        <img class='begin-img' src='/assets/logo-light.png' all='' />
                    </div>
                </NuxtLink>
                <div>
                    <img data-aos="fade-up" data-aos-duration="800" class='begin-img' src='/assets/begin.png' all='' />
                    <h1 data-aos="fade-up" data-aos-duration="900">We are here to <br /> serve you!</h1>
                    <p class='info-text' data-aos="fade-up" data-aos-duration="1000">If you have any questions about
                        your submission, directory, billing, or anything else Nenzy.ai related.</p>
                    <div class="action-row" data-aos="fade-up" data-aos-duration="1100">
                        <MazBtn to="/dashboard" color="black">Get Started</MazBtn>
                        <MazBtn color="transparent">
                            <NuxtLink color="white" class="slink" to="https://calendly.com/nenzy">
                                Schedule Demo
                            </NuxtLink>
                        </MazBtn>
                    </div>
                    <div class='socialMedia' data-aos="fade-up" data-aos-duration="1200">
                        <p class="white">Follow :</p>
                        <ul class="list-unstyled d-flex">
                            <li>
                                <a href="https://www.instagram.com/nenzy.ai?igsh=MTZyazI0OGtrazN0bg==" target="_blank">
                                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                                        <path fill-rule="evenodd" clip-rule="evenodd"
                                            d="M7.06299 0.5H3.18701C2.47461 0.500732 1.79163 0.78418 1.28784 1.28784C0.78418 1.7915 0.500854 2.47461 0.5 3.18701V7.06299C0.500854 7.77539 0.78418 8.4585 1.28784 8.96216C1.79163 9.46582 2.47461 9.74927 3.18701 9.75H7.06299C7.77539 9.74927 8.45837 9.46582 8.96216 8.96216C9.46582 8.4585 9.74915 7.77539 9.75 7.06299V3.18701C9.74915 2.47461 9.46582 1.7915 8.96216 1.28784C8.45837 0.78418 7.77539 0.500732 7.06299 0.5ZM9.02698 7.06299C9.02625 7.58374 8.81909 8.08276 8.45093 8.45093C8.08276 8.81909 7.58362 9.02612 7.06299 9.0271H3.18701C2.66638 9.02612 2.16724 8.81909 1.79907 8.45093C1.43091 8.08276 1.22375 7.58374 1.22302 7.06299V3.18701C1.22375 2.66626 1.43091 2.16724 1.79907 1.79907C2.16724 1.43091 2.66638 1.22388 3.18701 1.2229H7.06299C7.58362 1.22388 8.08276 1.43091 8.45093 1.79907C8.81909 2.16724 9.02625 2.66626 9.02698 3.18701V7.06299ZM5.125 2.63208C4.63184 2.63208 4.1499 2.77832 3.73987 3.05225C3.32996 3.32617 3.01038 3.71558 2.82178 4.17114C2.63306 4.62671 2.58362 5.12793 2.67981 5.61133C2.776 6.09497 3.01355 6.53931 3.36218 6.88794C3.71082 7.23657 4.15503 7.47388 4.63855 7.57007C5.12219 7.66626 5.62341 7.61694 6.07898 7.42822C6.25745 7.35449 6.42566 7.2605 6.58081 7.14893C6.74683 7.02954 6.89795 6.88965 7.0304 6.73267C7.09009 6.66187 7.146 6.58765 7.19775 6.51001C7.4718 6.1001 7.61792 5.61816 7.61792 5.125C7.61609 4.46436 7.35291 3.83154 6.88574 3.36426C6.41858 2.89722 5.78552 2.63403 5.125 2.63208ZM5.125 6.896C4.7749 6.896 4.43262 6.79224 4.1416 6.59766C3.85059 6.40332 3.62366 6.12695 3.48975 5.80347C3.35571 5.47998 3.32068 5.12402 3.38892 4.78076C3.45728 4.4375 3.62585 4.12207 3.87341 3.87451C3.97546 3.77246 4.08899 3.68384 4.21118 3.61011C4.30542 3.55347 4.40479 3.50562 4.50818 3.46729C4.59607 3.43457 4.68689 3.40869 4.77966 3.39014C4.92859 3.3606 5.07983 3.35034 5.22974 3.35913C5.31201 3.36401 5.39392 3.37476 5.47473 3.39111C5.5863 3.41357 5.69604 3.44678 5.80225 3.49072C6.12573 3.62476 6.40222 3.85156 6.59668 4.14282C6.79114 4.43384 6.8949 4.77612 6.8949 5.12598C6.89441 5.59546 6.70776 6.04517 6.37598 6.37695C6.04419 6.70898 5.59424 6.89551 5.125 6.896ZM8.01501 2.59497C8.01501 2.79419 7.85339 2.95581 7.65393 2.95581C7.45459 2.95581 7.29297 2.79419 7.29297 2.59497C7.29297 2.39551 7.45459 2.23389 7.65393 2.23389C7.85339 2.23389 8.01501 2.39551 8.01501 2.59497Z"
                                            fill="#010101" />
                                    </svg>
                                </a>
                            </li>
                            <li>
                                <a href="https://www.facebook.com/profile.php?id=61554610506177" target="_blank">
                                    <svg width="4" height="9" viewBox="0 0 4 9" fill="none">
                                        <path
                                            d="M2.651 8.488H1.061V4.244H0V2.781H1.061V1.919C1.061 0.726 1.38499 0 2.78999 0H3.96001V1.463H3.229C2.682 1.463 2.655 1.663 2.655 2.049V2.781H3.97L3.815 4.244H2.65601L2.651 8.488Z"
                                            fill="#010101" />
                                    </svg>
                                </a>
                            </li>
                            <li>
                                <a href="https://x.com/nenzy_ai" target="_blank">
                                    <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                                        <path
                                            d="M6.54609 4.65845L10.6411 0H9.67147L6.11558 4.04408L3.27505 0H0L4.29378 6.11156L0 11H0.969642L4.72429 6.72834L7.72495 11H11M1.32048 0.715696H2.80995L9.66986 10.3189H8.17959"
                                            fill="#010101" />
                                    </svg>
                                </a>
                            </li>
                            <li>
                                <a href="https://www.youtube.com/@Nenzy-ai" target="_blank">
                                    <svg width="17" height="12" viewBox="0 0 17 12" fill="none">
                                        <path
                                            d="M13.784 7.12381e-07H2.81C2.44108 -0.000262051 2.07573 0.0721684 1.73482 0.213166C1.3939 0.354164 1.08411 0.560959 0.823151 0.821732C0.562192 1.08251 0.355184 1.39214 0.213943 1.73296C0.0727032 2.07377 -9.35767e-08 2.43908 0 2.808V8.67799C0 9.42272 0.295847 10.137 0.822449 10.6636C1.34905 11.1902 2.06327 11.486 2.808 11.486H13.783C14.5277 11.486 15.242 11.1902 15.7686 10.6636C16.2952 10.137 16.591 9.42272 16.591 8.67799V2.808C16.591 2.06344 16.2953 1.34937 15.7689 0.8228C15.2425 0.296227 14.5286 0.000265867 13.784 7.12381e-07ZM11.663 6.082L6.686 8.634C6.62764 8.6642 6.56248 8.67887 6.4968 8.67661C6.43112 8.67434 6.36712 8.65522 6.31097 8.62106C6.25483 8.58691 6.20841 8.53888 6.17619 8.4816C6.14397 8.42432 6.12703 8.35973 6.127 8.29401V3.194C6.12703 3.12828 6.14397 3.06367 6.17619 3.00639C6.20841 2.94912 6.25483 2.9011 6.31097 2.86694C6.36712 2.83279 6.43112 2.81367 6.4968 2.8114C6.56248 2.80914 6.62764 2.8238 6.686 2.854L11.663 5.40601C11.7258 5.43812 11.7785 5.48695 11.8153 5.54712C11.8521 5.60729 11.8716 5.67646 11.8716 5.74699C11.8716 5.81753 11.8521 5.88671 11.8153 5.94688C11.7785 6.00706 11.7258 6.05588 11.663 6.088V6.082Z"
                                            fill="#010101" />
                                    </svg>
                                </a>
                            </li>
                            <li>
                                <a href="https://medium.com/@nenzyy.ai" target="_blank">
                                    <svg width="14" height="11" viewBox="0 0 14 11" fill="none">
                                        <path
                                            d="M5.826 10.8611C4.63267 8.20039 3.43767 5.54006 2.241 2.88006C2.225 2.88506 2.209 2.88506 2.193 2.89106C2.188 2.95506 2.172 3.02006 2.172 3.08406C2.166 4.70406 2.16 6.32506 2.15 7.94806C2.13837 8.40683 2.29085 8.85469 2.58 9.21106C2.972 9.70506 3.343 10.2211 3.746 10.7531H0C0.075 10.6401 0.134 10.5431 0.2 10.4531C0.544 9.99606 0.883 9.53406 1.232 9.08306C1.46002 8.79105 1.58266 8.43054 1.58 8.06006C1.58 6.12506 1.575 4.19006 1.575 2.26006C1.57291 1.89887 1.45399 1.54806 1.236 1.26006C0.946 0.859057 0.65 0.466057 0.339 0.0470571C0.478 0.0360571 0.6 0.0260571 0.709 0.0260571C1.65 0.0200571 2.59 0.0260571 3.531 0.0100571C3.6555 -0.00316521 3.78074 0.0270402 3.88552 0.0955598C3.99031 0.164079 4.0682 0.266703 4.106 0.386057C5 2.37406 5.9 4.35706 6.8 6.34106C6.838 6.42706 6.886 6.51306 6.956 6.65306C7.096 6.32006 7.214 6.04006 7.327 5.75306C8.04 3.96506 8.755 2.18606 9.453 0.397057C9.4859 0.27234 9.56291 0.163783 9.66974 0.0915158C9.77658 0.0192489 9.906 -0.0118246 10.034 0.00405706C10.934 0.0200571 11.824 0.0150571 12.721 0.0200571C12.845 0.0200571 12.963 0.0360571 13.135 0.0470571C12.877 0.337057 12.662 0.595057 12.435 0.847057C12.2886 0.995342 12.1745 1.17224 12.0996 1.36668C12.0248 1.56112 11.9909 1.76891 12 1.97706C12.016 4.35806 12.011 6.73906 12 9.12506C11.9844 9.28907 12.0095 9.4544 12.0732 9.60636C12.1369 9.75831 12.2371 9.89218 12.365 9.99606C12.618 10.2061 12.859 10.4311 13.107 10.6461C13.0853 10.676 13.0619 10.7047 13.037 10.7321H8.237C8.479 10.4631 8.694 10.2111 8.925 9.97406C9.03597 9.86437 9.12254 9.73249 9.17906 9.58706C9.23558 9.44162 9.26078 9.2859 9.253 9.13006C9.226 7.03006 9.221 4.92206 9.205 2.81506C9.20599 2.79091 9.20167 2.76684 9.19234 2.74455C9.18301 2.72226 9.1689 2.70229 9.151 2.68606C8.968 3.13706 8.791 3.58606 8.608 4.04006C7.71867 6.26006 6.829 8.48139 5.939 10.7041C5.918 10.7521 5.896 10.8041 5.869 10.8491C5.863 10.8611 5.842 10.8611 5.826 10.8611Z"
                                            fill="#010101" />
                                    </svg>
                                </a>
                            </li>
                            <li>
                                <a href="https://www.linkedin.com/company/nenzy-ai" target="_blank">
                                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                                        <path fill-rule="evenodd" clip-rule="evenodd"
                                            d="M1.52794 0.5C1.3247 0.5 1.12597 0.560303 0.956898 0.67334C0.787831 0.786133 0.655995 0.946777 0.578236 1.13452C0.533436 1.24292 0.507679 1.35742 0.501454 1.47314C0.496937 1.55835 0.502919 1.64404 0.519764 1.72852C0.559437 1.92798 0.657338 2.11108 0.801136 2.25488C0.944813 2.39868 1.12804 2.49658 1.32738 2.53613C1.52684 2.57593 1.73351 2.55566 1.92138 2.47778C1.93822 2.47095 1.95482 2.46338 1.97118 2.45557C1.98375 2.44971 1.99608 2.44336 2.00829 2.43701C2.1588 2.35742 2.28759 2.24146 2.38268 2.09912C2.43883 2.01514 2.48204 1.92383 2.51122 1.82812C2.54076 1.7312 2.55602 1.63013 2.55602 1.52808C2.55602 1.46753 2.55065 1.40747 2.54015 1.34814C2.52721 1.27515 2.50634 1.20337 2.47777 1.13452C2.42614 1.00977 2.35033 0.896484 2.25487 0.801025C2.15941 0.705566 2.04613 0.629883 1.92138 0.578369C1.79662 0.526611 1.66295 0.5 1.52794 0.5ZM2.41393 3.33496H0.64098V9.03906H2.41393V3.33496ZM5.96227 3.42261C6.25756 3.2605 6.5913 3.1814 6.92797 3.19385C8.72301 3.19385 9.05394 4.375 9.05394 5.91089V9.03882H7.28197V6.26489V6.2627C7.28197 5.60205 7.28197 4.75293 6.36095 4.75293C5.43895 4.75293 5.29699 5.47388 5.29699 6.21802V9.03589H3.52599V3.33594H5.22594V4.11499H5.25097C5.34044 3.96216 5.45092 3.82349 5.57848 3.70264C5.69335 3.59375 5.82225 3.49951 5.96227 3.42261Z"
                                            fill="#010101" />
                                    </svg>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
                <p class='bottom-link'>
                    © 2024 Nenzy.ai / Crafted with love in India /
                    <NuxtLink to='/home'>Home</NuxtLink> /
                    <NuxtLink to='/pricing'>Pricing</NuxtLink> /
                    <NuxtLink to='/howitwork'>Overview</NuxtLink> /
                    <!-- <NuxtLink to='/'>Solutions</NuxtLink> / -->
                    <NuxtLink to='/home'>More</NuxtLink>
                </p>
            </div>
            <div class="contact-right">
                <div class="getInTouch" data-aos="fade-up" data-aos-duration="1200">
                    <div class="h-100">
                        <h4>Get in touch</h4>
                        <form>
                            <div class="forrm-group">
                                <MazInput v-model="name" label="Name" id="name" autocomplete="off" />
                            </div>
                            <div class="forrm-group">
                                <MazInput v-model="email" label="E-Mail" id="email" autocomplete="off" />
                                <span v-if="emailError" class="error-text">{{ emailError }}</span>
                            </div>
                            <div class="forrm-group">
                                <div class="selectBox">
                                    <MazSelect v-model="selectedValue" label="Select an option" :color="color"
                                        :options="['Technical Issues', 'Business Related', 'Feedback', 'Press Release', 'Opinion', 'Billing']" />
                                </div>
                            </div>
                            <div class="forrm-group">
                                <MazTextarea v-model="comment" name="comment" id="comment" label="Comment" />
                            </div>
                            <div class="forrm-group mb-0">
                                <MazBtn @click="sendMessage" color='black'>SEND MESSAGE</MazBtn>
                            </div>
                        </form>
                    </div>
                </div>
                <p class='privacy-text'>By signing up, I agree to InVision’s <NuxtLink to='/terms'>Terms of Service
                    </NuxtLink> and <NuxtLink to='/privacy'>Privacy Policy</NuxtLink>.</p>
            </div>
        </div>
    </section>
</template>

<script>
import MazSelect from 'maz-ui/components/MazSelect'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { sendEnquiry } from '~/services/utils';

definePageMeta({
  title: 'Contact Nenzy.ai - Get in Touch for AI Interview Solutions',
  meta: [
    {
      name: 'keywords',
      content: 'Contact Nenzy, Get in touch with Nenzy, AI recruitment platform support, Virtual hiring inquiries, AI interview platform contact'
    },
    {
      name: 'description',
      content: 'Have questions about Nenzy.ai or need support? Reach out to us for inquiries, demos, or pricing details about our AI-powered virtual interviewing platform.'
    }
  ]
})

export default {
    data() {
        return {
            name: "",
            email: "",
            emailError: "",
            comment: "",
            selectedValue: "",
            responseText: "",
            errorMesaage: "",
            sentSuccess: false,
        }
    },
    watch: {
        email(newVal) {
            this.validateEmail(newVal);
        },
    },
    mounted() {
        AOS.init()
    },
    methods: {
        async sendMessage() {
            if (!this.name.trim() || !this.email.trim() || !this.comment.trim() || !this.selectedValue || this.emailError) {
                console.log("all fields are required!")
                this.sentSuccess = false
                this.errorMesaage = "All fields are required!"
                this.responseText = "Please enter all the details"
                setTimeout(() => {
                    this.closeToaster()
                }, 4000)
                return
            } else {
                const res = await sendEnquiry(this.name, this.email, this.selectedValue, this.comment)
                this.sentSuccess = true
                this.errorMesaage = "Message sent successfully!"
                setTimeout(() => {
                    this.closeToaster()
                }, 4000)
                this.responseText = ""
                this.emailError = ""
                this.name = ""
                this.email = ""
                this.comment = ""
                this.selectedValue = ""
            }
        },
        validateEmail(email) {
            const regex = /^[\w\.-]+@[a-zA-Z\d\.-]+\.[a-zA-Z]{2,}$/;
            if (regex.test(email) || !email.trim()) {
                this.emailError = '';
            } else {
                this.emailError = "Please enter a valid email address.";
            }
        },
        closeToaster() {
            this.errorMesaage = ""
        },
    }
}
</script>

<style>
.error-text {
    color: rgb(255, 109, 109);
    font-size: 12px;
}
</style>