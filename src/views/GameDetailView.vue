<template>
  <div class="detail-page">
    <div class="heritage-container">
      <!-- Thanh điều hướng trên cùng -->
      <div class="detail-topbar">
        <router-link :to="{ name: 'home' }" class="back-link">
          <AppIcon name="arrow-left" :size="17" />
          <span>{{ t.detail.backToHome }}</span>
        </router-link>

        <router-link :to="{ name: 'recognition' }" class="btn-heritage-outline btn-sm">
          <AppIcon name="sparkles" :size="16" />
          <span>{{ t.detail.tryRecognize }}</span>
        </router-link>
      </div>

      <!-- Nội dung chi tiết trò chơi -->
      <template v-if="game">
        <!-- HERO THẺ TRÒ CHƠI -->
        <section class="detail-hero-card">
          <div class="detail-media-wrap">
            <img :src="game.image" :alt="localized.name" class="detail-image" />
            <span class="detail-num-badge">
              {{ t.detail.gameNumber }} #{{ String(game.id).padStart(2, '0') }}
            </span>
          </div>

          <div class="detail-intro">
            <span class="heritage-eyebrow">{{ localized.region }}</span>

            <h1 class="detail-title serif-heading">{{ localized.name }}</h1>
            <p class="detail-alt-title">{{ secondaryName }}</p>

            <p class="detail-summary">{{ localized.summary }}</p>

            <!-- Hộp đặc trưng thị giác AI -->
            <div class="ai-features-box">
              <div class="ai-features-label">
                <AppIcon name="scan" :size="16" />
                <span>{{ t.detail.aiFeaturesTitle }}</span>
              </div>
              <div class="ai-features-chips">
                <span v-for="feat in game.features" :key="feat" class="ai-feature-pill">
                  <strong>{{ localeStore.translateFeature(feat) }}</strong>
                  <code>{{ feat }}</code>
                </span>
              </div>
            </div>
          </div>
        </section>

        <!-- Ý NGHĨA VĂN HÓA NỔI BẬT -->
        <section class="significance-banner">
          <div class="sig-icon-box">
            <AppIcon name="award" :size="24" />
          </div>
          <div class="sig-content">
            <h2 class="sig-heading">{{ t.detail.sections.significance }}</h2>
            <p
              v-for="(item, index) in localized.significance"
              :key="index"
              class="sig-text"
            >
              {{ item }}
            </p>
          </div>
        </section>

        <!-- LƯỚI CHUẨN BỊ & LUẬT CHƠI -->
        <section class="info-two-col">
          <!-- Chuẩn bị -->
          <div class="info-card">
            <div class="info-card-header">
              <div class="info-icon prep">
                <AppIcon name="prep" :size="20" />
              </div>
              <h2 class="info-card-title serif-heading">{{ t.detail.sections.preparation }}</h2>
            </div>
            <ul class="heritage-list">
              <li v-for="(prep, index) in localized.preparation" :key="index">
                <span class="bullet-dot"></span>
                <span>{{ prep }}</span>
              </li>
            </ul>
          </div>

          <!-- Luật chơi -->
          <div class="info-card">
            <div class="info-card-header">
              <div class="info-icon rules">
                <AppIcon name="shield" :size="20" />
              </div>
              <h2 class="info-card-title serif-heading">{{ t.detail.sections.rules }}</h2>
            </div>
            <ul class="heritage-list">
              <li v-for="(rule, index) in localized.rules" :key="index">
                <span class="bullet-dot crimson"></span>
                <span>{{ rule }}</span>
              </li>
            </ul>
          </div>
        </section>

        <!-- CÁCH THỨC TIẾN HÀNH (TIMELINE STEPS) -->
        <section class="steps-card">
          <div class="info-card-header">
            <div class="info-icon play">
              <AppIcon name="play" :size="19" />
            </div>
            <h2 class="info-card-title serif-heading">{{ t.detail.sections.howToPlay }}</h2>
          </div>

          <div class="steps-grid">
            <div
              v-for="(stepText, index) in localized.howToPlay"
              :key="index"
              class="step-item"
            >
              <div class="step-badge">{{ index + 1 }}</div>
              <div class="step-body">
                <span class="step-label">{{ t.detail.stepPrefix }} {{ index + 1 }}</span>
                <p class="step-text">{{ stepText }}</p>
              </div>
            </div>
          </div>
        </section>

        <!-- ĐIỀU HƯỚNG TRÒ CHƠI TRƯỚC / TIẾP THEO -->
        <nav class="sibling-nav" aria-label="Adjacent Folk Games">
          <router-link
            :to="{ name: 'gameDetail', params: { id: prevGame.id } }"
            class="sibling-card"
          >
            <img :src="prevGame.image" :alt="getGameName(prevGame)" class="sibling-thumb" />
            <div class="sibling-meta">
              <span class="sibling-dir">
                <AppIcon name="arrow-left" :size="14" />
                {{ t.detail.prevGame }}
              </span>
              <strong class="sibling-title">{{ getGameName(prevGame) }}</strong>
            </div>
          </router-link>

          <router-link
            :to="{ name: 'gameDetail', params: { id: nextGame.id } }"
            class="sibling-card align-right"
          >
            <div class="sibling-meta">
              <span class="sibling-dir">
                {{ t.detail.nextGame }}
                <AppIcon name="arrow-right" :size="14" />
              </span>
              <strong class="sibling-title">{{ getGameName(nextGame) }}</strong>
            </div>
            <img :src="nextGame.image" :alt="getGameName(nextGame)" class="sibling-thumb" />
          </router-link>
        </nav>
      </template>

      <!-- Trường hợp ID không hợp lệ -->
      <div v-else class="not-found-card">
        <AppIcon name="alert" :size="40" />
        <h2 class="serif-heading">{{ t.detail.notFoundTitle }}</h2>
        <p>{{ t.detail.notFoundDesc }}</p>
        <router-link :to="{ name: 'home' }" class="btn-heritage-primary">
          <AppIcon name="arrow-left" :size="17" />
          <span>{{ t.detail.backToHome }}</span>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useLocaleStore } from '@/stores/locale'
