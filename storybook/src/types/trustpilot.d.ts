interface Trustpilot {
  loadFromElement: (elements: Element) => void;
}

interface Window {
  Trustpilot?: Trustpilot;
}
