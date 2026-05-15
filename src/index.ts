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
    getCurrentPage(): number
    getLabsData(): unknown
    getFlipBookRect(): { x: number; y: number; width: number; height: number } | null
  }
  commands: {
    execute(command: string, payload?: unknown): void
  }
  events: {
    on(eventName: string, callback: (payload?: unknown) => void): () => void
  }
}

// --- Extension Interface ---

export interface Extension {
  activate(
    context: ExtensionContext,
  ): void | (() => void) | { deactivate?: () => void }
}
