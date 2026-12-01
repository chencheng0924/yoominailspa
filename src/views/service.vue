<script setup>
import { computed, ref } from 'vue'
import { serviceCategories } from '@/data/services'

const active = ref(0)
const current = computed(() => serviceCategories[active.value])

const select = (index) => {
  active.value = index
}

const onKeydown = (event) => {
  const last = serviceCategories.length - 1
  const key = event.key
  let next = active.value
  if (key === 'ArrowRight') next = active.value === last ? 0 : active.value + 1
  else if (key === 'ArrowLeft') next = active.value === 0 ? last : active.value - 1
  else if (key === 'Home') next = 0
  else if (key === 'End') next = last
  else return

  event.preventDefault()
  active.value = next
  const id = serviceCategories[next].id
  document.getElementById(`tab-${id}`)?.focus()
}
</script>

<template>
  <main class="service-page">
    <h1>Service</h1>
    <div class="sheet">
      <div
        class="tabs"
        role="tablist"
        aria-label="Service categories"
        @keydown="onKeydown"
      >
        <button
          v-for="(category, index) in serviceCategories"
          :id="`tab-${category.id}`"
          :key="category.id"
          type="button"
          role="tab"
          class="tab"
          :aria-selected="active === index"
          :aria-controls="`panel-${category.id}`"
          :tabindex="active === index ? 0 : -1"
          @click="select(index)"
        >
          {{ category.label }}
        </button>
      </div>

      <div
        :id="`panel-${current.id}`"
        class="panel"
        role="tabpanel"
        tabindex="0"
        :aria-labelledby="`tab-${current.id}`"
      >
        <h2>{{ current.label }}</h2>
        <article v-for="service in current.services" :key="service.name" class="item">
          <h3>{{ service.name }}</h3>
          <p v-if="service.subtitle" class="subtitle">{{ service.subtitle }}</p>
          <ul class="prices">
            <li v-for="(price, priceIndex) in service.prices" :key="priceIndex">
              <span v-if="price.label" class="duration">{{ price.label }}</span>
              <span>Cash ${{ price.cash }}</span>
              <span>Card ${{ price.card }}</span>
            </li>
          </ul>
          <div v-for="block in service.blocks || []" :key="block.label" class="block">
            <h4>{{ block.label }}</h4>
            <p>{{ block.text }}</p>
          </div>
        </article>
      </div>
    </div>
  </main>
</template>

<style lang="scss" scoped>
.service-page {
  background: #f7eae5;
  color: #3b302a;
  padding: 64px 24px 96px;

  h1 {
    margin: 0 auto 28px;
    max-width: 1112px;
    color: #3b302a;
    font-family: "Playfair Display", serif;
    font-size: 40px;
    font-weight: 700;
    line-height: 1.4;
    text-align: center;
  }
}

.sheet {
  width: min(1112px, 100%);
  margin: 0 auto;
}

.tabs {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
}

.tab {
  flex: 0 0 auto;
  border: 0;
  border-radius: 12px 12px 0 0;
  background: #fff5ef;
  padding: 6px 30px;
  color: #3b302a;
  font-family: var(--body-font), "Montserrat", sans-serif;
  font-size: 16px;
  font-weight: 400;
  line-height: normal;
  cursor: pointer;

  &[aria-selected='true'] {
    background: #e394a4;
    color: #ffffff;
  }

  &:focus-visible {
    outline: 2px solid #3b302a;
    outline-offset: 2px;
  }
}

.panel {
  background: #fff5ef;
  padding: 28px 40px 48px;

  h2 {
    margin: 0 0 28px;
    color: #e394a4;
    font-family: "Playfair Display", serif;
    font-size: 28px;
    font-weight: 700;
    line-height: 1.3;
  }

  &:focus-visible {
    outline: 2px solid #3b302a;
    outline-offset: 4px;
  }
}

.item {
  margin-bottom: 36px;

  &:last-child {
    margin-bottom: 0;
  }

  h3 {
    margin: 0;
    color: #3b302a;
    font-family: "Playfair Display", serif;
    font-size: 26px;
    font-weight: 700;
    line-height: 36.4px;
  }
}

.subtitle {
  margin: 4px 0 0;
  font-family: var(--body-font), "Montserrat", sans-serif;
  font-size: 16px;
  line-height: 22.4px;
}

.prices {
  list-style: none;
  margin: 10px 0 16px;
  padding: 0;

  li {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 28px;
    align-items: baseline;
    padding: 6px 0;
    border-bottom: 1px solid rgba(59, 48, 42, 0.15);
    font-family: var(--body-font), "Montserrat", sans-serif;
    font-size: 16px;
    font-weight: 700;
    line-height: 22.4px;
  }

  .duration {
    min-width: 12rem;
  }
}

.block {
  margin-top: 12px;

  h4 {
    margin: 0 0 4px;
    font-family: var(--body-font), "Montserrat", sans-serif;
    font-size: 16px;
    font-weight: 700;
    line-height: 22.4px;
  }

  p {
    margin: 0;
    font-family: var(--body-font), "Montserrat", sans-serif;
    font-size: 16px;
    font-weight: 400;
    line-height: 22.4px;
  }
}

@media (max-width: 640px) {
  .service-page {
    padding: 40px 16px 72px;
  }

  .panel {
    padding: 24px 16px 36px;
  }

  .prices li {
    flex-direction: column;
    align-items: flex-start;
    gap: 0;
  }
}
</style>