import { folkGames, findFolkGameById } from '@/data/folkGames'
import AppIcon from '@/components/AppIcon.vue'

const props = defineProps({
  id: {
    type: [String, Number],
    default: null,
  },
})

const route = useRoute()
const localeStore = useLocaleStore()

const t = computed(() => localeStore.dict)

const game = computed(() => findFolkGameById(props.id ?? route.params.id))

const localized = computed(() => {
  if (!game.value) return null
  return game.value[localeStore.current] || game.value.vi
})

const secondaryName = computed(() => {
  if (!game.value) return ''
  return localeStore.current === 'vi' ? game.value.en.name : game.value.vi.name
})

const prevGame = computed(() => {
  if (!game.value) return folkGames[0]
  const idx = folkGames.findIndex((g) => g.id === game.value.id)
  const prevIdx = (idx - 1 + folkGames.length) % folkGames.length
  return folkGames[prevIdx]
})

const nextGame = computed(() => {
  if (!game.value) return folkGames[0]
  const idx = folkGames.findIndex((g) => g.id === game.value.id)
  const nextIdx = (idx + 1) % folkGames.length
  return folkGames[nextIdx]
})

function getGameName(g) {
  return (g[localeStore.current] || g.vi).name
}
</script>

<style scoped lang="scss">
.detail-page {
  padding-top: clamp(18px, 3vw, 28px);
  padding-bottom: 24px;
}

.detail-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: clamp(18px, 2.6vw, 24px);
  flex-wrap: wrap;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 38px;
  text-decoration: none;
  color: var(--ink-muted);
  font-weight: 600;
  font-size: 0.92rem;
  transition: color 0.2s ease, transform 0.2s ease;

  &:hover {
    color: var(--crimson);
    transform: translateX(-3px);
  }
}

