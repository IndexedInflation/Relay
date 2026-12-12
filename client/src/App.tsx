import { Suspense, lazy, useEffect, useState, type ReactNode } from 'react'
import { BrowserRouter, Routes, Route, Navigate, NavLink, Link, useLocation } from 'react-router-dom'
import { MutationCache, QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query'
import { House, Layers, Boxes, ChartPie, Sparkles, ChartNoAxesCombined, History, Plug, SlidersHorizontal, KeyRound, LogOut, MoreHorizontal, RefreshCw, Search, Settings, PanelLeft, Wrench } from 'lucide-react'
import './mac.css'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { AuthGate, ChangeCredentialsModal, type AuthStatus } from '@/components/auth-gate'
import { CommandPalette } from '@/components/command-palette'
import { openCommandPalette } from '@/components/command-palette-state'
import { ErrorBoundary } from '@/components/error-boundary'
import { SettingsDialog } from '@/components/settings-dialog'
import { UpdatesDialog } from '@/components/updates-dialog'
import { OPEN_UPDATES_EVENT } from '@/lib/updates'
import { Toaster } from '@/components/toaster'
import { UpdateReminder } from '@/components/update-reminder'
import { NewBuildPrompt } from '@/components/new-build-prompt'
import { I18nProvider, useI18n } from '@/i18n'
import { apiFetch, logout } from '@/lib/api'
import { toast } from '@/lib/toast'
import { ThemeProvider } from '@/theme'

// Route pages are code-split: each loads on first navigation instead of
// shipping in the entry chunk. Shell, navbar and auth gate stay eager.
const Relay = lazy(() => import('@/pages/Relay'))
const KeysPage = lazy(() => import('@/pages/KeysPage'))

const FallbackPage = lazy(() => import('@/pages/FallbackPage'))
const ModelDetailPage = lazy(() => import('@/pages/ModelDetailPage'))
const FusionPage = lazy(() => import('@/pages/FusionPage'))
const EmbeddingsPage = lazy(() => import('@/pages/EmbeddingsPage'))
const ImagePage = lazy(() => import('@/pages/ImagePage'))
const VideoPage = lazy(() => import('@/pages/VideoPage'))
const AudioPage = lazy(() => import('@/pages/AudioPage'))
const SearchPage = lazy(() => import('@/pages/SearchPage'))
const DecisionPage = lazy(() => import('@/pages/DecisionPage'))
const MediaDetailPage = lazy(() => import('@/pages/MediaDetailPage'))
const EmbeddingDetailPage = lazy(() => import('@/pages/EmbeddingDetailPage'))
const AnalyticsPage = lazy(() => import('@/pages/AnalyticsPage'))
const RequestHistory = lazy(() => import('@/pages/AnalyticsPage').then(module => ({ default: module.RequestHistory })))
const LogsPage = lazy(() => import('@/pages/LogsPage'))
const Compare = lazy(() => import('@/pages/Compare'))
const Updates = lazy(() => import('@/pages/Updates'))
const Tools = lazy(() => import('@/pages/Tools'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))
const AgentsPage = lazy(() => import('@/pages/AgentsPage'))

// Every failed mutation surfaces as an error toast, so no action fails
// silently. A page that already shows the failure inline can opt out with
// `meta: { silenceToast: true }` on the mutation.
const queryClient = new QueryClient({
  // staleTime dedupes the mount storm (#1047) and keeps page-to-page
  // navigation off the network: the Models page alone mounts ~13 queries,
  // several of them the same endpoint from different components, and
  // staleTime 0 refetched every one of them on every navigation and window
  // focus. Cached data renders immediately either way; this only decides
  // whether a background refetch follows. Thirty seconds is shorter than any
  // poller here (refetchInterval still fires on its own clock), and mutations
  // invalidate explicitly, so nothing user-visible goes stale.
  defaultOptions: { queries: { staleTime: 30_000 } },
  mutationCache: new MutationCache({
    onError: (error, _variables, _context, mutation) => {
      if (mutation.meta?.silenceToast) return
      toast.error(error instanceof Error ? error.message : String(error))
    },
  }),
})

const sections = [
  ['', [['/', 'Overview', House], ['/providers', 'Providers', Layers], ['/compare', 'Models', Boxes], ['/updates', 'Model updates', Sparkles], ['/limits', 'Combined limits', ChartPie]]],
  ['Activity', [['/analytics', 'Usage', ChartNoAxesCombined], ['/history', 'Request history', History]]],
  ['Setup', [['/connect','Connect an app',Plug], ['/keys','Accounts & keys', KeyRound], ['/models/chat','Routing', SlidersHorizontal], ['/tools','Advanced',Wrench]]]
] as const
const isMac = typeof navigator !== 'undefined' && /mac/i.test(navigator.platform)
function Brand() {
  return (
    <Link to="/" style={{ WebkitAppRegion: 'no-drag' } as React.CSSProperties} className="flex items-center gap-2 transition-opacity hover:opacity-70">
      <img src="/favicon.svg" width="28" alt="" />
      <span className="font-semibold tracking-tight text-lg">Relay</span>
    </Link>
  )
}

// True when the dashboard runs inside the desktop shell (Electron preload
// sets this). The navbar then doubles as the window title bar: draggable,
// padded for the macOS traffic lights, and without the web-only Sign out.
const isDesktopApp = typeof window !== 'undefined'
  && (window as Window & { __FREEAPI_DESKTOP__?: boolean }).__FREEAPI_DESKTOP__ === true

const desktopPlatform = typeof window !== 'undefined'
  ? (window as Window & { __FREEAPI_PLATFORM__?: string }).__FREEAPI_PLATFORM__
  : undefined

const isMacDesktop = isDesktopApp && (
  desktopPlatform ? desktopPlatform === 'darwin' : (typeof navigator !== 'undefined' && /Macintosh|Mac OS X/.test(navigator.userAgent))
)

// The preload's own early classList.add can be lost (it may run before this
// document exists), so the client claims the class itself at module load —
// before the first React paint — keeping html.desktop CSS (transparent body,
// glass backdrop on macOS) reliable.
if (isDesktopApp) {
  document.documentElement.classList.add('desktop')
  if (isMacDesktop) {
    document.documentElement.classList.add('desktop-mac')
  }
}

function AccountMenuItems({
  showLocalCredentials,
  settingsLabel,
  updatesLabel,
  signOutLabel,
  changeEmailLabel,
  changePasswordLabel,
  onOpenSettings,
  onOpenUpdates,
  onChangeEmail,
  onChangePassword,
}: {
  showLocalCredentials: boolean
  settingsLabel: string
  updatesLabel: string
  signOutLabel: string
  changeEmailLabel: string
  changePasswordLabel: string
  onOpenSettings: () => void
  onOpenUpdates: () => void
  onChangeEmail: () => void
  onChangePassword: () => void
}) {
  return (
    <>

      <DropdownMenuItem onClick={onOpenSettings}>
        <Settings />
        {settingsLabel}
      </DropdownMenuItem>
      <DropdownMenuItem onClick={onOpenUpdates}>
        <RefreshCw />
        {updatesLabel}
      </DropdownMenuItem>
      {/* Desktop signs in with a hidden local account, so it has no credentials
          to change and no session to end. */}
      {!isDesktopApp && (
        <>
          <DropdownMenuSeparator />
          {showLocalCredentials && (
            <>
              <DropdownMenuItem onClick={onChangeEmail}>
                <span className="flex size-4 items-center justify-center font-serif text-xs font-bold">@</span>
                {changeEmailLabel}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onChangePassword}>
                <KeyRound />
                {changePasswordLabel}
              </DropdownMenuItem>
            </>
          )}
          <DropdownMenuItem onClick={() => logout()}>
            <LogOut />
            {signOutLabel}
          </DropdownMenuItem>
        </>
      )}
    </>
  )
}

