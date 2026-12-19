import { useContext } from 'react';
import { AnimationContext } from '../context/animationContextValue';

export const useAnimationSettings = () => useContext(AnimationContext);
