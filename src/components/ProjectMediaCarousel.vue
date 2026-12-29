<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import useEmblaCarousel from 'embla-carousel-vue'
import { ChevronLeft, ChevronRight, Expand, Pause, Play, X } from './icons.js'
import { useI18n } from '../i18n/index.js'

const props = defineProps({
  media: {
    type: Array,
    required: true,
  },
  featured: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    default: '',
  },
  framed: {
    type: Boolean,
    default: true,
  },
  autoplay: {
    type: Boolean,
    default: false,
  },
  frameAspect: {
    type: String,
    default: '',
  },
})

const { localize, t } = useI18n()
const reducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const [emblaRef, emblaApi] = useEmblaCarousel({
  loop: props.media.length > 1,
  duration: reducedMotion ? 0 : 26,
})

const selected = ref(0)
const loadedItems = ref({})
const mediaEls = {}

function setMediaRef(el, index) {
  if (el) mediaEls[index] = el
  else delete mediaEls[index]
}

function markLoaded(index) {
  if (loadedItems.value[index]) return
  loadedItems.value = { ...loadedItems.value, [index]: true }
}

onMounted(() => {
  Object.entries(mediaEls).forEach(([index, el]) => {
    if (!el) return
    if (el.tagName === 'IMG' && el.complete) markLoaded(Number(index))
    else if (el.tagName === 'VIDEO' && el.readyState >= 2) markLoaded(Number(index))
  })
})
const isPhoneVideo = computed(() => {
  if (props.featured || props.media.length !== 1) return false
  const item = props.media[0]
  if (item?.type !== 'video') return false
  return item.height && item.width ? item.height > item.width : item.fit === 'contain'
})
const lightboxIndex = ref(null)
const imageIndexes = computed(() =>
  props.media.reduce((acc, item, index) => {
    if (item.type === 'image') acc.push(index)
    return acc
  }, []),
)
const lightboxPosition = computed(() => imageIndexes.value.indexOf(lightboxIndex.value))
const lightboxItem = computed(() =>
  lightboxIndex.value === null ? null : props.media[lightboxIndex.value],
)
const previousOverflow = ref('')

function openLightbox(index) {
  if (props.media[index]?.type !== 'image') return
  if (typeof document !== 'undefined') {
    previousOverflow.value = document.body.style.overflow
    document.body.style.overflow = 'hidden'
  }
  lightboxIndex.value = index
}

function closeLightbox() {
  lightboxIndex.value = null
  if (typeof document !== 'undefined') {
    document.body.style.overflow = previousOverflow.value
  }
}

function stepLightbox(delta) {
  if (lightboxPosition.value === -1) return
  const nextPos =
    (lightboxPosition.value + delta + imageIndexes.value.length) % imageIndexes.value.length
  lightboxIndex.value = imageIndexes.value[nextPos]
}

function onKeydown(event) {
  if (lightboxIndex.value === null) return
  if (event.key === 'Escape') {
    event.preventDefault()
    closeLightbox()
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault()
    stepLightbox(-1)
  } else if (event.key === 'ArrowRight') {
    event.preventDefault()
    stepLightbox(1)
  }
}

if (typeof window !== 'undefined') {
  window.addEventListener('keydown', onKeydown)
}
const frameClass = computed(() => {
  if (props.featured) return 'aspect-[16/9]'
  if (isPhoneVideo.value) return ''
  if (props.frameAspect) return ''
  if (props.media.length === 1 && props.media[0]?.type === 'video') {
    return 'mx-auto aspect-[9/16] max-h-[72svh] max-w-[380px] sm:max-w-[420px]'
  }
  const hasContain = props.media.some((item) => item.fit === 'contain')
  return hasContain ? 'aspect-[4/3] md:aspect-[16/10]' : 'aspect-[16/10] md:aspect-[21/9]'
})
const counter = computed(
  () =>
    `${String(selected.value + 1).padStart(2, '0')} / ${String(props.media.length).padStart(2, '0')}`,
)
const canAutoplay = (props.featured || props.autoplay) && props.media.length > 1 && !reducedMotion
const isPlaying = ref(canAutoplay)
let autoplayTimer

function stopAutoplay() {
  if (autoplayTimer) {
    window.clearInterval(autoplayTimer)
    autoplayTimer = undefined
  }
}

function startAutoplay() {
  stopAutoplay()
  if (!canAutoplay || !isPlaying.value) return
  autoplayTimer = window.setInterval(() => emblaApi.value?.scrollNext(), 5000)
}

