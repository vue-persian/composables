import { ref, computed, watch, onMounted } from 'vue';
import type { Direction } from '../utils/types';

function useDirection(initialDirection: Direction = 'rtl') {
  const direction = ref<Direction>(initialDirection);

  const setDirection = (newDirection: Direction) => {
    direction.value = newDirection;
  };

  const toggleDirection = () => {
    direction.value = direction.value === 'rtl' ? 'ltr' : 'rtl';
  };

  const isRtl = computed(() => direction.value === 'rtl');

  onMounted(() => {
    document.documentElement.dir = direction.value;
  });

  watch(direction, (newDirection) => {
    document.documentElement.dir = newDirection;
  });

  return {
    direction,
    setDirection,
    toggleDirection,
    isRtl
  };
}

export { useDirection };
