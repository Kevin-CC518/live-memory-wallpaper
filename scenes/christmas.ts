import { FOLIAGE } from '../constants';
import { createChaosPositions, createRandomFactors } from './shared';
import type { SceneBuildContext, SceneDefinition, SceneShape } from './types';

function buildShape({ count }: SceneBuildContext): SceneShape {
  const chaosPositions = createChaosPositions(count);
  const targetPositions = new Float32Array(count * 3);
  const randoms = createRandomFactors(count);

  const { HEIGHT, MAX_RADIUS } = FOLIAGE;

  for (let i = 0; i < count; i++) {
    const heightNorm = 1 - Math.cbrt(1 - Math.random());
    const y = heightNorm * HEIGHT;
    const currentRadius = MAX_RADIUS * (1 - heightNorm) * Math.sqrt(Math.random());
    const angle = Math.random() * Math.PI * 2;

    targetPositions[i * 3] = Math.cos(angle) * currentRadius;
    targetPositions[i * 3 + 1] = y;
    targetPositions[i * 3 + 2] = Math.sin(angle) * currentRadius;
  }

  return { chaosPositions, targetPositions, randoms };
}

export const christmasScene: SceneDefinition = {
  id: 'christmas',
  name: '圣诞树',
  category: 'festival',
  buildShape,
};
