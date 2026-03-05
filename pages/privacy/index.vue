<template>
  <div>
    <HeaderOther />
  <div class='terms-wrapper'>
    <section class='titles-section'>
      <div class='container'>
        <p data-aos="fade-up" data-aos-duration="800">20th May 2024</p>
        <h1 data-aos="fade-up" data-aos-duration="900">PRIVACY <br /> POLICY</h1>
      </div>
    </section>
    <section class='terms-banner'>
      <div class='container'>
        <div class='termsbanner-card' data-aos="fade-up" data-aos-duration="1000">
          <p>
            Your privacy is important to us. It is DesiBoy Innovations LLP's policy to respect your privacy and comply with any applicable law and regulation regarding any personal information we may collect about you, including across our website, https://nenzy.ai, and other sites we own and operate.
          </p>
          <div class="hr-line"><div>+</div><hr></div>
          <img class='center-img' src='/assets/login-user.png' alt='' />
          <img class='lines-img' src='/assets/line.png' alt='' />
        </div>
      </div>
    </section>
    <section class='terms-content' data-aos="fade-in" data-aos-duration="1000">
      <div class='container'>
        <h1>Information We Collect</h1>
        <h2>Voluntarily Provided Information</h2>
        <p>
          We collect personal information you knowingly and actively provide us when using our services, such as:
        </p>
        <ul>
          <li>Name</li>
          <li>Email</li>
        </ul>
        <h2>Automatically Collected Information</h2>
        <p>We automatically collect information sent by your devices when accessing our services, such as:</p>
        <ul>
          <li>IP address</li>
          <li>Browser type and version</li>
          <li>Pages visited</li>
          <li>Time and date of visit</li>
          <li>Time spent on each page</li>
        </ul>
        <h1>Log Data</h1>
        <p>
          Our servers may automatically log standard data provided by your web browser, including your IP address, browser type and version, and pages you visit. This information may not personally identify you by itself but may be combined with other data to identify individual persons.
        </p>
        <h1>Personal Information</h1>
        <p>We may ask for personal information when you register an account or contact us, which may include:</p>
        <ul>
          <li>Name</li>
          <li>Email</li>
        </ul>
        <h1>User-Generated Content</h1>
        <p>
          Any content you submit for publication will be public after posting and may be accessible to third parties not covered under this privacy policy.
        </p>
        <h1>Transaction Data</h1>
        <p>
          This includes data that accumulates over the normal course of operation on our platform, such as transaction records, stored files, user profiles, and analytics data.
        </p>
        <h1>Legitimate Reasons for Processing Your Personal Information</h1>
        <p>
          We only collect and use your personal information when we have a legitimate reason for doing so, and we only collect what is necessary to provide our services to you.
        </p>
        <h1>Collection and Use of Information</h1>
        <p>We may collect personal information when you:</p>
        <ul>  
          <li>Register for an account</li>
          <li>Purchase a subscription</li>
          <li>Use a mobile device or web browser to access our content</li>
          <li> Contact us via email, social media, or similar technologies</li>
          <li>Mention us on social media</li>
        </ul>
        <p>We may use and disclose information for the following purposes:</p>
        <ul> 
          <li>To provide you with our platform's core features and services</li> 
          <li>To enable you to customize your experience of our website</li> 
          <li>To contact and communicate with you</li> 
        </ul>
        <p>
          We may combine voluntarily provided and automatically collected personal information with general information or research data from other trusted sources.
        </p>
        <h1>Security of Your Personal Information</h1>
        <p>
          We implement industry-standard security measures to protect your data. However, no method of electronic transmission or storage is 100% secure. You are responsible for selecting and maintaining the security of your passwords.
        </p>
        <h1>How Long We Keep Your Personal Information</h1>
        <p>
          We retain your personal information only for as long as necessary to provide our services or as required by law. If your personal information is no longer required, we will delete it or make it anonymous.
        </p>
        <h1>Children’s Privacy</h1>
        <p>We do not knowingly collect personal information from children under 13.</p>
        <h1>Disclosure of Personal Information to Third Parties</h1>
        <p>We may disclose personal information to:</p>
        <ul>
          <li>Third-party service providers</li>
          <li> Courts, regulatory authorities, and law enforcement as required by law</li>
          <li>Entities that buy or to which we transfer our assets</li>
        </ul>
        <h1>Your Rights and Controlling Your Personal Information</h1>
        <p>
          You have the right to access, update, and request the deletion of your personal information. You can unsubscribe from our email database at any time.
        </p>
        <h1>Use of Cookies</h1>
        <p>We use cookies to collect information about your activity on our site. Please refer to our Cookie Policy for more information.</p>
        <h1>Business Transfers</h1>
        <p>If we are acquired or go out of business, your personal information may be transferred to the acquiring parties.</p>
        <h1>Limits of Our Policy</h1>
        <p>Our website may link to external sites not operated by us. We cannot accept responsibility for their privacy practices.</p>
        <h1>Changes to This Policy</h1>
        <p>We may update this privacy policy to reflect changes to our practices or for legal reasons. We will notify you of any significant changes.</p>
        <h1>Contact Us</h1>
        <p>For any questions or concerns regarding your privacy, please contact us:</p>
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
  </div>
</template>

<script setup>
 import AOS from 'aos'
  import 'aos/dist/aos.css'

  onMounted(() => {
      AOS.init()
  })
</script>