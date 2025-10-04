import { defineClientConfig } from 'vuepress/client'
import Hero from './components/Hero.vue'
import About from './components/About.vue'
import Projects from './components/Projects.vue'
import Resume from './components/Resume.vue'

export default defineClientConfig({
  enhance({ app }) {
    app.component('Hero', Hero)
    app.component('About', About)
    app.component('Projects', Projects)
    app.component('Resume', Resume)
  },
})