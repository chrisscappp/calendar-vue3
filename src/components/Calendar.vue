<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import ArrowRightIcon from '../shared/assets/icons/arrow-right-64.svg'
import ArrowLeftIcon from '../shared/assets/icons/arrow-left-64.svg'
import { classNames } from "../shared/lib/functions/classNames"
import { useCalendar } from "../shared/composables/useCalendar"

interface CalendarProps {
  className?: string,
  initialDate?: string // YYYY-MM-DD
}

const { className, initialDate } = defineProps<CalendarProps>()

const { t } = useI18n()
const { 
    onDecrementMonthIndex, 
    onIncrementMonthIndex, 
    onPickDate, 
    days,
    pickedDate,
    currentMonthIndex,
    currentYear
} = useCalendar(initialDate ?? '')

</script>

<template>
  <div :class="classNames('calendar-wrap', {}, [className])">
    <p :class="classNames('', {}, ['font20'])">{{ t('pickedDate') }}: {{ pickedDate }}</p>
    <div :class="classNames('calendar-header')">
      <button class="calendar-header-button" @click="onDecrementMonthIndex">
        <img 
          :src="ArrowLeftIcon" 
          alt="arrow" 
          class="icon"
        >
      </button>
      <p class="calendar-header-month">{{ t('months').split(', ')[currentMonthIndex] }} {{ currentYear }}</p>
      <button class="calendar-header-button" @click="onIncrementMonthIndex">
        <img 
          :src="ArrowRightIcon" 
          alt="arrow" 
          class="icon"
        >
      </button>
    </div>
    <div class="days">
      <ul class="days-wrap">
      <li 
        class="day-wrap-day"
        v-for="day in t('days').split(', ')"
        :key="day"
      >
        {{ day }}
      </li>
    </ul>
    <ul class="days__values-wrap" @click="onPickDate">
      <li
        :class="classNames('days__values-wrap-day', {'inactive': day.inactive}, ['font20'])"
        v-for="day in days"
        :key="`${day}-day-number`"
        :data-inactive="day.inactive ? true : undefined"
      >
        {{ day.content }}
      </li>
    </ul>
    </div>
  </div>
</template>

<style scoped>
.calendar-wrap {
  width: 600px;
  padding: 40px;
  background: white;
  display: flex;
  justify-content: center;
  flex-direction: column;
  gap: 20px;
  border-radius: 12px;
  box-shadow: 0px 1px 12px -6px rgba(38, 54, 67, 0.2);
}
.font20 {
  font-size: 20px;
}
.calendar-header {
  display: flex;
  justify-content: space-between;
}
.calendar-header-button {
  cursor: pointer;
  border: none;
  background: none;
  padding: 0;
}
.day-wrap-day,
.calendar-header-month {
  text-align: center;
  font-size: 22px;
  font-weight: 600;
}
.days__values-wrap,
.days-wrap {
  margin-top: 10px;
  list-style: none;
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 20px;
}
.days__values-wrap {
  margin-top: 24px;
}
.days__values-wrap-day {
  text-align: center;
  cursor: pointer;
}
.icon {
  width: 26px;
  height: 26px;
}
.inactive {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
