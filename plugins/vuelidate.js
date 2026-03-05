// plugins/vuelidate.js
import useVuelidate from '@vuelidate/core'

export default defineNuxtPlugin((nuxtApp) => {
  // Register Vuelidate globally as a plugin
  nuxtApp.provide('vuelidate', useVuelidate)
})
