/// <reference types="vite/client" />

declare module '*.ogg' {
  const src: string;
  export default src;
}

declare module '*.mp3' {
  const src: string;
  export default src;
}

interface ImportMetaEnv {
  readonly VITE_BUILD_HASH?: string;
  /** Unset, true, or 1 starts local analytics on. false or 0 forces the fresh default off. */
  readonly VITE_ANALYTICS_DEFAULT_ON?: string;
}
