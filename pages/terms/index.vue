<template>
  <HeaderOther />
  <div class='terms-wrapper'>
    <section class='titles-section'>
      <div class='container'>
        <p data-aos="fade-up" data-aos-duration="800">20th May 2024</p>
        <h1 data-aos="fade-up" data-aos-duration="900">TERMS AND <br /> CONDITION</h1>
      </div>
    </section>
    <section class='terms-banner'>
      <div class='container'>
        <div class='termsbanner-card' data-aos="fade-up" data-aos-duration="1000">
          <!-- <p>
            Confidence, akin to the world of art, doesn’t originate from having all the answers; rather, it emerges from welcoming a diverse array of questions.
          </p>
          <div class="hr-line"><div>+</div><hr></div> -->
          <img class='center-img' src='/assets/login-user.png' alt='' />
          <img class='lines-img' src='/assets/line.png' alt='' />
        </div>
      </div>
    </section>
    <section class='terms-content' data-aos="fade-in" data-aos-duration="1000">
      <div class='container'>
        <h1>1. Introduction</h1>
        <p>Welcome to Nenzy.ai, operated by DesiBoy Innovations LLP, located in Damoh, India. By accessing or using our services, you agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our services.
        </p>
        <h1>2. Definitions</h1>
        <ul>
          <li><b>"Nenzy.ai"</b> refers to the website and services operated by DesiBoy Innovations LLP.</li>
          <li><b>"User"</b> refers to any individual or entity using Nenzy.ai services.</li>
          <li><b>"Services"</b> refers to all features, functionalities, and content provided by Nenzy.ai.</li>
        </ul>
        <h1>3. Use of Services</h1>
        <p>By using Nenzy.ai, you agree to:</p>
        <ul>
          <li>Use the services for lawful purposes only.</li>
          <li>Provide accurate and complete information during the registration process.</li>
          <li>Not use the services to conduct any form of harassment or illegal activity.</li>
        </ul>
        <h1>4. Account Registration</h1>
        <p>
          To use certain features of Nenzy.ai, you must register for an account. You are responsible for maintaining the confidentiality of your account information and for all activities that occur under your account.
        </p>
        <h1>5. Privacy</h1>
        <p>
          Your privacy is important to us. Please review our Privacy Policy to understand how we collect, use, and safeguard your information.
        </p>
        <h1>6. Intellectual Property</h1>
        <p>
          All content, trademarks, and data on Nenzy.ai, including but not limited to text, graphics, logos, icons, images, and software, are the property of DesiBoy Innovations LLP and are protected by intellectual property laws. Unauthorized use is prohibited.
        </p>
        <h1>7. User Content</h1>
        <p>
          Users may submit content to Nenzy.ai, including but not limited to text, images, and videos. By submitting content, you grant Nenzy.ai a non-exclusive, royalty-free, perpetual, and worldwide license to use, modify, display, and distribute the content.
        </p>
        <h1>8. Prohibited Activities</h1>
        <p>You agree not to:</p>
        <ul>
          <li>Use the services for any illegal or unauthorized purpose.</li>
          <li> Interfere with or disrupt the services or servers.</li>
          <li>Attempt to gain unauthorized access to any part of the services.</li>
        </ul>
        <h1>9. Limitation of Liability</h1>
        <p>
          To the maximum extent permitted by law, DesiBoy Innovations LLP shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses, resulting from:
        </p>
        <ul>
          <li>Your use or inability to use our services.</li>
          <li>Any unauthorized access to or use of our servers and/or any personal information stored therein.</li>
          <li>Any interruption or cessation of transmission to or from our services.</li>
          <li>Any bugs, viruses, trojan horses, or the like that may be transmitted to or through our services by any third party.</li>
          <li>Any errors or omissions in any content or for any loss or damage incurred as a result of the use of any content posted, emailed, transmitted, or otherwise made available through the services.
          </li>
        </ul>
        <h1>10. Data Loss and Security</h1>
        <p>
          Nenzy.ai employs industry-standard security measures to protect your data. However, we do not guarantee the security of your data and shall not be responsible for any data loss, corruption, unauthorized access, or hacking attempts. You agree to maintain your own backup of all data submitted to or received from Nenzy.ai.
        </p>
        <h1>11. Termination</h1>
        <p>
          We reserve the right to terminate or suspend your account and access to our services at our sole discretion, without notice, for conduct that we believe violates these Terms and Conditions or is harmful to other users of Nenzy.ai, us, or third parties, or for any other reason.
        </p>
        <h1>12. Governing Law</h1>
        <p>
          These Terms and Conditions shall be governed and construed in accordance with the laws of India, without regard to its conflict of law principles.
        </p>
        <h1>13. Changes to Terms and Conditions</h1>
        <p>
          We reserve the right, at our sole discretion, to modify or replace these Terms and Conditions at any time. If a revision is material, we will provide at least 30 days' notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.
        </p>
        <h1>14. Contact Us</h1>
        <p>If you have any questions about these Terms and Conditions, please contact us at:</p>
        <p>
          DesiBoy Innovations LLP <br>
          Damoh, India  <br>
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