import { viteBundler } from '@vuepress/bundler-vite'
import { defaultTheme } from '@vuepress/theme-default'
import { defineUserConfig } from 'vuepress'

export default defineUserConfig({
  lang: 'en-US',
  title: 'Yakboon Portfolio',
  description: 'UX/UI Designer Portfolio',
  base: '/',
  
  bundler: viteBundler(),
  
  head: [
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap', rel: 'stylesheet' }],
  ],

  theme: defaultTheme({
    navbar: [
      { text: 'Home', link: '/' },
      { text: 'About', link: '/#about' },
      { text: 'Projects', link: '/#projects' },
      { text: 'Resume', link: '/#resume' },
    ],
    
    logo: null,
    contributors: false,
    lastUpdated: false,
    
    themePlugins: {
      backToTop: false,
    },
  }),
})