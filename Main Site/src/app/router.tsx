import type { ComponentType } from 'react'
import { createBrowserRouter } from 'react-router'
import { RootError } from '@/pages/RootError'
import { RootLayout } from './RootLayout'

type PageModule = { default: ComponentType }

/** Route-level code splitting: each page is its own chunk. */
const page = (load: () => Promise<PageModule>) => async () => {
  const mod = await load()
  return { Component: mod.default }
}

function BlankFallback() {
  return <div className="min-h-svh bg-canvas" aria-hidden="true" />
}

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    HydrateFallback: BlankFallback,
    ErrorBoundary: RootError,
    children: [
      { index: true, lazy: page(() => import('@/pages/Home/HomePage')) },
      { path: 'science', lazy: page(() => import('@/pages/Science/SciencePage')) },
      {
        path: 'therapeutic-areas',
        lazy: page(() => import('@/pages/TherapeuticAreas/AreasIndexPage')),
      },
      {
        path: 'therapeutic-areas/cosmetic',
        lazy: page(() => import('@/pages/TherapeuticAreas/CosmeticAreasPage')),
      },
      {
        path: 'therapeutic-areas/cosmetic/:slug',
        lazy: page(() => import('@/pages/TherapeuticAreas/CosmeticDetailPage')),
      },
      {
        path: 'therapeutic-areas/pharmaceutical',
        lazy: page(() => import('@/pages/TherapeuticAreas/PharmaAreasPage')),
      },
      {
        path: 'therapeutic-areas/:slug',
        lazy: page(() => import('@/pages/TherapeuticAreas/AreaDetailPage')),
      },
      { path: 'pipeline', lazy: page(() => import('@/pages/Pipeline/PipelinePage')) },
      {
        path: 'pipeline/cosmetic',
        lazy: page(() => import('@/pages/Pipeline/CosmeticPipelinePage')),
      },
      { path: 'about', lazy: page(() => import('@/pages/About/AboutPage')) },
      {
        path: 'responsibility',
        lazy: page(() => import('@/pages/Responsibility/ResponsibilityPage')),
      },
      { path: 'careers', lazy: page(() => import('@/pages/Careers/CareersPage')) },
      { path: 'careers/:slug', lazy: page(() => import('@/pages/Careers/JobDetailPage')) },
      { path: 'news', lazy: page(() => import('@/pages/News/NewsPage')) },
      { path: 'news/:slug', lazy: page(() => import('@/pages/News/ArticlePage')) },
      { path: 'patients', lazy: page(() => import('@/pages/Patients/PatientsPage')) },
      { path: 'partner', lazy: page(() => import('@/pages/Partner/PartnerPage')) },
      { path: 'contact', lazy: page(() => import('@/pages/Contact/ContactPage')) },
      { path: 'hcp', lazy: page(() => import('@/pages/Hcp/HcpPage')) },
      { path: 'privacy', lazy: page(() => import('@/pages/Legal/PrivacyPage')) },
      { path: 'terms', lazy: page(() => import('@/pages/Legal/TermsPage')) },
      { path: 'cookies', lazy: page(() => import('@/pages/Legal/CookiesPage')) },
      { path: 'accessibility', lazy: page(() => import('@/pages/Legal/AccessibilityPage')) },
      { path: '*', lazy: page(() => import('@/pages/NotFound/NotFoundPage')) },
    ],
  },
])
