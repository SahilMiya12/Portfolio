import { createContext } from 'react';

export const AnimationContext = createContext({
  animationsEnabled: true,
  toggleAnimations: () => {},
  isReduced: false,
});
