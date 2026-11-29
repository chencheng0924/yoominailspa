<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const optionList = [
  { id: 'HOME', label: 'Home' },
  { id: 'SERVICE', label: 'Service' },
  { id: 'LOOKBOOK', label: 'Lookbook' },
  { id: 'CONTACT', label: 'Contact' },
]
const activeId = ref('HOME')

const scrollTo = (id: string) => {
  activeId.value = id
  if (id === 'HOME') {
    router.push('/')
  }

  const element = document.getElementById(id)
  const header = document.querySelector('.site-header')
  const headerHeight = header ? header.getBoundingClientRect().height : 92
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (element) {
    const offsetPosition = element.getBoundingClientRect().top + window.pageYOffset - headerHeight
    window.scrollTo({
      top: offsetPosition,
      behavior: reduce ? 'auto' : 'smooth',
    })
  }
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
        :class="{ 'is-active': activeId === link.id }"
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
