// --- Interactive Book Extension Types ---

export interface InteractiveBookData {
  id: number
  title?: string
  type: number // 6=Interactive
  author?: string
  labData?: string
  [key: string]: unknown
}

// --- Interactive Book Context API ---

export interface InteractiveBookContext {
  version: string
  config: {
    assetBaseUrl: string
  }
  slots: {
    get(slotId: 'interactive-stage'): ShadowRoot
  }
  data: {
    getBookId(): number | undefined
    getBookData(): InteractiveBookData
    getLabsData(): string | null
  }
  progress: {
    save(data: object): Promise<void>
    load(): Promise<object | null>
    checkpoint(name: string, data?: object): void
    complete(data?: object): void
  }
  commands: {
    close(): void
  }
  events: {
    on(eventName: string, callback: (payload?: unknown) => void): () => void
  }
  analytics: {
    log(event: string, params?: Record<string, unknown>): void
  }
}

// --- Interactive Extension Interface ---

export interface InteractiveExtension {
  activate(
    context: InteractiveBookContext,
  ): void | (() => void) | Promise<void | (() => void)>
}