.btn-sm {
  min-height: 40px;
  padding: 8px 16px;
  font-size: 0.85rem;
}

/* HERO CARD */
.detail-hero-card {
  background: var(--surface);
  border: 1px solid var(--border-warm);
  border-radius: var(--radius-xl);
  padding: clamp(16px, 3vw, 28px);
  box-shadow: var(--shadow-md);
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  gap: clamp(20px, 3.2vw, 34px);
  align-items: center;
}

.detail-media-wrap {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  aspect-ratio: 16 / 11;
  background: var(--bg-paper-alt);
  box-shadow: var(--shadow-sm);
}

.detail-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.detail-num-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(28, 22, 19, 0.82);
  backdrop-filter: blur(8px);
  color: #f6d493;
  font-size: 0.76rem;
  font-weight: 700;
  border: 1px solid rgba(246, 212, 147, 0.4);
}

.detail-intro {
  min-width: 0;
}

.detail-title {
  font-size: clamp(1.55rem, 3.2vw, 2.5rem);
  font-weight: 800;
  margin: 14px 0 4px;
  line-height: 1.22;
}

.detail-alt-title {
  font-size: clamp(0.9rem, 1.6vw, 1rem);
  font-weight: 600;
  color: var(--ink-subtle);
  margin: 0 0 14px;
}

.detail-summary {
  font-size: clamp(0.91rem, 1.5vw, 0.98rem);
  line-height: 1.7;
  color: var(--ink-muted);
  margin: 0 0 20px;
}

.ai-features-box {
  background: var(--surface-warm);
  border: 1px solid var(--border-gold);
  border-radius: var(--radius-md);
  padding: 13px 15px;
}

.ai-features-label {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: #8b5910;
  margin-bottom: 10px;
  line-height: 1.35;
}

.ai-features-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.ai-feature-pill {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  max-width: 100%;
  padding: 6px 12px;
  border-radius: 999px;
  background: #ffffff;
  border: 1px solid var(--border-warm);
  font-size: 0.84rem;
  color: var(--ink);

  code {
    font-size: 0.74rem;
    color: var(--crimson);
    background: var(--crimson-soft);
    padding: 2px 7px;
    border-radius: 999px;
    font-weight: 600;
    word-break: break-word;
  }
}

/* SIGNIFICANCE BANNER */
.significance-banner {
  margin-top: clamp(18px, 2.5vw, 24px);
  padding: clamp(18px, 2.8vw, 24px);
  border-radius: var(--radius-lg);
  background: linear-gradient(135deg, #fff9ec 0%, #f8ecd3 100%);
  border: 1px solid var(--border-gold);
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.sig-icon-box {
  width: 44px;
  height: 44px;
  border-radius: 13px;
  background: linear-gradient(135deg, var(--gold) 0%, #a46d17 100%);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 6px 16px rgba(198, 139, 44, 0.28);
}

.sig-content {
  min-width: 0;
}

.sig-heading {
  font-family: var(--font-serif);
  font-size: clamp(1.06rem, 2vw, 1.18rem);
  font-weight: 700;
  color: #6c4308;
  margin: 0 0 6px;
}

.sig-text {
  margin: 0;
  font-size: clamp(0.9rem, 1.5vw, 0.95rem);
  line-height: 1.65;
  color: #4a3516;
}

/* TWO COLUMN CARDS */
.info-two-col {
  margin-top: clamp(18px, 2.5vw, 24px);
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(16px, 2.5vw, 24px);
}

.info-card,
.steps-card {
  background: var(--surface);
  border: 1px solid var(--border-warm);
  border-radius: var(--radius-lg);
  padding: clamp(18px, 2.8vw, 26px);
  box-shadow: var(--shadow-sm);
  min-width: 0;
}

.steps-card {
  margin-top: clamp(18px, 2.5vw, 24px);
}

.info-card-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.info-icon {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  &.prep {
    background: var(--gold-soft);
    color: #9a610c;
  }

  &.rules {
    background: var(--crimson-soft);
    color: var(--crimson);
  }

  &.play {
    background: var(--crimson);
    color: #ffffff;
  }
}

.info-card-title {
  font-size: clamp(1.12rem, 2vw, 1.28rem);
  font-weight: 700;
  margin: 0;
  line-height: 1.3;
}

.heritage-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 13px;

  li {
    display: flex;
    align-items: flex-start;
    gap: 11px;
    font-size: clamp(0.89rem, 1.5vw, 0.94rem);
    line-height: 1.65;
    color: var(--ink-muted);
  }
}

.bullet-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--gold);
  margin-top: 8px;
  flex-shrink: 0;

  &.crimson {
    background: var(--crimson);
  }
}

