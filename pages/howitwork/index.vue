<template>
  <Header />
  <div class='terms-wrapper'>
    <section class='titles-section'>
      <div class='container'>
        <p data-aos="fade-up" data-aos-duration="800">20th May 2024</p>
        <h1 data-aos="fade-up" data-aos-duration="900">HOW IT <br /> WORKS</h1>
      </div>
    </section>
    <!-- Video Modal -->
    <div class="modal fade videomodal show" id="demoVideoModal" tabindex="-1" aria-labelledby="demoVideoModal" aria-hidden="true" ref="modal">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <button class='close-button' @click="hideModal">
          <svg width="15" height="15" viewBox="0 0 6 6">
          <path fill-rule="evenodd" clip-rule="evenodd"
            d="M3.64204 2.93428L5.86947 0.706848L5.16237 -0.000258455L2.93494 2.22717L0.70752 -0.000244141L0.000412762 0.706863L2.22783 2.93428L0.000488281 5.16162L0.707595 5.86873L2.93494 3.64139L5.16229 5.86874L5.8694 5.16164L3.64204 2.93428Z" />
          </svg>
        </button>
        <iframe
        ref="videoIframe"
        v-if="videoId"
        :src="videoUrl"
        allowfullscreen
        width="100%"
        ></iframe>
      </div>
    </div>
    </div>
    <!-- Video Modal -->
    <section class='howitwork-banner'>
      <div class='container'>
        <div class='howitwork-card' data-aos="fade-up" data-aos-duration="1000">
         <div class='howitwork-left'>
            <p>
              <b>Nenzy is easy</b> <br>to use from <br>the start.
            </p>
            <div>
                <div class="play-btn" @click="showModal">
                    <svg viewBox="0 0 11.898 13.609">
                        <path id="Path_339959" data-name="Path 339959" d="M31.551,21.905,20.96,15.791a.622.622,0,0,0-.652,0,.657.657,0,0,0-.308.6V28.617a.657.657,0,0,0,.308.6.623.623,0,0,0,.326.092.656.656,0,0,0,.336-.092L31.555,23.1a.69.69,0,0,0,0-1.195Z" transform="translate(-20 -15.698)" fill="#010101"/>
                    </svg>
                </div>
            </div>
         </div>
         <div class='howitwork-right'>
            <div class='upper-row'>
                <h1>02</h1>
                <h4>MINUTES</h4>
                <h5>TO SETUP NENZY</h5>
            </div>
            <div class='bottom-row'>
                <div class='bottom-row-images'>
                    <img src='/assets/companies1.png' alt='' />
                    <img src='/assets/companies2.png' alt='' />
                    <img src='/assets/companies3.png' alt='' />
                </div>
                <p>+20 companies are using it.</p>
            </div>
         </div>
        </div>
      </div>
    </section>
    <section class='howitwork-section'>
      <div class='container'>
        <div class='steps-wrapper'>

          <div class='steps-row'>
            <div class='content-div' data-aos="fade-up-right" data-aos-duration="800">
              <h1>01</h1>
              <h2>Create <br /> a Job</h2>
              <p>
                Simply provide the job title, and let Nenzy.ai handle the rest.
              </p>
            </div>
            <div class='image-div' data-aos="fade-up-left" data-aos-duration="800">
              <img src='/assets/how-step-1.png' />
            </div>
          </div>

          <div class='steps-row'>
            <div class='content-div' data-aos="fade-up-left" data-aos-duration="800">
              <h1>02</h1>
              <h2>Generate a <br /> Magic Link</h2>
              <p>
                Share the link on LinkedIn or directly with individuals for interview.
              </p>
            </div>
            <div class='image-div' data-aos="fade-up-right" data-aos-duration="800">
              <img src='/assets/how-step-2.png' />
            </div>
          </div>

          <div class='steps-row'>
            <div class='content-div' data-aos="fade-up-right" data-aos-duration="800">
              <h1>03</h1>
              <h2>Live <br /> Interaction</h2>
              <p>
                Nenzy.ai conducts live interviews on your behalf, engaging with candidates in real-time.
              </p>
            </div>
            <div class='image-div' data-aos="fade-up-left" data-aos-duration="800">
              <img src='/assets/how-step-3.png' />
            </div>
          </div>

          <div class='steps-row'>
            <div class='content-div' data-aos="fade-up-left" data-aos-duration="800">
              <h1>04</h1>
              <h2>Candidate <br /> Results</h2>
              <p>
                Easily view and assess the results of candidates who have undergone interviews with Nenzy.ai.
              </p>
            </div>
            <div class='image-div' data-aos="fade-up-right" data-aos-duration="800">
              <img src='/assets/how-step-4.png' />
            </div>
          </div>

          <div class='steps-row'>
            <div class='content-div' data-aos="fade-up-right" data-aos-duration="800">
              <h1>05</h1>
              <h2>You’re <br /> Done</h2>
              <p>
                Once you’ve identified your top candidates, proceed to assign offer letters and get the work started.
              </p>
            </div>
            <div class='image-div' data-aos="fade-up-left" data-aos-duration="800">
              <img src='/assets/how-step-5.png' />
            </div>
          </div>
        </div>
        <div class='response-card' data-aos="fade-up" data-aos-duration="900">
          <h1>You are done!</h1>
          <p>Get the work started.</p>
          <div class='response-row'>
            <img class='spinloader' src='/assets/loader.png' />
            <img class='button-img' src='/assets/wait.png' />
          </div>
        </div>
      </div>  
    </section>
    <TermCard />
  </div>
  <Footer />
</template>

<script setup>
import AOS from 'aos'
import 'aos/dist/aos.css'

definePageMeta({
  title: 'How Nenzy.ai Works - AI-Powered Interviewing',
  meta: [
    {
      name: 'keywords',
      content: 'How Nenzy works, AI-powered interview process, Virtual interview workflow, Automated hiring process, AI recruitment platform'
    },
    {
      name: 'description',
      content: 'Discover how Nenzy.ai’s cutting-edge AI-powered platform revolutionizes the hiring process, enabling seamless candidate interaction, efficient evaluation, and streamlined automation.'
    }
  ]
})

onMounted(() => {
    AOS.init()
})
</script>

<script>
export default {
  data(){
    return {
      videoId: 'S_yUvpp4y4c'
    }
  },
  computed: {
    videoUrl(){
      return `https://www.youtube.com/embed/${this.videoId}?autoplay=0&controls=0&rel=0&modestbranding=0`
    }
  },
  methods: {
    showModal(){
      $(this.$refs.modal).modal('show');
    },
    hideModal(){
      $(this.$refs.modal).modal('hide');
    },
    stopVideo(){
      this.$refs.videoIframe.src = '';
      this.$refs.videoIframe.src = this.videoUrl;
    }
  },

  mounted(){
    $(this.$refs.modal).on('hide.bs.modal', this.stopVideo);
  },
  beforeDestroy() {
    $(this.$refs.modal).off('hide.bs.modal', this.stopVideo)
  },
};
</script>