function Navbar() {
  const { t } = useI18n()
  const location = useLocation()
  const [collapsed, setCollapsed]=useState(()=>localStorage.getItem('relay-collapse')==='1')
  const [mobile,setMobile]=useState(false)
  const toggle=()=>{
    if(window.matchMedia('(max-width: 960px)').matches) setMobile(v=>!v)
    else setCollapsed(v=>!v)
  }
  useEffect(()=>{localStorage.setItem('relay-collapse',collapsed?'1':'0')},[collapsed])
  useEffect(()=>{setMobile(false);window.scrollTo(0,0)},[location.pathname,location.search])
  useEffect(()=>{
    const key=(e:KeyboardEvent)=>{
      if(e.key==='Escape')setMobile(false)
      if((e.metaKey||e.ctrlKey)&&e.key==='/'){e.preventDefault();toggle()}
    }
    const mq=window.matchMedia('(max-width: 960px)')
    const reset=()=>setMobile(false)
    mq.addEventListener('change',reset)
    window.addEventListener('keydown',key)
    return ()=>{window.removeEventListener('keydown',key);mq.removeEventListener('change',reset)}
  },[])
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [updatesOpen, setUpdatesOpen] = useState(false)
  // The update pill lives outside the navbar; it asks for this dialog by event.
  useEffect(() => {
    const open = () => setUpdatesOpen(true)
    window.addEventListener(OPEN_UPDATES_EVENT, open)
    return () => window.removeEventListener(OPEN_UPDATES_EVENT, open)
  }, [])
  const [credentialsMode, setCredentialsMode] = useState<'password' | 'email' | null>(null)
  const { data: authStatus } = useQuery<AuthStatus>({
    queryKey: ['auth-status'],
    queryFn: () => apiFetch('/api/auth/status'),
    staleTime: 30_000,
  })
  const showLocalCredentials = authStatus?.hasLocalPassword !== false

  return (
    <>
      <div className={'mac-nav'+(collapsed?' collapsed':'')+(mobile?' expanded':'')}>
        <header className="mac-bar">
          <button className="mac-icon" title="Toggle sidebar (⌘/)" aria-label="Toggle sidebar" onClick={toggle}><PanelLeft/></button>
          <Brand/>
          <button className="mac-search" onClick={openCommandPalette} aria-label={t('palette.title')}><Search/><span>Search Relay</span><kbd>{isMac?'⌘K':'Ctrl K'}</kbd></button>
          <DropdownMenu>
            <DropdownMenuTrigger className="mac-icon" aria-label={t('nav.openMenu')}><MoreHorizontal/></DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52">
              <AccountMenuItems showLocalCredentials={showLocalCredentials} settingsLabel={t('nav.settings')} updatesLabel={t('settings.checkForUpdates')} signOutLabel={t('nav.signOut')} changeEmailLabel={t('auth.changeEmail')} changePasswordLabel={t('auth.changePassword')} onOpenSettings={()=>setSettingsOpen(true)} onOpenUpdates={()=>setUpdatesOpen(true)} onChangeEmail={()=>setCredentialsMode('email')} onChangePassword={()=>setCredentialsMode('password')}/>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>
        {mobile && <button className="mac-scrim" aria-label="Dismiss sidebar" onClick={()=>setMobile(false)}/>}
        <aside className="mac-side">
          <nav aria-label="Main">
          {sections.map(([label,items])=><section key={label}>
            {label&&<h2>{label}</h2>}
            {items.map(([url,title,Icon])=><NavLink key={url} to={url} onClick={()=>setMobile(false)}><Icon/>{title}</NavLink>)}
          </section>)}
          </nav>
          <button onClick={()=>{setMobile(false);setSettingsOpen(true)}}><Settings/>{t('nav.settings')}</button>
        </aside>
      </div>
      <SettingsDialog open={settingsOpen} onOpenChange={setSettingsOpen} />
      <UpdatesDialog open={updatesOpen} onOpenChange={setUpdatesOpen} />
      {credentialsMode && (
        <ChangeCredentialsModal mode={credentialsMode} onClose={() => setCredentialsMode(null)} />
      )}
    </>
  )
}

