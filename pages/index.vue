<template>
  <!-- <div class="centered-text">
    <h1 class="fw-bold font-xl">Nenzy.ai</h1>
    <NuxtLink to="/user-registration/login/">
      <MazBtn color="black" right-icon="arrow-right-white">Login Page</MazBtn>
    </NuxtLink>
    <NuxtLink to="/dashboard/">
      <MazBtn color="black" right-icon="arrow-right-white">Dashboard</MazBtn>
    </NuxtLink>
  </div> -->
</template>

<script>
import Cookies from 'js-cookie'

export default {
  mounted() {
    const token = Cookies.get('access_token')
    console.log('token: ', token)
    if (token) {
      let currentUser = localStorage?.getItem('user')
      let currentParsedUser = {}
      if (currentUser) {
        currentParsedUser = JSON.parse(currentUser)
      }
      if (currentParsedUser.role === 'Company') {
        this.$router.push('/dashboard')
      } else {
        this.$router.push('/candidate')
      }
    } else {
      this.$router.push('/home')
    }
  },
}
</script>
<style scoped>
.page-enter-active,
.page-leave-active {
  transition: all 0.4s;
}

.page-enter-from,
.page-leave-to {
  opacity: 0;
}
</style>
