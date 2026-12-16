<script setup>
const baseUrl = import.meta.env.BASE_URL

defineProps({
  image: {
    type: String,
    required: true,
  },
  compact: {
    type: Boolean,
    default: false,
  },
  position: {
    type: String,
    default: 'right center',
  },
})
</script>

<template>
  <header class="page-banner" :class="{ 'is-compact': compact }">
    <img
      class="page-banner-bg"
      :src="`${baseUrl}${image}`"
      alt=""
      aria-hidden="true"
      width="1600"
      height="540"
      :style="{ objectPosition: position }"
      fetchpriority="high"
      decoding="async"
    />
    <div class="page-banner-scrim" aria-hidden="true"></div>
    <div class="page-banner-shell">
      <div class="page-banner-content">
        <slot />
      </div>
    </div>
  </header>
</template>

<style scoped>
.page-banner {
  --banner-heading: #18332f;
  --banner-kicker: #7a1737;
  --banner-copy: #2c3f3b;
  --banner-muted: rgba(24, 51, 47, 0.68);
  --banner-accent: #7a1737;
  --banner-chip-bg: rgba(255, 255, 255, 0.72);
  --banner-chip-border: rgba(24, 51, 47, 0.2);

  position: relative;
  overflow: hidden;
  padding: 4.4rem 0 4.2rem;
  border-bottom: 1px solid var(--color-border);
  color: var(--banner-heading);
  background: #e6dfd2;
}

:root[data-theme="dark"] .page-banner {
  --banner-heading: #f3efe9;
  --banner-kicker: #e8a4b7;
  --banner-copy: rgba(243, 239, 233, 0.84);
  --banner-muted: rgba(243, 239, 233, 0.68);
  --banner-accent: #e4bd83;
  --banner-chip-bg: rgba(255, 255, 255, 0.08);
  --banner-chip-border: rgba(255, 255, 255, 0.24);
  background: #14221f;
}

.page-banner.is-compact {
  padding: 2rem 0 3.7rem;
}

.page-banner-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
  user-select: none;
}

.page-banner-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba(230, 223, 210, 0.92) 0%,
    rgba(230, 223, 210, 0.72) 38%,
    rgba(230, 223, 210, 0) 56%
  );
  pointer-events: none;
}

:root[data-theme="dark"] .page-banner-scrim {
  background: linear-gradient(
    90deg,
    rgba(20, 34, 31, 0.94) 0%,
    rgba(20, 34, 31, 0.84) 50%,
    rgba(20, 34, 31, 0.42) 100%
  );
}

.page-banner-shell {
  position: relative;
  z-index: 1;
  width: min(var(--content-width), calc(100% - 3rem));
  margin: 0 auto;
}

.page-banner-content {
  max-width: 650px;
}

@media (max-width: 760px) {
  .page-banner-scrim {
    background: linear-gradient(
      90deg,
      rgba(235, 228, 215, 0.94) 0%,
      rgba(235, 228, 215, 0.84) 60%,
      rgba(235, 228, 215, 0.72) 100%
    );
  }

  :root[data-theme="dark"] .page-banner-scrim {
    background: linear-gradient(
      90deg,
      rgba(20, 34, 31, 0.94) 0%,
      rgba(20, 34, 31, 0.84) 60%,
      rgba(20, 34, 31, 0.74) 100%
    );
  }
}

@media (max-width: 650px) {
  .page-banner-shell {
    width: calc(100% - 2rem);
  }

  .page-banner {
    padding: 3.2rem 0 3rem;
  }

  .page-banner.is-compact {
    padding: 1.5rem 0 3rem;
  }
}
</style>
