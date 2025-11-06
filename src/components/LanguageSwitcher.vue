<script setup lang="ts">
import { ref } from "vue"
import { useI18n } from "vue-i18n"
import { classNames } from "../shared/lib/functions/classNames"

const { locale } = useI18n()
const currentLocale = ref(locale.value)

const onChangeLocale = () => {
  locale.value = currentLocale.value
}

</script>

<template>
	<select 
		:class="classNames('language__switcher-select')"
		v-model="currentLocale" 
		@change="onChangeLocale"
	>
      <option value="ru">Русский</option>
      <option value="en">English</option>
    </select>
</template>

<style scoped>
.language__switcher-select {
  width: 100%;
  padding: 12px 20px;
  border-radius: 12px;
  box-shadow: 0px 1px 12px -6px rgba(38, 54, 67, 0.2);
  font-size: 20px;
  border: none;
  cursor: pointer;
}
</style>