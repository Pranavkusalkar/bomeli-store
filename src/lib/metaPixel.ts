export type MetaPixelParams = Record<string, string | number | boolean | Array<unknown> | undefined>;

declare global {
  interface Window {
    fbq?: ((...args: unknown[]) => void) & { callMethod?: (...args: unknown[]) => void; queue?: unknown[]; loaded?: boolean; version?: string; push?: (...args: unknown[]) => void };
    _fbq?: Window["fbq"];
  }
}

export function trackMetaEvent(eventName: string, params?: MetaPixelParams) {
  if (typeof window === "undefined" || !window.fbq) return;
  window.fbq("track", eventName, params ?? {});
}

export function trackMetaCustomEvent(eventName: string, params?: MetaPixelParams) {
  if (typeof window === "undefined" || !window.fbq) return;
  window.fbq("trackCustom", eventName, params ?? {});
}
