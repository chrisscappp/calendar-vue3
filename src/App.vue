<script setup lang="ts">
import Calendar from './components/Calendar.vue'
import LanguageSwitcher from "./components/LanguageSwitcher.vue"
</script>

<template>
  <main class="main">
    <section>
      <LanguageSwitcher/>
      <Calendar
        class-name="calendar"
        initial-date="2025-10-06"
      />
    </section>
  </main>
</template>

<style scoped>
.main {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}
.calendar {
  margin-top: 25px;
}
</style>
