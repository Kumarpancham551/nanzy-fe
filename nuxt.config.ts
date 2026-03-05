import { defineNuxtConfig } from 'nuxt/config'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: false },
  ssr: true,
  nitro: {
    preset: process.env.NITRO_PRESET || 'node-server',
  },
  runtimeConfig: {
    public: {
      apiUrl: process.env.NUXT_PUBLIC_API_URL,
      stripePublishableKey: process.env.NUXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,
      openaiApiKey: process.env.NUXT_PUBLIC_OPENAI_API_KEY,
      jwtSecret: process.env.JWT_TOKEN_SECRET,
      firebaseConfig: {
        apiKey: process.env.NUXT_PUBLIC_FIREBASE_API_KEY,
        authDomain: process.env.NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
        projectId: process.env.NUXT_PUBLIC_FIREBASE_PROJECT_ID,
        storageBucket: process.env.NUXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
        messagingSenderId: process.env.NUXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
        appId: process.env.NUXT_PUBLIC_FIREBASE_APP_ID,
      },
    },
  },
  modules: ['maz-ui/nuxt'],
  mazUi: {
    defaultMazIconPath: '/icons',
  },
  plugins: [
    {
      src: '~/plugins/jquery',
      mode: 'client',
    },
    {
      src: '~/plugins/gsap.client.js',
      mode: 'client',
    },
    // {
    //   src: "~/plugins/auth",
    //   mode: "client",
    // },
    {
      src: '~/plugins/axios.js',
      mode: 'client',
    },
    {
      src: '~/plugins/initAuth.js',
      mode: 'client',
    },
    {
      src: '~/plugins/firebase.js',
      mode: 'client',
    },
    {
      src: '~/plugins/vuelidate.js',
      mode: 'client',
    },
  ],
  app: {
    // pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      title: 'Nenzy.ai - AI Interviewer & Job Search Platform',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1.0' },
        {
          name: 'keywords',
          content:
            'AI interviewer, Job search platform, Smart hiring, AI hiring, Online job portal, AI job matching, Digital interviews, Resume-free hiring, Talent marketplace, Instant job interviews',
        },
        {
          name: 'description',
          content:
            'Nenzy.ai is an AI-powered platform for smart hiring and job search. Conduct live interviews, find top candidates, and explore job opportunities easily.',
        },
        // Open Graph
        { property: 'og:title', content: 'Nenzy.ai — AI Interviewer & Job Marketplace' },
        { property: 'og:description', content: 'Instant Interview. Instant Result. Instant Job.' },
        { property: 'og:image', content: 'nenzy-social-banner.png' },
        { property: 'og:url', content: 'https://www.nenzy.ai' },
        { property: 'og:type', content: 'website' },
        // Twitter
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'Nenzy.ai — AI Interviewer & Job Marketplace' },
        { name: 'twitter:description', content: 'Instant Interview. Instant Result. Instant Job.' },
        { name: 'twitter:image', content: '/nenzy-social-banner.png' }
      ],
      link: [
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
        { rel: 'shortcut icon', href: '/favicon.ico', type: 'image/x-icon' }
      ],
      script: [
        {
          type: 'application/ld+json',
          children: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'NenzyAI Inc',
            url: 'https://www.nenzy.ai',
            logo: '/logo.png',
            description:
              'Nenzy.ai is an AI-powered interviewer and job marketplace designed to make hiring easy and fast. It conducts live interviews, evaluates candidates, and provides detailed feedback. Verified candidates are showcased in a talent marketplace where companies can quickly find and hire the best fit—no resume screening needed. Job seekers build smart profiles based on their interview results, eliminating the need to apply repeatedly. Nenzy.ai connects top talent with companies worldwide, making hiring smarter and more efficient.',
            foundingDate: '2023-12-17',
            founder: {
              '@type': 'Person',
              name: 'Arvind Patel',
              alternateName: 'Aryaa Patel'
            },
            contactPoint: {
              '@type': 'ContactPoint',
              email: 'hello@nenzy.ai',
              contactType: 'Customer Support'
            },
            sameAs: [
              'https://www.linkedin.com/company/nenzy-ai',
              'https://www.instagram.com/nenzy.ai/',
              'https://www.facebook.com/profile.php?id=61554610506177',
              'https://medium.com/@nenzyy.ai',
              'https://www.youtube.com/@Nenzy-ai'
            ]
          })
        },
        {
          src: 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js',
        },
        {
          src: 'https://www.googletagmanager.com/gtag/js?id=AW-16709559482',
          async: true,
        },
        {
          innerHTML: `window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date()
          );  
          gtag('config', 'AW-16709559482'); `,
          type: 'text/javascript',
        },
      ],
    },
  },
  css: [
    '~/public/css/bootstrap.min.css',
    '~/public/css/main.scss',
    '~/public/css/pages.scss',
    '~/public/css/responsive.scss',
  ],
  routeRules: {
    '/dashboard/**': { swr: 60 },
  },
})
