declare namespace JSX {
  interface IntrinsicElements {
    "dojah-button": any;
  }
}

// ✅ Extend window to include Dojah
interface Window {
  Dojah?: {
    start: (options: { widgetId: string }) => void;
  };
}