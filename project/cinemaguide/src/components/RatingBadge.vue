<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{
  rating: number;
  size?: "small" | "medium";
}>();

const displayRating = computed(() => {
  return props.rating?.toFixed(1) ?? "-";
});

const bgColor = computed(() => {
  const rating = props.rating ?? 0;
  if (rating < 5) return "#c82020";
  if (rating < 7) return "#777";
  if (rating < 8) return "#308e21";
  return "#a59400";
});

const badgeClass = computed(() => {
  const size = props.size || "medium";
  return `rating-badge rating-badge--${size}`;
});
</script>

<template>
  <span :class="badgeClass" :style="{ backgroundColor: bgColor }">
    <svg viewBox="0 0 16 15" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M7.60847 11.84L2.90617 14.4721L3.95639 9.1866L0 5.52787L5.35136 4.89337L7.60847 0L9.86554 4.89337L15.2169 5.52787L11.2605 9.1866L12.3107 14.4721L7.60847 11.84Z"
        fill="white"
      />
    </svg>
    {{ displayRating }}
  </span>
</template>

<style scoped>
.rating-badge {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border-radius: 16px;
  font-weight: 700;
  font-size: 18px;
  line-height: 133%;
  color: #fff;
  white-space: nowrap;
}

.rating-badge--small {
  font-size: 12px;
  line-height: 133%;
  padding: 2px 8px;
}

.rating-badge--small svg {
  width: 10px;
  height: 10px;
}

.rating-badge--medium {
  font-size: 18px;
  padding: 4px 12px;
}

.rating-badge--medium svg {
  width: 16px;
  height: 16px;
}

.icon-star {
  flex-shrink: 0;
}
</style>