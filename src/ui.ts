import type { Bridge } from './connect'
export type Preference = { follow: boolean; target: string }
export type Props = {
  bridge: Bridge
  preferences: Preference
  save: (patch: Partial<Preference>) => Promise<void>
  demo?: boolean
}
export const LANG_LABEL =
  'The last target you choose becomes your default language. Pack availability varies by device and language pair.'
