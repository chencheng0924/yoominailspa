<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { Splide, SplideSlide } from '@splidejs/vue-splide'
import webVideo from '@/assets/webVideo.mp4'
import mobileVideo from '@/assets/mobileVideo.mp4'
import img47 from '@/assets/img/newJpg/WechatIMG47.jpg'
import img69 from '@/assets/img/newJpg/WechatIMG69.jpg'
import img70 from '@/assets/img/newJpg/WechatIMG70.jpg'
import img71 from '@/assets/img/newJpg/WechatIMG71.jpg'
import img72 from '@/assets/img/newJpg/WechatIMG72.jpg'
import img73 from '@/assets/img/newJpg/WechatIMG73.jpg'
import img74 from '@/assets/img/newJpg/WechatIMG74.jpg'
import img75 from '@/assets/img/newJpg/WechatIMG75.jpg'
import burgundyRoseNails from '@/assets/img/newJpg/burgundy-rose-nails.jpg'
import pinkBowOmbreNails from '@/assets/img/newJpg/pink-bow-ombre-nails.jpg'
import blueFlowerFrenchNails from '@/assets/img/newJpg/blue-flower-french-nails.jpg'
import snowflakeGlitterNails from '@/assets/img/newJpg/snowflake-glitter-nails.jpg'
import christmasTreeNails from '@/assets/img/newJpg/christmas-tree-nails.jpg'
import img76 from '@/assets/img/newJpg/WechatIMG76.jpg'
import img77 from '@/assets/img/newJpg/WechatIMG77.jpg'
import img78 from '@/assets/img/newJpg/WechatIMG78.jpg'
import img79 from '@/assets/img/newJpg/WechatIMG79.jpg'

const priceLists = [
  { src: img76, alt: 'Yoomi price list for body treatment, head spa, facial, and special combos', to: '/service' },
  { src: img77, alt: 'Price details for body treatment and signature head spa', to: '/service' },
  { src: img78, alt: 'Price details for detox head spa, follicle therapy, and signature facial', to: '/service' },
  { src: img79, alt: 'Price details for hydrolifting and collagen facials', to: '/service' },
]

const lookbook = [
  { src: img69, alt: 'Pink and lime nail art' },
  { src: img70, alt: 'Neutral glazed manicure' },
  { src: img71, alt: 'Black floral nail art' },
  { src: img72, alt: 'Graphic manicure with an eight-ball nail' },
  { src: img73, alt: 'Red, black, and animal-print nail art' },
  { src: img74, alt: 'Nail art photographed over a speckled cup' },
  { src: img75, alt: 'Pink chrome manicure' },
  { src: burgundyRoseNails, alt: 'Burgundy chrome nails with pink roses' },
  { src: pinkBowOmbreNails, alt: 'Pink ombre nails with a silver bow' },
  { src: blueFlowerFrenchNails, alt: 'Blue French manicure with flower charms' },
  { src: snowflakeGlitterNails, alt: 'Glitter nails with white snowflakes' },
  { src: christmasTreeNails, alt: 'Holiday nails with a white Christmas tree' },
]

const photos = [
  { src: img47, alt: 'Yoomi Nail and Spa storefront' },
  ...lookbook,
  ...priceLists,
]

const heroVideo = ref('')
let videoQuery
let videoRequest = 0
let videoObjectUrl = ''

const isMp4 = (bytes) => {
  if (bytes.byteLength < 12) return false
  return new TextDecoder().decode(new Uint8Array(bytes, 4, 4)) === 'ftyp'
}

const syncVideoSource = async () => {
  const requestId = ++videoRequest
  const assetUrl = videoQuery.matches ? mobileVideo : webVideo
  const response = await fetch(assetUrl)
  const bytes = await response.arrayBuffer()
  if (requestId !== videoRequest || !isMp4(bytes)) return
  const nextUrl = URL.createObjectURL(new Blob([bytes], { type: 'video/mp4' }))
  if (videoObjectUrl) URL.revokeObjectURL(videoObjectUrl)
  videoObjectUrl = nextUrl
  heroVideo.value = nextUrl
}

onMounted(() => {
  const root = document.querySelector('.splide')
  if (root) root.tabIndex = 0

  videoQuery = window.matchMedia('(max-width: 768px)')
  syncVideoSource()
  videoQuery.addEventListener('change', syncVideoSource)
})

onBeforeUnmount(() => {
  videoQuery?.removeEventListener('change', syncVideoSource)
  if (videoObjectUrl) URL.revokeObjectURL(videoObjectUrl)
})

const carouselOptions = {
  type: 'loop',
  perPage: 1,
  gap: '24px',
  arrows: true,
  pagination: true,
  keyboard: true,
  autoplay: true,
  interval: 4500,
  pauseOnHover: true,
  pauseOnFocus: true,
  reducedMotion: {
    autoplay: false,
    speed: 0,
  },
}
</script>