/* TIMELINE STEPS (Lưới 2 cột cân đối trên Desktop/Tablet, 1 cột trên Mobile) */
.steps-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.step-item {
  background: var(--surface-warm);
  border: 1px solid var(--border-warm);
  border-radius: var(--radius-md);
  padding: 16px;
  display: flex;
  align-items: flex-start;
  gap: 13px;
  min-width: 0;
  transition: border-color 0.2s ease, transform 0.2s ease;

  &:hover {
    border-color: var(--border-gold);
    transform: translateY(-2px);
  }
}

.step-body {
  min-width: 0;
}

.step-badge {
  width: 32px;
  height: 32px;
  border-radius: 10px;
  background: linear-gradient(135deg, var(--crimson) 0%, #991b1b 100%);
  color: #ffffff;
  font-weight: 700;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.step-label {
  display: block;
  font-size: 0.73rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--gold);
  margin-bottom: 4px;
}

.step-text {
  margin: 0;
  font-size: clamp(0.88rem, 1.5vw, 0.92rem);
  line-height: 1.62;
  color: var(--ink);
}

/* SIBLING NAVIGATION */
.sibling-nav {
  margin-top: clamp(24px, 3.5vw, 32px);
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 16px;
}

.sibling-card {
  background: var(--surface);
  border: 1px solid var(--border-warm);
  border-radius: var(--radius-lg);
  padding: 14px 16px;
  display: flex;
  align-items: center;
  gap: 13px;
  min-width: 0;
  text-decoration: none;
  color: var(--ink);
  transition: all 0.2s ease;

  &:hover {
    border-color: var(--border-gold);
    box-shadow: var(--shadow-md);
    transform: translateY(-2px);
  }

  &.align-right {
    justify-content: flex-end;
    text-align: right;

    .sibling-dir {
      justify-content: flex-end;
    }
  }
}

.sibling-thumb {
  width: 62px;
  height: 46px;
  border-radius: 10px;
  object-fit: cover;
  flex-shrink: 0;
}

.sibling-meta {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.sibling-dir {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--ink-subtle);
}

.sibling-title {
  font-family: var(--font-serif);
  font-size: 1.02rem;
  color: var(--ink);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.not-found-card {
  text-align: center;
  background: var(--surface);
  border: 1px solid var(--border-warm);
  border-radius: var(--radius-xl);
  padding: clamp(36px, 6vw, 56px) 20px;
  color: var(--ink-muted);

  h2 {
    margin: 14px 0 8px;
  }

  p {
    margin: 0 0 24px;
  }
}

/* Tablet dọc */
@media (max-width: 900px) {
  .detail-hero-card {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 820px) {
  .info-two-col {
    grid-template-columns: 1fr;
  }
}

/* Điện thoại & Phablet */
@media (max-width: 680px) {
  .steps-grid,
  .sibling-nav {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 520px) {
  .significance-banner {
    gap: 12px;
  }

  .sig-icon-box {
    width: 38px;
    height: 38px;
    border-radius: 11px;
  }

  .ai-feature-pill {
    border-radius: 12px;
  }

  .sibling-thumb {
    width: 54px;
    height: 42px;
  }
}
</style>
