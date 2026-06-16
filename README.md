# @getepic-v2/reader-extension-types

TypeScript type definitions for the Epic Reader Extension API.

## Installation

Add a `.npmrc` file to your project root:

```
@getepic-v2:registry=https://npm.pkg.github.com
```

Then install:

```bash
npm install -D @getepic-v2/reader-extension-types
```

## Usage

```typescript
import type { ExtensionContext, Extension } from '@getepic-v2/reader-extension-types'

const extension: Extension = {
  activate(context: ExtensionContext) {
    const root = context.slots.get('reading-area')
    const page = context.data.getCurrentPage()
    const labsData = context.data.getLabsData()
    // ...
    return () => { /* cleanup */ }
  }
}
```

## Available Types

| Type | Description |
|------|-------------|
| `ExtensionContext` | The context object passed to `activate()` |
| `Extension` | Extension interface with `activate()` method |
| `BookData` | Book metadata returned by `context.data.getBookData()` |
| `PageChangePayload` | Payload of the `pageChange` event (`pageIndex`, `source`, `direction`) |
| `PageChangeSource` | Union type for page turn source: `'arrow' \| 'slider' \| 'rtm' \| 'programmatic'` |
| `WordTimingData` | Word timing data returned by `context.data.getWordTimingData()` |
| `DelegationRegistration` | Return value of `context.delegations.takeOver()` |
| `RtmPlaybackState` | State object for the RTM playback delegation |
