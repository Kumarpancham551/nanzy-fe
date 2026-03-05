<template>
  <nav class="navbar navbar-expand-lg bg-body-tertiary nenzy-header">
    <div class="container position-relative">
      <a class="navbar-brand" href="/home">
        <img src="/assets/logo.png" alt="">
      </a>
      <div class="collapse navbar-collapse mx-auto center-bar" id="navbarSupportedContent">
        <ul class="navbar-nav">
          <li>
            <NuxtLink to="/terms/">
              TERMS AND CONDITION
            </NuxtLink>
          </li>
          <li>
            <NuxtLink to='/privacy/'>
              PRIVACY POLICY
            </NuxtLink>
          </li>
          <li>
            <NuxtLink to='/faq/'>
              FAQS
            </NuxtLink>
          </li>
          <li>
            <NuxtLink to='/cookies/'>
              COOKIES POLICY
            </NuxtLink>
          </li>
        </ul>
      </div>
      <div class='right-header' v-if="!isLoggedIn">
        <NuxtLink to="/user-registration/login">
          <MazBtn size="md" color="transparent">
            Log in
          </MazBtn>
        </NuxtLink>
        <NuxtLink to="/user-registration/signup">
          <MazBtn size="md" color="black">
            Sign Up
          </MazBtn>
        </NuxtLink>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <svg width="4" height="16" viewBox="0 0 4 16" fill="none">
            <path fill-rule="evenodd" clip-rule="evenodd"
              d="M1.99695 3.99402C3.09985 3.99402 3.99402 3.09991 3.99402 1.99701C3.99402 0.894104 3.09985 0 1.99695 0C0.894043 0 0 0.894104 0 1.99701C0 3.09991 0.894043 3.99402 1.99695 3.99402ZM1.99695 9.98602C3.09985 9.98602 3.99402 9.09192 3.99402 7.98901C3.99402 6.88611 3.09985 5.992 1.99695 5.992C0.894043 5.992 0 6.88611 0 7.98901C0 9.09192 0.894043 9.98602 1.99695 9.98602ZM3.99402 13.98C3.99402 15.0829 3.09985 15.977 1.99695 15.977C0.894043 15.977 0 15.0829 0 13.98C0 12.8771 0.894043 11.983 1.99695 11.983C3.09985 11.983 3.99402 12.8771 3.99402 13.98Z"
              fill="black" />
          </svg>
        </button>
      </div>
    </div>
  </nav>
</template>

<script>
import Cookies from 'js-cookie';

export default {
  data() {
    return {
      isLoggedIn: true
    }
  },
  beforeMount() {
    const token = Cookies.get("access_token")
    if (!token) {
      this.isLoggedIn = false
    }
  }
}
</script>