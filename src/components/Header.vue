<template>
  <header class="site-header">
    <div class="header-ribbon" aria-hidden="true"></div>
    <div class="heritage-container header-inner">
      <!-- Cụm thương hiệu & Logo CTU -->
      <router-link :to="{ name: 'home' }" class="brand-link" @click="mobileOpen = false">
        <div class="brand-logo-wrap">
          <img :src="ctuLogo" alt="Can Tho University Logo" class="brand-logo" />
        </div>
        <div class="brand-text">
          <span class="brand-title">{{ t.brand.title }}</span>
          <span class="brand-subtitle">{{ t.brand.subtitle }}</span>
        </div>
      </router-link>

      <!-- Điều hướng chính (Desktop & Tablet ngang) -->
      <nav class="main-nav" aria-label="Primary Navigation">
        <router-link
          :to="{ name: 'home' }"
          class="nav-pill"
          :class="{ 'is-active': isHomeActive }"
        >
          <AppIcon name="compass" :size="17" />
          <span>{{ t.nav.home }}</span>
        </router-link>

        <router-link
          :to="{ name: 'recognition' }"
          class="nav-pill"
          :class="{ 'is-active': route.name === 'recognition' }"
        >
          <AppIcon name="sparkles" :size="17" />
          <span>{{ t.nav.recognition }}</span>
        </router-link>
      </nav>

      <!-- Chuyển đổi ngôn ngữ VI / EN & Menu Mobile -->
      <div class="header-actions">
        <div
          class="lang-switcher"
          role="group"
          :aria-label="t.nav.langSwitchTitle"
          :title="t.nav.langSwitchTitle"
        >
          <button
            type="button"
            class="lang-btn"
            :class="{ active: localeStore.current === 'vi' }"
            @click="localeStore.setLocale('vi')"
          >
            VI
          </button>
          <button
            type="button"
            class="lang-btn"
            :class="{ active: localeStore.current === 'en' }"
            @click="localeStore.setLocale('en')"
          >
            EN
          </button>
        </div>

        <button
          type="button"
          class="mobile-menu-btn"
          :aria-expanded="mobileOpen"
          aria-label="Toggle Menu"
          @click="mobileOpen = !mobileOpen"
        >
          <AppIcon :name="mobileOpen ? 'close' : 'menu'" :size="21" />
        </button>
      </div>
    </div>

    <!-- Ngăn kéo điều hướng trên màn hình nhỏ -->
    <transition name="drawer-slide">
      <div v-if="mobileOpen" class="mobile-drawer">
        <div class="heritage-container mobile-drawer-inner">
          <router-link
            :to="{ name: 'home' }"
            class="mobile-nav-item"
            :class="{ 'is-active': isHomeActive }"
            @click="mobileOpen = false"
          >
            <AppIcon name="compass" :size="18" />
            <span>{{ t.nav.home }}</span>
          </router-link>
          <router-link
            :to="{ name: 'recognition' }"
            class="mobile-nav-item"
            :class="{ 'is-active': route.name === 'recognition' }"
            @click="mobileOpen = false"
          >
            <AppIcon name="sparkles" :size="18" />
            <span>{{ t.nav.recognition }}</span>
          </router-link>
        </div>
      </div>
    </transition>
  </header>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { useLocaleStore } from '@/stores/locale'
import AppIcon from './AppIcon.vue'
import ctuLogo from '@/assets/images/logo_ctu.png'

const route = useRoute()
const localeStore = useLocaleStore()
const mobileOpen = ref(false)

const t = computed(() => localeStore.dict)
const isHomeActive = computed(() => route.name === 'home' || route.name === 'gameDetail')

// Tự động đóng ngăn kéo menu khi chuyển trang hoặc xoay/mở rộng màn hình lên Desktop
watch(
  () => route.fullPath,
  () => {
    mobileOpen.value = false
  }
)

