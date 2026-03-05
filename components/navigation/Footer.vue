<template>
  <section class='main-footer'>
    <div class='container'>
      <div class='row'>
      <div class="col-sm-6 footer-left">
        <div class="footer__copyright">
          © 2025 Nenzy.ai / Crafted with love ♡ in India
        </div>
      </div>
      <div class="col-sm-6 footer-right">
      <div class="footer__social">
        <nav class="footer__social-nav" aria-label="Social media links">
          <ul class="footer__social-list">
            <li v-for="link in socialLinks" :key="link.name" class="footer__social-item">
              <a 
                :href="link.url" 
                target="_blank" 
                rel="noopener noreferrer"
                :aria-label="link.name"
                class="footer__social-link"
              >
                <img 
                  :src="`/assets/icons/social/${link.name}.svg`" 
                  :alt="link.name" 
                  class="footer__social-icon"
                >
              </a>
            </li>
          </ul>
        </nav>
        </div>
      </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const socialLinks = [
  { name: 'medium', url: 'https://medium.com/@nenzyy.ai' },
  { name: 'linkedIn', url: 'https://www.linkedin.com/company/nenzy-ai' },
  { name: 'instagram', url: 'https://www.instagram.com/nenzy.ai' },
  { name: 'facebook', url: 'https://www.facebook.com/profile.php?id=61554610506177' },
  { name: 'twitter', url: 'https://x.com/nenzy_ai' },
  { name: 'youtube', url: 'https://www.youtube.com/@Nenzy-ai' }
]
</script>

<style scoped>

.main-footer {
  border-top: 1px solid #DBC6BE;
  padding-top: 1.5rem;
  padding-bottom: 1.5rem;
  margin-top: 2rem;
}

.footer__copyright {
  font-size: 14px;
  color: #503030;
}

.footer__social-list {
  display: flex;
  list-style: none;
  justify-content: flex-end;
  gap: 10px;
  margin: 0;
  padding: 0;
   @media screen and (max-width:576px) {
    text-align: center;
    margin: 1rem auto auto auto;
    justify-content: center;
  }
}

.footer__social-item {
  width: 30px;
  height: 30px;
  border-radius: 30px;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
}

.footer__social-link {
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
}

.footer__social-icon {
  width: 12px;
  height: 12px;
  transition: opacity 0.2s;
}

.footer__social-icon:hover {
  opacity: 0.8;
}

.footer-right {
  @media screen and (max-width:576px) {
    text-align: center;
  }
}

.footer-left {
  @media screen and (max-width:576px) {
    text-align: center;
  }
}

/* Mobile styles */
@media (max-width: 768px) {
  .footer__content {
    flex-direction: column;
    gap: 15px;
  }
}
</style>