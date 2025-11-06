import { onMounted, ref, watch } from "vue"

interface IDay {
  	inactive: boolean,
  	value: number,
  	content: string
}

export const useCalendar = (initialDate: string) => {
	const currentMonthIndex = ref<number>(initialDate ? (initialDate.split('-')[1] as unknown as number - 1) : new Date().getMonth())
	const currentYear = ref<number>(initialDate ? initialDate.split('-')[0] as unknown as number : new Date().getFullYear())
	const currentDay = ref<number>(initialDate ? initialDate.split('-')[2] as unknown as number : new Date(currentYear.value, currentMonthIndex.value, 1).getDay())
	const pickedDate = ref(`${currentDay.value}.${currentMonthIndex.value + 1}.${currentYear.value}`)
	const days = ref<IDay[]>([])

	onMounted(() => {
  		renderCalendarData()
	})

	watch([currentMonthIndex, currentYear], () => {
  		renderCalendarData()
		pickedDate.value = ''
	})

	function renderCalendarData() {
		// Текущий день
  		const start = new Date(currentYear.value, currentMonthIndex.value, 1).getDay()
  		// Последний день месяца
  		const endDate = new Date(currentYear.value, currentMonthIndex.value + 1, 0).getDate()
  		// Последний день в неактивных числах
  		const end = new Date(currentYear.value, currentMonthIndex.value, endDate).getDay()
  		// Дата
  		const endDatePrev = new Date(currentYear.value, currentMonthIndex.value, 0).getDate()
		// Снапшот для инициализации календарных дней
		const currentDaysOptions: IDay[] = []

  		for (let i = start - 1; i > 0; i--) {
    		currentDaysOptions.push({
      			inactive: true,
      			content: String(endDatePrev - i + 1),
      			value: endDatePrev - i + 1
    		})
  		}

  		for (let i = 1; i <= endDate; i++) {
    		currentDaysOptions.push({
    		  inactive: false,
    		  content: String(i),
    		  value: i
    		})
  		}

  		for (let i = end; i < 7; i++) {
    		currentDaysOptions.push({
    		  	inactive: true,
    		  	content: String(i - end + 1),
      			value: i - end + 1
    		})
  		}

  		days.value = currentDaysOptions
	}

	const onIncrementMonthIndex = () => {
  		currentMonthIndex.value++
  		if (currentMonthIndex.value === 12) {
    		currentYear.value++
    		currentMonthIndex.value = 0
  		}
	}

	const onDecrementMonthIndex = () => {
  		currentMonthIndex.value--
  		if (currentMonthIndex.value === -1) {
    		currentYear.value--
    		currentMonthIndex.value = 11
  		}
	}

	const onPickDate = (e: Event) => {
		const target = e.target as HTMLElement
  		const day = Number(target.innerText)
  		const inactive = target.getAttribute('data-inactive')
  		if (inactive) return
  		pickedDate.value = `${day < 10 ? 0 : ''}${day}.${currentMonthIndex.value < 10 ? 0 : ''}${currentMonthIndex.value + 1}.${currentYear.value}`
	}

	return {
		onIncrementMonthIndex,
		onDecrementMonthIndex,
		onPickDate,
		days,
		pickedDate,
		currentMonthIndex,
		currentYear
	}
}