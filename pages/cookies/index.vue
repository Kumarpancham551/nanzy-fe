<template>
  <HeaderOther />
  <div class='terms-wrapper'>
    <section class='titles-section'>
      <div class='container'>
        <p data-aos="fade-up" data-aos-duration="800">20th May 2024</p>
        <h1 data-aos="fade-up" data-aos-duration="900">COOKIES <br /> POLICY</h1>
      </div>
    </section>
    <section class='terms-banner'>
      <div class='container'>
        <div class='termsbanner-card' data-aos="fade-up" data-aos-duration="1000">
          <p>
            This page outlines the details of the information collected, its utilization, and the necessity of occasionally storing these cookies.
          </p>
          <div class="hr-line"><div>+</div><hr></div>
          <img class='center-img' src='/assets/login-user.png' alt='' />
          <img class='lines-img' src='/assets/line.png' alt='' />
        </div>
      </div>
    </section>
    <section class='terms-content' data-aos="fade-in" data-aos-duration="1000">
      <div class='container'>
        <h1>Introduction</h1>
        <p>
          Nenzy.ai, operated by DesiBoy Innovations LLP, uses cookies to improve your experience on
our website. This Cookies Policy explains what cookies are, how we use them, and your
choices regarding cookies.
        </p>
        <h1>What Are Cookies?</h1>
        <p>
          Cookies are small text files placed on your device by websites you visit. They are widely used to make websites work more efficiently and to provide information to the site owners.
        </p>
        <h1>How We Use Cookies</h1>
        <p>We use cookies for the following purposes:</p>
        <ul>
          <li>
            <b>Essential Cookies:</b> These cookies are necessary for the website to function and cannot be switched off in our systems
          </li>
          <li>
            <b>Performance Cookies:</b> These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously.
          </li>
          <li>
            <b>Functionality Cookies:</b> These cookies allow our website to remember choices you make and provide enhanced, more personalized features.
          </li>
          <li>
            <b>Advertising Cookies:</b> These cookies are used to deliver relevant advertisements to you and measure the effectiveness of our marketing campaigns.
          </li>
        </ul>
        <h1>Third-Party Cookies</h1>
        <p>
          We may also use third-party cookies from trusted partners to analyze usage and improve user experience. These third parties may use cookies to collect information about your online
        </p>
        <h1>Your Choices Regarding Cookies</h1>
        <p> 
          You can manage your cookie preferences through your web browser settings. Most browsers allow you to refuse or delete cookies. However, please note that if you disable cookies, some features of our website may not function properly
        </p>
        <h1>Changes to This Policy</h1>
        <p>
          We may update this Cookies Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. We will notify you of any significant changes by posting the new policy on our website.
        </p>
        <h1>Contact Us</h1>
        <p>If you have any questions about our use of cookies, please contact us at:</p>
        <p>
          DesiBoy Innovations LLP <br>
          Damoh, India <br>
          Email: hello@nenzy.ai
        </p>
      </div>
    </section>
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