// Neutral placeholder while a lazily loaded route chunk arrives.
function RouteFallback() {
  const { t } = useI18n()
  return <div className="min-h-[40vh]" role="status" aria-busy="true" aria-label={t('common.loading')} />
}

// Keyed by pathname so navigating away from a crashed page resets the boundary.
function PageBoundary({ children }: { children: ReactNode }) {
  const location = useLocation()
  return <ErrorBoundary key={location.pathname}>{children}</ErrorBoundary>
}

function PageContainer({ children }: { children: ReactNode }) {
  return <main className="mac-main">{children}</main>
}

function AppShell({ children }: { children: ReactNode }) {
  return <div className="mac-shell">{children}</div>
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <I18nProvider>
          <BrowserRouter basename={import.meta.env.BASE_URL}>
            <AuthGate>
              <AppShell>
                <Navbar />
                <PageContainer>
                  <PageBoundary>
                    <Suspense fallback={<RouteFallback />}>
                    <Routes>
                      <Route path="/" element={<Relay />} />
                      <Route path="/models" element={<Navigate to="/models/chat" replace />} />
                      <Route path="/models/chat" element={<FallbackPage />} />
                      <Route path="/models/chat/:id" element={<ModelDetailPage />} />
                      <Route path="/models/fusion" element={<FusionPage />} />
                      <Route path="/models/embeddings" element={<EmbeddingsPage />} />
                      <Route path="/models/embeddings/:id" element={<EmbeddingDetailPage />} />
                      <Route path="/models/image" element={<ImagePage />} />
                      <Route path="/models/image/:id" element={<MediaDetailPage modality="image" />} />
                      <Route path="/models/video" element={<VideoPage />} />
                      <Route path="/models/video/:id" element={<MediaDetailPage modality="video" />} />
                      <Route path="/models/audio" element={<AudioPage />} />
                      <Route path="/models/audio/:id" element={<MediaDetailPage modality="audio" />} />
                      <Route path="/models/transcription/:id" element={<MediaDetailPage modality="transcription" />} />
                      <Route path="/models/search" element={<SearchPage />} />
                      <Route path="/models/decision" element={<DecisionPage />} />
                      <Route path="/connect" element={<Relay page="connect"/>} />
                      <Route path="/providers" element={<Relay page="providers" />} />
                      <Route path="/limits" element={<Relay page="limits" />} />
                      <Route path="/playground" element={<Navigate to="/" replace />} />
                      <Route path="/keys" element={<KeysPage />} />
                      <Route path="/agents" element={<AgentsPage />} />
                      <Route path="/fallback" element={<Navigate to="/models/chat" replace />} />
                      <Route path="/analytics" element={<AnalyticsPage />} />
                      <Route path="/history" element={<RequestHistory />} />
                      <Route path="/logs" element={<LogsPage />} />
                      <Route path="/compare" element={<Compare />} />
                      <Route path="/updates" element={<Updates />} />
                      <Route path="/tools" element={<Tools />} />
                      <Route path="/premium" element={<Navigate to="/" replace />} />
                      <Route path="/test" element={<Navigate to="/" replace />} />
                      <Route path="/health" element={<Navigate to="/keys" replace />} />
                      <Route path="*" element={<NotFoundPage />} />
                    </Routes>
                    </Suspense>
                  </PageBoundary>
                </PageContainer>
                <Toaster />
                <CommandPalette />
                <UpdateReminder />
                <NewBuildPrompt />
              </AppShell>
            </AuthGate>
          </BrowserRouter>
        </I18nProvider>
      </ThemeProvider>
    </QueryClientProvider>
  )
}

export default App
