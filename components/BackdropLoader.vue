<template>
  <div v-if="showLoader">
    <div class="loader-backdrop">
      <div class="loader"></div>
    </div>
  </div>
  </template>
  
  <script>
  export default {
    props: {
      showLoader: {
        type: Boolean,
        required: true
      }
    }
  }
  </script>
  
  <style scoped>
  .loader-backdrop {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    backdrop-filter: blur(10px); /* Blurred background */
    background-color: rgba(0, 0, 0, 0.5); /* Optional: semi-transparent black background */
    z-index: 9999; /* Ensure it's above other elements */
  }
  
  .loader {
    border: 8px solid #f3f3f3; /* Light gray */
    border-top: 8px solid #333; /* Dark gray */
    border-radius: 50%;
    width: 40px;
    height: 40px;
    animation: spin 2s linear infinite;
  }
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  </style>
  