function handleResize() {
  if (window.innerWidth > 820 && mobileOpen.value) {
    mobileOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('resize', handleResize, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped lang="scss">
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(250, 246, 240, 0.92);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--border-warm);
}

.header-ribbon {
  height: 3px;
  width: 100%;
  background: linear-gradient(90deg, var(--crimson) 0%, var(--gold) 50%, var(--crimson) 100%);
}

.header-inner {
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.brand-link {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  flex: 0 1 auto;
  text-decoration: none;
  color: var(--ink);
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 0.9;
  }
}

.brand-logo-wrap {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: #ffffff;
  border: 1px solid var(--border-warm);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  box-shadow: var(--shadow-sm);
  flex-shrink: 0;
}

.brand-logo {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
  min-width: 0;
}

.brand-title {
  font-family: var(--font-serif);
  font-size: 1.18rem;
  font-weight: 700;
  color: var(--ink);
  letter-spacing: -0.01em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.brand-subtitle {
  font-size: 0.74rem;
  font-weight: 500;
  color: var(--ink-muted);
  margin-top: 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.main-nav {
  display: flex;
  align-items: center;
  gap: 6px;
  background: rgba(255, 255, 255, 0.76);
  padding: 5px;
  border-radius: 999px;
  border: 1px solid var(--border-warm);
  flex-shrink: 0;
}

.nav-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 18px;
  border-radius: 999px;
  text-decoration: none;
  font-size: 0.91rem;
  font-weight: 600;
  white-space: nowrap;
  color: var(--ink-muted);
  transition: all 0.2s ease;

  &:hover {
    color: var(--ink);
    background: var(--bg-paper-alt);
  }

  &.is-active {
    background: var(--crimson);
    color: #ffffff;
    box-shadow: 0 4px 12px rgba(185, 28, 28, 0.24);
  }
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.lang-switcher {
  display: inline-flex;
  align-items: center;
  background: #ffffff;
  border: 1px solid var(--border-gold);
  border-radius: 999px;
  padding: 3px;
  box-shadow: var(--shadow-sm);
}

.lang-btn {
  border: none;
  background: transparent;
  padding: 6px 12px;
  min-height: 30px;
  border-radius: 999px;
  font-family: var(--font-sans);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--ink-muted);
  cursor: pointer;
  transition: all 0.18s ease;

  &:hover {
    color: var(--ink);
  }

  &.active {
    background: linear-gradient(135deg, var(--gold) 0%, #a87019 100%);
    color: #ffffff;
    box-shadow: 0 2px 8px rgba(198, 139, 44, 0.3);
  }
}

.mobile-menu-btn {
  display: none;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 11px;
  border: 1px solid var(--border-warm);
  background: #ffffff;
  color: var(--ink);
  cursor: pointer;
  transition: border-color 0.18s ease, background 0.18s ease;

  &:hover {
    border-color: var(--gold);
    background: var(--surface-warm);
  }
}

.mobile-drawer {
  border-top: 1px solid var(--border-warm);
  background: var(--surface-warm);
  box-shadow: var(--shadow-md);
}

.mobile-drawer-inner {
  padding-top: 12px;
  padding-bottom: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.mobile-nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 46px;
  padding: 12px 16px;
  border-radius: 12px;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.95rem;
  color: var(--ink);
  background: var(--bg-paper);
  border: 1px solid transparent;

  &:hover {
    border-color: var(--border-gold);
  }

  &.is-active {
    background: var(--crimson);
    color: #ffffff;
  }
}

.drawer-slide-enter-active,
.drawer-slide-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}

.drawer-slide-enter-from,
.drawer-slide-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

/* Tablet vừa (ẩn dòng phụ đề thương hiệu để thanh điều hướng rộng rãi) */
@media (max-width: 980px) {
  .brand-subtitle {
    display: none;
  }

  .nav-pill {
    padding: 8px 14px;
    font-size: 0.88rem;
  }
}

/* Tablet dọc & Điện thoại */
@media (max-width: 820px) {
  .header-inner {
    height: 64px;
  }

  .main-nav {
    display: none;
  }

  .mobile-menu-btn {
    display: inline-flex;
  }

  .brand-logo-wrap {
    width: 40px;
    height: 40px;
    border-radius: 10px;
  }

  .brand-title {
    font-size: 1.06rem;
  }
}

/* Điện thoại nhỏ (320px - 420px) */
@media (max-width: 420px) {
  .header-inner {
    height: 60px;
    gap: 8px;
  }

  .brand-link {
    gap: 8px;
  }

  .brand-logo-wrap {
    width: 36px;
    height: 36px;
    padding: 3px;
  }

  .brand-title {
    font-size: 0.96rem;
  }

  .lang-btn {
    padding: 5px 9px;
    font-size: 0.74rem;
  }

  .mobile-menu-btn {
    width: 38px;
    height: 38px;
  }
}
</style>
