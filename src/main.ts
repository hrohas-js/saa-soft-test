import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import App from './App.vue'
import { useAccountsStore } from './store/accounts'

const app = createApp(App)
const pinia = createPinia()
app.use(pinia)
app.use(ElementPlus)

useAccountsStore().init()
app.mount('#app')
