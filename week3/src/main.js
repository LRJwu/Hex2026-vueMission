// import 'bootstrap/dist/css/bootstrap.min.css'//暫時先用預設bootstrap樣式，之後再改成自訂義樣式
import './assets/scss/main.scss';//套用hex樣板
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

import { createApp } from 'vue'
import App from './App.vue'

createApp(App).mount('#app')
