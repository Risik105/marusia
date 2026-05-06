<script setup lang="ts">
import { ref } from "vue";
import TrailerModal from "./TrailerModal.vue";

const props = defineProps<{
  trailerUrl?: string;
  buttonText?: string;
}>();

const showModal = ref(false);

const effectiveText = props.buttonText || "Трейлер";

function openTrailer() {
  if (props.trailerUrl) {
    showModal.value = true;
  }
}
</script>

<template>
  <div class="trailer-wrapper">
    <button
      class="trailer-btn blue-btn"
      @click="openTrailer"
      :disabled="!props.trailerUrl"
      :class="{ 'no-trailer': !props.trailerUrl }"
    >
      {{ effectiveText }}
    </button>

    <TrailerModal
      v-if="showModal"
      :url="props.trailerUrl || ''"
      @close="showModal = false"
    />
  </div>
</template>

<style scoped>
.trailer-btn {
  width: 100%;
  height: 100%;
  padding: 16px 48px;
}

.no-trailer {
  background: #555;
  cursor: not-allowed;
  opacity: 0.7;
}
</style>