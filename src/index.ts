// --- Book Data (common fields returned by context.data.getBookData()) ---

export interface BookData {
  id: number
  title: string
  type: number // 1=Standard, 2=Audiobook, 3=Article, 4=Video
  author?: string
  numPages?: number
  aspectRatio?: number
  labData?: string
  coverColorR?: number
  coverColorG?: number
  coverColorB?: number
  language?: number
  bookDescription?: string
  [key: string]: unknown
}

// --- Word Timing Data ---

export interface WordBBox {
  x1: number
  y1: number
  x2: number
  y2: number
  width: number
  height: number
}

export interface WordTimingEntry {
  text: string
  index: number
  time: number
  duration: number
  bbox: WordBBox
  coords: [number, number, number, number]
  th_index: number
  parsed: boolean
  merged: boolean
}

export interface WordTimingData {
  word_data: WordTimingEntry[]
  word_errors?: unknown
  doc_errors?: unknown
  char_errors?: unknown
}

// --- Page Change Event ---

export type PageChangeSource = 'arrow' | 'slider' | 'rtm' | 'programmatic'

export interface PageChangePayload {
  pageIndex: number
  source: PageChangeSource
  direction: 1 | -1 | 0
}

// --- Delegation API ---

export type DelegationId = 'rtm-playback'

export interface RtmPlaybackState {
  playing: boolean
}

export interface DelegationConfig<S extends object = Record<string, unknown>> {
  state: S
  onToggle: () => void
}

export interface DelegationRegistration<S extends object = Record<string, unknown>> {
  release: () => void
  setState: (newState: Partial<S>) => void
}

// --- Global State (data persistence) ---

export interface ExtensionGlobalState {
  save(data: object): Promise<void>
  load(): Promise<object | null>
}

// --- User info ---

export interface ExtensionUser {
  isParent(): boolean
}

// --- Extension Context API ---

export interface ExtensionContext {
  version: string
  analytics: {
    log(event: string, params?: Record<string, unknown>): void
  }
  slots: {
    get(slotId: string): ShadowRoot
  }
  data: {
    getBookId(): number | undefined
    getBookData(): BookData
    getBookCoverUrl(): string
    getCurrentPage(): number
    getLabsData(): unknown
    getFlipBookRect(): { x: number; y: number; width: number; height: number } | null
    getDrawerRect(): { width: number; height: number } | null
    getPageAudioUrl(pageIndex: number): string
    getWordTimingData(pageIndex: number): Promise<WordTimingData | null>
    getRtmVolume(): number
    getRtmSpeed(): number
    getRtmHighlight(): boolean
    getRtmPlaying(): boolean
  }
  commands: {
    execute(command: string, payload?: unknown): void
  }
  events: {
    on(eventName: string, callback: (payload?: unknown) => void): () => void
  }
  delegations: {
    takeOver<S extends object = Record<string, unknown>>(id: DelegationId, config: DelegationConfig<S>): DelegationRegistration<S>
  }
  globalState: ExtensionGlobalState
  user: ExtensionUser
}

// --- Extension Interface ---

export interface Extension {
  activate(
    context: ExtensionContext,
  ): void | (() => void) | { deactivate?: () => void }
}

// --- Interactive Book Extension Types ---

export {
  InteractiveBookData,
  InteractiveBookContext,
  InteractiveExtension,
} from './interactive'