function toggleAutoplay() {
  isPlaying.value = !isPlaying.value
  if (isPlaying.value) startAutoplay()
  else stopAutoplay()
}

function goToPrev() {
  emblaApi.value?.scrollPrev()
}

function goToNext() {
  emblaApi.value?.scrollNext()
}

function goTo(index) {
  emblaApi.value?.scrollTo(index)
}

function playSelected(api) {
  if (reducedMotion) return
  const index = api.selectedScrollSnap()
  api.slideNodes().forEach((slide, i) => {
    const video = slide.querySelector('video')
    if (!video) return
    const shouldAutoplay = i === index && props.media[i]?.autoplay
    if (shouldAutoplay) {
      video.muted = true
      video.playsInline = true
      const play = video.play()
      if (play && typeof play.catch === 'function') play.catch(() => {})
    } else {
      video.pause()
    }
  })
}

function onSelect(api) {
  selected.value = api.selectedScrollSnap()
  playSelected(api)
}

watch(
  emblaApi,
  (api) => {
    if (!api) return
    onSelect(api)
    api.on('select', onSelect)
    api.on('reinit', onSelect)
    startAutoplay()
  },
  { immediate: true },
)

onBeforeUnmount(() => {
  stopAutoplay()
  emblaApi.value?.destroy()
  if (typeof window !== 'undefined') window.removeEventListener('keydown', onKeydown)
  if (typeof document !== 'undefined' && lightboxIndex.value !== null) {
    document.body.style.overflow = previousOverflow.value
  }
})
</script>

