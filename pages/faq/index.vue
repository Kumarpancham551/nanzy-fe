<template>
  <HeaderOther />
  <div class='terms-wrapper'>
    <section class='titles-section'>
      <div class='container'>
        <p data-aos="fade-up" data-aos-duration="800">20th November 2023</p>
        <h1 data-aos="fade-up" data-aos-duration="900">IF YOU HAVE <br /> QUESTIONS</h1>
      </div>
    </section>
    <section class='terms-banner'>
      <div class='container'>
        <div class='termsbanner-card' data-aos="fade-up" data-aos-duration="1000">
          <p>
            Here are some of the most frequently <br /> asked questions on Nenzy.ai
          </p>
          <div class="hr-line"><div>+</div><hr></div>
          <img class='center-img' src='/assets/login-user.png' alt='' />
          <img class='lines-img' src='/assets/line.png' alt='' />
        </div>
      </div>
    </section>
    <FaqSection />
    <TermCard />
  </div>
  <Footer />
</template>

<script setup>
 import AOS from 'aos'
  import 'aos/dist/aos.css'

  onMounted(() => {
      AOS.init()
  })
</script>