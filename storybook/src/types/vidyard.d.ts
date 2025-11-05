interface VidyardV4 {
  api: {
    renderDOMPlayers: () => void;
  };
}

interface Window {
  VidyardV4?: VidyardV4;
} 