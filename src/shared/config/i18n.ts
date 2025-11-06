import { createI18n } from 'vue-i18n'
import en from '../../../public/locales/en.json'
import ru from '../../../public/locales/ru.json'

const messages = { en, ru }

const i18n = createI18n({
  legacy: false,
  locale: 'ru',
  fallbackLocale: 'en',
  messages
})

export default i18n