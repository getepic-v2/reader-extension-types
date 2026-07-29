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
    /**
     * Notify the host that the user has actually entered the experience
     * (assets ready, first screen visible — not at the top of activate()).
     * Drives the host's "book opened" reporting. Call exactly once; repeated
     * calls are de-duplicated by the host.
     *
     * `data` values must be number | string | boolean (booleans become 1/0);
     * nested objects/arrays are dropped.
     */
    start(data?: object): void
    /**
     * Notify the host that the user entered a new "page" (level / scene /
     * screen — the unit is yours, but the same page must always use the same
     * index). Call on entering; the host computes the previous page's dwell
     * time. The first screen counts: call pageChange(0) right after start().
     * Repeated calls with the same index are no-ops; the final page's dwell
     * is flushed automatically by the host on exit.
     *
     * `data` constraints are the same as start().
     */
    pageChange(pageIndex: number, data?: object): void
    checkpoint(name: string, data?: object): void
    /**
     * Notify the host that the user finished the whole experience (not
     * intermediate chapters — that's checkpoint()). Drives the host's
     * "book finished" reporting. Call exactly once; repeated calls are
     * de-duplicated by the host.
     *
     * `data` constraints are the same as start().
     */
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
