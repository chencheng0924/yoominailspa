<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const router = useRouter()
const route = useRoute()
const optionList = [
  { id: 'HOME', label: 'Home' },
  { id: 'SERVICE', label: 'Service' },
  { id: 'LOOKBOOK', label: 'Lookbook' },
  { id: 'CONTACT', label: 'Contact' },
]
const activeId = ref('HOME')

const currentId = computed(() => (route.path === '/service' ? 'SERVICE' : activeId.value))

watch(
  () => [route.path, route.hash],
  () => {
    if (route.path !== '/') return
    if (route.hash === '#LOOKBOOK') activeId.value = 'LOOKBOOK'
    else if (route.hash === '#CONTACT') activeId.value = 'CONTACT'
    else activeId.value = 'HOME'
  },
  { immediate: true },
)

const scrollToId = (id: string) => {
  const element = document.getElementById(id)
  const header = document.querySelector('.site-header')
  const headerHeight = header ? header.getBoundingClientRect().height : 92
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!element) return
  const offsetPosition = element.getBoundingClientRect().top + window.pageYOffset - headerHeight
  window.scrollTo({
    top: offsetPosition,
    behavior: reduce ? 'auto' : 'smooth',
  })
}

const scrollTo = (id: string) => {
  if (id === 'SERVICE') {
    router.push('/service')
    return
  }

  activeId.value = id

  if (id === 'CONTACT') {
    scrollToId(id)
    return
  }

  if (id === 'HOME') {
    if (route.path !== '/' || route.hash) {
      router.push('/')
      return
    }
    scrollToId(id)
    return
  }

  if (route.path !== '/' || route.hash !== `#${id}`) {
    router.push({ path: '/', hash: `#${id}` })
    return
  }

  scrollToId(id)
}
</script>
<template>
  <header class="site-header">
    <a class="brand" href="#HOME" @click.prevent="scrollTo('HOME')">
      <img src="@/assets/img/newJpg/logo.jpg" alt="Yoomi Nail">
    </a>
    <nav class="site-nav" aria-label="Site">
      <button
        v-for="link in optionList"
        :key="link.id"
        type="button"
        class="nav-link"
        :class="{ 'is-active': currentId === link.id }"
        @click="scrollTo(link.id)"
      >
        {{ link.label }}
      </button>
    </nav>
  </header>
</template>
<style lang="scss" scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  height: 92px;
  padding: 0 28px;
  background: #d8cfc4;
  gap: 12px;
}

.brand {
  flex: 0 0 auto;
  margin-right: 12px;
  line-height: 0;
  text-decoration: none;

  img {
    display: block;
    height: 76px;
    width: auto;
    mix-blend-mode: multiply;
  }
}

.site-nav {
  display: flex;
  align-items: center;
  min-width: 0;
  overflow-x: auto;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
}

.nav-link {
  flex: 0 0 auto;
  border: 0;
  border-bottom: 2px solid transparent;
  background: transparent;
  padding: 8px 10px 6px;
  color: #3b302a;
  font-family: "Playfair Display", serif;
  font-size: 17px;
  font-weight: 700;
  letter-spacing: normal;
  line-height: 20px;
  cursor: pointer;

  &.is-active {
    border-bottom-color: #3b302a;
  }
}

@media (max-width: 720px) {
  .site-header {
    height: auto;
    min-height: 72px;
    flex-wrap: wrap;
    padding: 12px 16px;
  }

  .brand img {
    height: 64px;
  }

  .site-nav {
    flex: 1 1 100%;
    padding-bottom: 8px;
  }
}
</style>
