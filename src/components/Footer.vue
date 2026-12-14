<template>
  <footer class="site-footer">
    <div class="footer-gold-line" aria-hidden="true"></div>
    <div class="heritage-container footer-grid">
      <!-- Cột 1: Giới thiệu đề tài -->
      <div class="footer-brand-col">
        <div class="footer-brand">
          <div class="footer-logo-box">
            <img :src="ctuLogo" alt="CTU Logo" class="footer-logo" />
          </div>
          <div class="footer-brand-meta">
            <h3 class="footer-title">{{ t.brand.title }}</h3>
            <p class="footer-uni">{{ t.footer.university }}</p>
          </div>
        </div>
        <p class="footer-desc">
          {{ t.footer.description }}
        </p>
      </div>

      <!-- Cột 2: Điều hướng nhanh -->
      <div class="footer-links-col">
        <h4 class="footer-heading">{{ t.footer.quickLinks }}</h4>
        <ul class="footer-list">
          <li>
            <router-link :to="{ name: 'home' }" class="footer-link">
              <AppIcon name="compass" :size="15" />
              <span>{{ t.nav.home }}</span>
            </router-link>
          </li>
          <li>
            <router-link :to="{ name: 'recognition' }" class="footer-link">
              <AppIcon name="sparkles" :size="15" />
              <span>{{ t.nav.recognition }}</span>
            </router-link>
          </li>
        </ul>
      </div>

      <!-- Cột 3: Công nghệ cốt lõi -->
      <div class="footer-tech-col">
        <h4 class="footer-heading">{{ t.footer.techStack }}</h4>
        <ul class="footer-tech-list">
          <li v-for="(item, idx) in t.footer.techItems" :key="idx">
            <span class="tech-dot"></span>
            <span>{{ item }}</span>
          </li>
        </ul>
      </div>
    </div>

    <div class="footer-bottom">
      <div class="heritage-container footer-bottom-inner">
        <p class="copyright-text">{{ t.footer.copyright }}</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import { useLocaleStore } from '@/stores/locale'
import AppIcon from './AppIcon.vue'
import ctuLogo from '@/assets/images/logo_ctu.png'

const localeStore = useLocaleStore()
const t = computed(() => localeStore.dict)
</script>

<style scoped lang="scss">
.site-footer {
  background: var(--lacquer);
  color: #f3ece1;
  margin-top: clamp(40px, 6vw, 64px);
}

.footer-gold-line {
  height: 3px;
  background: linear-gradient(
    90deg,
    rgba(198, 139, 44, 0.2) 0%,
    var(--gold) 50%,
    rgba(198, 139, 44, 0.2) 100%
  );
}

.footer-grid {
  padding-top: clamp(32px, 5vw, 46px);
  padding-bottom: clamp(26px, 4vw, 38px);
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 0.8fr) minmax(0, 1.1fr);
  gap: 36px;
}

.footer-brand {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 14px;
}

.footer-brand-meta {
  min-width: 0;
}

.footer-logo-box {
  width: 46px;
  height: 46px;
  border-radius: 12px;
  background: #ffffff;
  padding: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.footer-logo {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.footer-title {
  font-family: var(--font-serif);
  font-size: 1.2rem;
  font-weight: 700;
  color: #fffdf9;
  margin: 0;
}

.footer-uni {
  font-size: 0.8rem;
  color: #d9b678;
  margin: 3px 0 0;
  font-weight: 500;
  line-height: 1.4;
}

.footer-desc {
  font-size: 0.9rem;
  line-height: 1.65;
  color: rgba(243, 236, 225, 0.76);
  margin: 0;
  max-width: 520px;
}

.footer-heading {
  font-size: 0.84rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #e4b567;
  margin: 0 0 14px;
}

.footer-list,
.footer-tech-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.footer-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 0;
  color: rgba(243, 236, 225, 0.85);
  text-decoration: none;
  font-size: 0.92rem;
  transition: color 0.2s ease, transform 0.2s ease;

  &:hover {
    color: #ffffff;
    transform: translateX(3px);
  }
}

.footer-tech-list li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 0.88rem;
  line-height: 1.5;
  color: rgba(243, 236, 225, 0.8);
}

.tech-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--gold);
  margin-top: 7px;
  flex-shrink: 0;
}

.footer-bottom {
  border-top: 1px solid rgba(243, 236, 225, 0.1);
  background: rgba(0, 0, 0, 0.2);
}

.footer-bottom-inner {
  padding-top: 16px;
  padding-bottom: max(16px, env(safe-area-inset-bottom, 16px));
  text-align: center;
}

.copyright-text {
  margin: 0;
  font-size: 0.82rem;
  line-height: 1.55;
  color: rgba(243, 236, 225, 0.65);
}

/* Tablet: Cột thương hiệu trải ngang phía trên, 2 cột thông tin chia đôi bên dưới */
@media (max-width: 960px) {
  .footer-grid {
    grid-template-columns: 1fr 1.25fr;
    gap: 28px;
  }

  .footer-brand-col {
    grid-column: 1 / -1;
  }

  .footer-desc {
    max-width: 100%;
  }
}

/* Điện thoại: Xếp dọc 1 cột gọn gàng */
@media (max-width: 600px) {
  .footer-grid {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .footer-brand {
    align-items: flex-start;
    gap: 12px;
  }

  .footer-logo-box {
    width: 42px;
    height: 42px;
  }

  .footer-title {
    font-size: 1.1rem;
  }
}
</style>