<template>
  <div class="page">
    <section id="HOME" class="intro" aria-label="Yoomi Nail and Spa">
      <h1>Yoomi Nail &amp; Spa</h1>
      <video
        v-if="heroVideo"
        :key="heroVideo"
        class="intro__video"
        :src="heroVideo"
        autoplay
        muted
        loop
        playsinline
        preload="auto"
      />
    </section>

    <!--
    <section id="SERVICE" class="service" aria-label="Service">
      <h2>Service</h2>
      <RouterLink v-for="item in priceLists" :key="item.src" :to="item.to" class="service__link">
        <img :src="item.src" :alt="item.alt">
      </RouterLink>
    </section>
    -->

    <section id="LOOKBOOK" class="lookbook" aria-label="Lookbook">
      <h2>Lookbook</h2>
      <div class="lookbook__grid">
        <img v-for="item in lookbook" :key="item.src" :src="item.src" :alt="item.alt">
      </div>
    </section>

    <section class="care" aria-labelledby="care-title">
      <h2 id="care-title">Tailored Expert Care</h2>
      <p>
        Our therapists are professional and certified massage therapists. Leave your stress and pain at the door and step out our spa with a new refresh you!
      </p>
      <Splide :options="carouselOptions" aria-label="All studio photos">
        <SplideSlide v-for="item in photos" :key="item.src">
          <RouterLink v-if="item.to" :to="item.to" class="service__link">
            <img :src="item.src" :alt="item.alt">
          </RouterLink>
          <img v-else :src="item.src" :alt="item.alt">
        </SplideSlide>
      </Splide>
    </section>
  </div>
</template>

<style lang="scss" scoped>
.page {
  background: #f7eae5;
  color: #3b302a;
}

.intro,
.service,
.lookbook,
.care {
  h1,
  h2 {
    margin: 0 0 28px;
    color: #3b302a;
    font-family: "Playfair Display", serif;
    font-weight: 700;
    letter-spacing: normal;
    line-height: 1.4;
    text-align: center;
  }

  p {
    margin: 0 auto;
    color: #3b302a;
    font-family: var(--body-font), "Montserrat", sans-serif;
    font-size: 16px;
    font-weight: 400;
    letter-spacing: normal;
    line-height: 22.4px;
  }
}

.intro {
  position: relative;
  margin: 0;
  padding: 0;
  background: #3b302a;

  h1 {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  &__video {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 16 / 9;
    object-fit: cover;
    background: #3b302a;
  }
}

.service {
  padding: 48px 24px 72px;

  h2 {
    font-size: 40px;
  }

  &__link {
    display: block;
    max-width: 760px;
    margin: 0 auto 24px;

    &:focus-visible {
      outline: 2px solid #3b302a;
      outline-offset: 4px;
    }
  }

  img {
    display: block;
    width: 100%;
    height: auto;
    background: #ffffff;
  }
}

.lookbook {
  padding: 24px 24px 72px;

  h2 {
    font-size: 40px;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
    width: min(1100px, 100%);
    margin: 0 auto;
  }

  img {
    width: 100%;
    height: 360px;
    object-fit: cover;
    background: #ffffff;
  }
}

.care {
  max-width: 1100px;
  margin: 0 auto;
  padding: 24px 24px 96px;

  h2 {
    font-size: clamp(36px, 5vw, 56px);
  }

  p {
    max-width: 720px;
    margin-bottom: 36px;
    text-align: center;
  }

  :deep(.splide__slide a) {
    display: block;
  }

  :deep(.splide__slide) {
    display: flex;
    align-items: center;
    justify-content: center;
    background: #f7eae5;
  }

  :deep(.splide__slide img) {
    width: 100%;
    height: min(68vh, 640px);
    object-fit: contain;
    background: #f7eae5;
  }

  :deep(.splide:focus-visible) {
    outline: 2px solid #3b302a;
    outline-offset: 4px;
  }

  :deep(.splide__arrow) {
    background: #d8cfc4;
    opacity: 1;

    svg {
      fill: #3b302a;
    }
  }

  :deep(.splide__pagination__page) {
    background: #d8cfc4;
    opacity: 1;
  }

  :deep(.splide__pagination__page.is-active) {
    background: #3b302a;
    transform: scale(1);
  }
}

@media (max-width: 800px) {
  .lookbook__grid {
    grid-template-columns: 1fr 1fr;

    img {
      height: 240px;
    }
  }
}

@media (max-width: 768px) {
  .intro__video {
    aspect-ratio: 9 / 16;
  }
}

@media (max-width: 640px) {
  .lookbook__grid {
    grid-template-columns: 1fr;

    img {
      height: 320px;
    }
  }
}
</style>
