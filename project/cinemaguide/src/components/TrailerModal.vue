<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{ url: string }>();
const emit = defineEmits<{
  (e: "close"): void;
}>();

const embedUrl = computed(() => {
  if (!props.url) return "";

  let videoId = "";

  if (props.url.includes("youtube.com/watch?v=")) {
    videoId = props.url.split("v=")[1]?.split("&")[0] || "";
  } else if (props.url.includes("youtu.be/")) {
    videoId = props.url.split("youtu.be/")[1]?.split("?")[0] || "";
  } else if (props.url.includes("embed/")) {
    return props.url;
  } else {
    videoId = props.url;
  }

  if (!videoId) return "";

  return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;
});
</script>

<template>
  <teleport to="body">
    <div class="modal-overlay" @click="emit('close')">
      <div class="modal-wrapper">
        <div class="modal-content" @click.stop>
          <iframe
            :src="embedUrl"
            title="YouTube video player"
            frameborder="0"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen
          ></iframe>
          <button @click="emit('close')" class="close-btn">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10.5859 12L2.79297 4.20706L4.20718 2.79285L12.0001 10.5857L19.793 2.79285L21.2072 4.20706L13.4143 12L21.2072 19.7928L19.793 21.2071L12.0001 13.4142L4.20718 21.2071L2.79297 19.7928L10.5859 12Z"
                fill="black"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </teleport>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 20;
}
.modal-wrapper {
  width: 1104px;
  background-color: transparent;
  position: relative;
}
.modal-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  border-radius: 8px;
}
button {
  position: absolute;
  top: 0;
  right: 0;
}

iframe {
  width: 960px;
  height: 540px;
}

.close-btn svg {
  width: 24px;
  height: 24px;
}

@media(max-width: 375px) {
  iframe {
    width: 375px;
    height: 212px;
  }

  .close-btn {
    width: 32px;
    height: 32px;
    padding: 4px;
    top: 8px;
    right: 8px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  .close-btn svg {
    width: 18px;
    height: 18px;
  }
}
</style>
