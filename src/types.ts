export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  category: 'core' | 'style' | 'tooling';
}

export interface AppState {
  count: number;
  userName: string;
  isLiked: boolean;
  themePreference: 'light' | 'dark' | 'system';
  activeFilter: string;
}
