<template>
  <div class="card">
    <div class="icon-container" :style="{ backgroundColor: iconBg }">
      <slot name="icon" />
    </div>
    <div class="title">{{ title }}</div>
    <div class="subtitle" v-if="link">
      <a :href="link" target="_blank" rel="noopener noreferrer">{{ subtitle }}</a>
    </div>
    <div class="subtitle" v-else>
      {{ subtitle }}
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  subtitle: String,
  iconBg: {
    type: String,
    default: '#FFE9E3',
  },
  link: String,
})
</script>

<style scoped>
.card {
  border-radius: 10px;
  background: #ffffff;
  box-shadow: 0px 23px 18px 0px #0000000d;
  border: none;
  padding: 25px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.icon-container {
  width: 55px;
  height: 55px;
  border-radius: 11px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.title {
  margin: 30px 0 10px;
  font-weight: 300;
  font-size: 23px;
  line-height: 100%;
}

.subtitle {
  font-weight: 300;
  font-size: 12px;
  line-height: 21px;
}

.subtitle a {
  color: inherit;
  text-decoration: none;
}

@media (max-width: 768px) {
  .card {
    flex: none; /* Remove flex-grow/shrink/basis behavior */
    width: 100%; 
    /* height: 200px;  */
  }
}
</style>