<template>
  <div :class="isPhoneVideo ? undefined : 'pb-9'">
    <div class="relative" :class="isPhoneVideo ? 'phone-shell mx-auto' : 'monitor-shell'">
      <template v-if="isPhoneVideo">
        <span aria-hidden="true" class="phone-speaker"></span>
        <span aria-hidden="true" class="phone-button phone-button-power"></span>
        <span aria-hidden="true" class="phone-button phone-button-volume"></span>
      </template>
      <template v-else>
        <span aria-hidden="true" class="monitor-led"></span>
        <span aria-hidden="true" class="monitor-stand">
          <span class="monitor-stand-neck"></span>
          <span class="monitor-stand-base"></span>
        </span>
      </template>

      <div
        ref="emblaRef"
        role="region"
        :aria-roledescription="t.projects.carousel"
        :aria-label="t.projects.galleryFor(title)"
        tabindex="0"
        class="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold"
        :class="isPhoneVideo ? 'phone-screen' : [frameClass, 'monitor-screen']"
        :style="!isPhoneVideo && frameAspect ? { aspectRatio: frameAspect } : undefined"
        @keydown.left.prevent="goToPrev"
        @keydown.right.prevent="goToNext"
      >
        <div class="flex h-full">
          <div
            v-for="(item, index) in media"
            :key="item.src"
            class="h-full min-w-0 flex-[0_0_100%]"
            :aria-hidden="index !== selected"
            :inert="index !== selected"
          >
            <div
              class="media-slide h-full w-full"
              :class="{ 'is-selected': index === selected }"
            >
              <button
                v-if="item.type === 'image'"
                type="button"
                :aria-label="t.projects.expandImage"
                class="group/zoom relative block h-full w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold"
                @click="openLightbox(index)"
              >
                <img
                  :ref="(el) => setMediaRef(el, index)"
                  :src="item.src"
                  :alt="localize(item.alt)"
                  :width="item.width ?? 1920"
                  :height="item.height ?? 1080"
                  :loading="featured && index === 0 ? 'eager' : 'lazy'"
                  :fetchpriority="featured && index === 0 ? 'high' : undefined"
                  decoding="async"
                  class="block h-full w-full"
                  :class="
                    item.fit === 'contain'
                      ? 'object-contain'
                      : item.fit === 'fill'
                        ? 'object-fill'
                        : item.fit === 'cover'
                          ? 'object-cover object-top'
                          : 'object-cover'
                  "
                  @load="markLoaded(index)"
                  @error="markLoaded(index)"
                />
                <span
                  aria-hidden="true"
                  class="pointer-events-none absolute right-3 top-3 flex h-8 w-8 items-center justify-center border hairline bg-base/80 text-ink opacity-0 transition-opacity duration-200 group-hover/zoom:opacity-100"
                >
                  <Expand :size="14" :stroke-width="1.5" />
                </span>
              </button>
              <video
                v-else
                :ref="(el) => setMediaRef(el, index)"
                :src="item.src"
                :poster="item.poster"
                :aria-label="localize(item.alt)"
                :autoplay="item.autoplay && !reducedMotion"
                :muted="item.autoplay"
                :loop="item.autoplay"
                controls
                playsinline
                preload="metadata"
                class="block h-full w-full bg-base"
                :class="item.fit === 'contain' ? 'object-contain' : 'object-cover'"
                @loadeddata="markLoaded(index)"
                @canplay="markLoaded(index)"
                @error="markLoaded(index)"
              ></video>

              <Transition name="fade">
                <div
                  v-if="!loadedItems[index]"
                  class="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center bg-base/45"
                  role="status"
                  :aria-label="t.a11y.loading"
                >
                  <span class="spinner" aria-hidden="true"></span>
                </div>
              </Transition>
            </div>
          </div>
        </div>
      </div>

      <span v-if="isPhoneVideo" aria-hidden="true" class="phone-home"></span>
    </div>

    <div v-if="media.length > 1" class="mt-6">
      <div class="flex items-center gap-1.5" role="group" :aria-label="t.projects.slides">
        <button
          v-for="(_, index) in media"
          :key="index"
          type="button"
          :aria-label="t.projects.goToSlide({ index: index + 1, total: media.length })"
          :aria-current="index === selected ? 'true' : undefined"
          class="h-[2px] flex-1 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          :class="index === selected ? 'bg-gold' : 'bg-[rgba(244,241,234,0.16)] hover:bg-muted'"
          @click="goTo(index)"
        ></button>
      </div>

      <div class="mt-2.5 flex items-center justify-between gap-3">
        <span class="mono-label tabular-nums" aria-live="polite">{{ counter }}</span>
        <div class="flex items-center gap-2">
          <button
            v-if="canAutoplay"
            type="button"
            :aria-label="isPlaying ? t.projects.pauseCarousel : t.projects.playCarousel"
            :aria-pressed="!isPlaying"
            class="inline-flex h-8 w-8 shrink-0 items-center justify-center border hairline text-muted transition-colors duration-200 hover:border-gold hover:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            @click="toggleAutoplay"
          >
            <Pause v-if="isPlaying" :size="14" :stroke-width="1.5" aria-hidden="true" />
            <Play v-else :size="14" :stroke-width="1.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            :aria-label="t.projects.previous"
            class="inline-flex h-8 w-8 shrink-0 items-center justify-center border hairline text-muted transition-colors duration-200 hover:border-gold hover:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            @click="goToPrev"
          >
            <ChevronLeft :size="15" :stroke-width="1.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            :aria-label="t.projects.next"
            class="inline-flex h-8 w-8 shrink-0 items-center justify-center border hairline text-muted transition-colors duration-200 hover:border-gold hover:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            @click="goToNext"
          >
            <ChevronRight :size="15" :stroke-width="1.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>

    <Teleport to="body">
      <div
        v-if="lightboxItem"
        role="dialog"
        aria-modal="true"
        :aria-label="localize(lightboxItem.alt)"
        class="fixed inset-0 z-[100] flex items-center justify-center bg-base/70 p-4 backdrop-blur-md sm:p-8"
        @click.self="closeLightbox"
      >
        <button
          type="button"
          :aria-label="t.projects.closeImage"
          class="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center border hairline bg-surface text-ink transition-colors duration-200 hover:border-gold hover:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          @click="closeLightbox"
        >
          <X :size="18" :stroke-width="1.5" aria-hidden="true" />
        </button>

        <button
          v-if="imageIndexes.length > 1"
          type="button"
          :aria-label="t.projects.previous"
          class="absolute left-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center border hairline bg-surface text-ink transition-colors duration-200 hover:border-gold hover:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:left-6"
          @click="stepLightbox(-1)"
        >
          <ChevronLeft :size="18" :stroke-width="1.5" aria-hidden="true" />
        </button>

        <img
          :src="lightboxItem.src"
          :alt="localize(lightboxItem.alt)"
          class="max-h-[88svh] max-w-[92vw] object-contain"
        />

        <button
          v-if="imageIndexes.length > 1"
          type="button"
          :aria-label="t.projects.next"
          class="absolute right-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center border hairline bg-surface text-ink transition-colors duration-200 hover:border-gold hover:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:right-6"
          @click="stepLightbox(1)"
        >
          <ChevronRight :size="18" :stroke-width="1.5" aria-hidden="true" />
        </button>

        <span class="mono-label absolute bottom-4 left-1/2 -translate-x-1/2 tabular-nums text-muted">
          {{ lightboxPosition + 1 }} / {{ imageIndexes.length }}
        </span>
      </div>
    </Teleport>
  </div>
</template>
