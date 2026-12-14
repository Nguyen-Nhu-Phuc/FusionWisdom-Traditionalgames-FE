<template>
  <div class="home-page">
    <!-- HERO SECTION VĂN HÓA VIỆT -->
    <section class="hero-section">
      <div class="heritage-container">
        <div class="hero-card">
          <!-- Họa tiết mặt trời & vòng tròn đồng tâm Trống đồng Đông Sơn -->
          <svg
            class="dongson-motif"
            viewBox="0 0 400 400"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <circle cx="200" cy="200" r="188" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 6" />
            <circle cx="200" cy="200" r="160" stroke="currentColor" stroke-width="2" />
            <circle cx="200" cy="200" r="132" stroke="currentColor" stroke-width="1" stroke-dasharray="3 5" />
            <circle cx="200" cy="200" r="98" stroke="currentColor" stroke-width="1.8" />
            <circle cx="200" cy="200" r="62" stroke="currentColor" stroke-width="1.5" />
            <circle cx="200" cy="200" r="24" stroke="currentColor" stroke-width="2" />
            <!-- Ngôi sao 12 cánh Đông Sơn -->
            <polygon
              points="200,145 208,180 239,161 220,192 255,200 220,208 239,239 208,220 200,255 192,220 161,239 180,208 145,200 180,192 161,161 192,180"
              stroke="currentColor"
              stroke-width="1.6"
              fill="currentColor"
              fill-opacity="0.08"
            />
          </svg>

          <div class="hero-grid">
            <!-- Nội dung giới thiệu -->
            <div class="hero-content">
              <div class="heritage-eyebrow">
                <AppIcon name="sparkles" :size="15" />
                <span>{{ t.hero.eyebrow }}</span>
              </div>

              <h1 class="hero-title">
                <span>{{ t.hero.titleLine1 }}</span>
                <span class="hero-title-accent">{{ t.hero.titleHighlight }}</span>
              </h1>

              <p class="hero-desc">
                {{ t.hero.description }}
              </p>

              <div class="hero-actions">
                <router-link :to="{ name: 'recognition' }" class="btn-heritage-primary">
                  <AppIcon name="scan" :size="18" />
                  <span>{{ t.hero.primaryCta }}</span>
                </router-link>

                <a href="#folk-games-collection" class="btn-heritage-outline">
                  <AppIcon name="compass" :size="18" />
                  <span>{{ t.hero.secondaryCta }}</span>
                </a>
              </div>

              <div class="hero-stats">
                <div class="stat-item">
                  <span class="stat-value">{{ t.hero.stats.gamesValue }}</span>
                  <span class="stat-label">{{ t.hero.stats.gamesLabel }}</span>
                </div>
                <div class="stat-divider"></div>
                <div class="stat-item">
                  <span class="stat-value">{{ t.hero.stats.featuresValue }}</span>
                  <span class="stat-label">{{ t.hero.stats.featuresLabel }}</span>
                </div>
                <div class="stat-divider"></div>
                <div class="stat-item">
                  <span class="stat-value">{{ t.hero.stats.modelValue }}</span>
                  <span class="stat-label">{{ t.hero.stats.modelLabel }}</span>
                </div>
              </div>
            </div>

            <!-- Bộ ảnh ghép trực quan 3 trò chơi tiêu biểu -->
            <div class="hero-showcase" aria-hidden="true">
              <div class="showcase-main">
                <img :src="featuredGames[0].image" :alt="getLocalized(featuredGames[0]).name" />
                <div class="showcase-caption">
                  <span class="showcase-tag">02</span>
                  <span>{{ getLocalized(featuredGames[0]).name }}</span>
                </div>
              </div>
              <div class="showcase-sub-row">
                <div class="showcase-sub">
                  <img :src="featuredGames[1].image" :alt="getLocalized(featuredGames[1]).name" />
                  <div class="showcase-caption small">
                    <span>{{ getLocalized(featuredGames[1]).name }}</span>
                  </div>
                </div>
                <div class="showcase-sub">
                  <img :src="featuredGames[2].image" :alt="getLocalized(featuredGames[2]).name" />
                  <div class="showcase-caption small">
                    <span>{{ getLocalized(featuredGames[2]).name }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- DANH MỤC 12 TRÒ CHƠI DÂN GIAN -->
    <section id="folk-games-collection" class="collection-section">
      <div class="heritage-container">
        <div class="section-header">
          <span class="heritage-eyebrow">{{ t.home.sectionEyebrow }}</span>
          <h2 class="section-title serif-heading">{{ t.home.sectionTitle }}</h2>
          <div class="ornament-divider" aria-hidden="true">
            <span class="line"></span>
            <span class="diamond"></span>
            <span class="line"></span>
          </div>
          <p class="section-subtitle">{{ t.home.sectionSubtitle }}</p>
        </div>

        <div class="games-grid">
          <article
            v-for="game in folkGames"
            :key="game.id"
            class="game-card"
            tabindex="0"
            role="button"
            :aria-label="getLocalized(game).name"
            @click="goToDetail(game.id)"
            @keydown.enter="goToDetail(game.id)"
          >
            <div class="card-media">
              <img
                :src="game.image"
                :alt="getLocalized(game).name"
                loading="lazy"
                class="card-img"
              />
              <div class="card-overlay"></div>
              <span class="card-number">#{{ String(game.id).padStart(2, '0') }}</span>
              <span class="card-region">{{ getLocalized(game).region }}</span>
            </div>

            <div class="card-body">
              <div class="card-titles">
                <h3 class="card-title">{{ getLocalized(game).name }}</h3>
                <p class="card-alt-title">{{ getSecondaryName(game) }}</p>
              </div>

              <p class="card-summary">
                {{ getLocalized(game).summary }}
              </p>

              <div class="card-features">
                <span
                  v-for="feat in game.features"
                  :key="feat"
                  class="feature-mini-chip"
                >
                  <AppIcon name="tag" :size="11" />
                  <span>{{ localeStore.translateFeature(feat) }}</span>
                </span>
              </div>

              <div class="card-footer">
                <span class="view-detail-link">
                  <span>{{ t.home.viewDetail }}</span>
                  <AppIcon name="arrow-right" :size="16" />
                </span>
              </div>
            </div>
          </article>
        </div>

        <!-- BANNER MỜI TRẢI NGHIỆM NHẬN DIỆN AI -->
        <div class="ai-callout">
          <div class="ai-callout-text">
            <h3 class="ai-callout-title serif-heading">{{ t.home.aiBannerTitle }}</h3>
            <p class="ai-callout-desc">{{ t.home.aiBannerDesc }}</p>
          </div>
          <router-link :to="{ name: 'recognition' }" class="btn-heritage-primary ai-callout-btn">
            <AppIcon name="sparkles" :size="18" />
            <span>{{ t.home.aiBannerBtn }}</span>
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useLocaleStore } from '@/stores/locale'
import { folkGames } from '@/data/folkGames'
import AppIcon from '@/components/AppIcon.vue'

const router = useRouter()
const localeStore = useLocaleStore()

const t = computed(() => localeStore.dict)

// 3 trò chơi tiêu biểu hiển thị ở cụm ảnh Hero: Đua bò Bảy Núi (2), Đấu vật cổ truyền (10), Kéo co (11)
const featuredGames = computed(() => [folkGames[1], folkGames[9], folkGames[10]])

function getLocalized(game) {
  return game[localeStore.current] || game.vi
}

function getSecondaryName(game) {
  return localeStore.current === 'vi' ? game.en.name : game.vi.name
}

function goToDetail(id) {
  router.push({ name: 'gameDetail', params: { id } })
}
</script>

<style scoped lang="scss">
.home-page {
  padding-bottom: 24px;
}

/* HERO */
.hero-section {
  padding-top: clamp(16px, 3vw, 28px);
  padding-bottom: 16px;
}

.hero-card {
  position: relative;
  overflow: hidden;
  border-radius: var(--radius-xl);
  background: linear-gradient(135deg, #fffdf9 0%, #f5ecde 55%, #efe1cb 100%);
  border: 1px solid var(--border-gold);
  box-shadow: var(--shadow-md);
  padding: clamp(20px, 4.2vw, 48px);
}

.dongson-motif {
  position: absolute;
  right: -70px;
  top: -70px;
  width: clamp(260px, 42vw, 460px);
  height: clamp(260px, 42vw, 460px);
  color: var(--gold);
  opacity: 0.17;
  pointer-events: none;
}

.hero-grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.95fr);
  gap: clamp(24px, 3.8vw, 42px);
  align-items: center;
}

.hero-content {
  min-width: 0;
}

.hero-title {
  font-family: var(--font-serif);
  font-size: clamp(1.68rem, 3.6vw, 2.95rem);
  line-height: 1.2;
  font-weight: 800;
  color: var(--ink);
  margin: 16px 0 14px;
  display: flex;
  flex-direction: column;
  overflow-wrap: break-word;
}

.hero-title-accent {
  color: var(--crimson);
}

.hero-desc {
  font-size: clamp(0.92rem, 1.5vw, 1.02rem);
  line-height: 1.7;
  color: var(--ink-muted);
  margin: 0 0 24px;
  max-width: 580px;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: clamp(22px, 3vw, 34px);
}

.hero-stats {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 20px;
  max-width: 100%;
  padding: 14px 22px;
  background: rgba(255, 255, 255, 0.78);
  border: 1px solid var(--border-warm);
  border-radius: var(--radius-md);
}

.stat-item {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.stat-value {
  font-family: var(--font-serif);
  font-size: clamp(1.12rem, 2.2vw, 1.35rem);
  font-weight: 800;
  color: var(--crimson);
  line-height: 1.15;
}

.stat-label {
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--ink-muted);
  margin-top: 3px;
  line-height: 1.3;
}

.stat-divider {
  width: 1px;
  height: 32px;
  background: var(--border-warm);
}

/* Cụm ảnh Hero */
.hero-showcase {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}

.showcase-main {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  aspect-ratio: 16 / 10;
  box-shadow: var(--shadow-md);
  border: 2px solid #ffffff;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
}

.showcase-sub-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 12px;
}

.showcase-sub {
  position: relative;
  border-radius: var(--radius-md);
  overflow: hidden;
  aspect-ratio: 16 / 10.5;
  box-shadow: var(--shadow-sm);
  border: 2px solid #ffffff;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
}

.showcase-caption {
  position: absolute;
  inset: auto 0 0 0;
  padding: 20px 12px 10px;
  background: linear-gradient(to top, rgba(28, 22, 19, 0.86), transparent);
  color: #fffdf9;
  font-size: 0.85rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;

  span:last-child {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  &.small {
    font-size: 0.76rem;
    padding: 16px 10px 8px;
  }
}

.showcase-tag {
  background: var(--crimson);
  color: #ffffff;
  font-size: 0.68rem;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 999px;
  flex-shrink: 0;
}

/* DANH MỤC 12 TRÒ CHƠI (Chia đều 4 - 3 - 2 - 1 cột, không lẻ thẻ cuối) */
.collection-section {
  padding-top: clamp(32px, 5vw, 52px);
}

.section-header {
  text-align: center;
  max-width: 700px;
  margin: 0 auto clamp(26px, 4vw, 40px);
}

.section-title {
  font-size: clamp(1.5rem, 2.8vw, 2.25rem);
  font-weight: 700;
  margin: 14px 0 12px;
  line-height: 1.25;
}

.ornament-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-bottom: 14px;

  .line {
    width: 56px;
    height: 1.5px;
    background: linear-gradient(90deg, transparent, var(--gold), transparent);
  }

  .diamond {
    width: 8px;
    height: 8px;
    background: var(--crimson);
    transform: rotate(45deg);
  }
}

.section-subtitle {
  font-size: clamp(0.9rem, 1.5vw, 0.96rem);
  line-height: 1.68;
  color: var(--ink-muted);
  margin: 0;
}

.games-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
}

.game-card {
  background: var(--surface);
  border: 1px solid var(--border-warm);
  border-radius: var(--radius-lg);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  min-width: 0;
  cursor: pointer;
  box-shadow: var(--shadow-sm);
  transition: transform 0.24s ease, box-shadow 0.24s ease, border-color 0.24s ease;

  &:hover,
  &:focus-visible {
    transform: translateY(-5px);
    box-shadow: var(--shadow-lg);
    border-color: var(--border-gold);
    outline: none;

    .card-img {
      transform: scale(1.06);
    }

    .view-detail-link {
      color: var(--crimson);
      gap: 9px;
    }
  }
}

.card-media {
  position: relative;
  aspect-ratio: 16 / 10.6;
  overflow: hidden;
  background: var(--bg-paper-alt);
}

.card-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.4s ease;
}

.card-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(28, 22, 19, 0.74) 0%,
    rgba(28, 22, 19, 0.08) 48%,
    transparent 100%
  );
}

.card-number {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(28, 22, 19, 0.8);
  backdrop-filter: blur(6px);
  color: #f6d493;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  border: 1px solid rgba(246, 212, 147, 0.35);
}

.card-region {
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: 10px;
  color: #fffdf9;
  font-size: 0.75rem;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.card-body {
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
}

.card-titles {
  margin-bottom: 8px;
}

.card-title {
  font-family: var(--font-serif);
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--ink);
  margin: 0;
  line-height: 1.3;
}

.card-alt-title {
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--ink-subtle);
  margin: 2px 0 0;
}

.card-summary {
  font-size: 0.88rem;
  line-height: 1.58;
  color: var(--ink-muted);
  margin: 0 0 14px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-features {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: auto;
  margin-bottom: 14px;
}

.feature-mini-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  max-width: 100%;
  padding: 3px 9px;
  border-radius: 999px;
  background: var(--gold-soft-alt);
  border: 1px solid rgba(198, 139, 44, 0.25);
  color: #8b5910;
  font-size: 0.73rem;
  font-weight: 600;
}

.card-footer {
  padding-top: 12px;
  border-top: 1px dashed var(--border-warm);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.view-detail-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.86rem;
  font-weight: 700;
  color: var(--ink);
  transition: all 0.2s ease;
}

/* AI CALLOUT */
.ai-callout {
  margin-top: clamp(32px, 5vw, 48px);
  padding: clamp(22px, 3.8vw, 34px) clamp(20px, 4vw, 38px);
  border-radius: var(--radius-xl);
  background: linear-gradient(135deg, #241a16 0%, #3a2018 100%);
  border: 1px solid rgba(198, 139, 44, 0.45);
  color: #fffdf9;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  box-shadow: var(--shadow-md);
}

.ai-callout-title {
  color: #fffdf9;
  font-size: clamp(1.22rem, 2.4vw, 1.45rem);
  line-height: 1.3;
  margin: 0 0 6px;
}

.ai-callout-desc {
  color: rgba(255, 253, 249, 0.78);
  font-size: clamp(0.88rem, 1.5vw, 0.94rem);
  margin: 0;
  max-width: 640px;
  line-height: 1.6;
}

.ai-callout-btn {
  flex-shrink: 0;
}

/* Laptop nhỏ & Tablet ngang: Lưới 3 cột (4 hàng x 3 thẻ = 12 thẻ cân đối) */
@media (max-width: 1180px) {
  .games-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;
  }
}

/* Tablet dọc: Hero xếp dọc nhưng cụm 3 ảnh dàn ngang gọn gàng, Lưới 2 cột (6 hàng x 2 thẻ) */
@media (max-width: 960px) {
  .hero-grid {
    grid-template-columns: 1fr;
  }

  .hero-desc {
    max-width: 100%;
  }

  .hero-showcase {
    display: grid;
    grid-template-columns: 1.35fr 0.95fr;
    gap: 12px;
    align-items: stretch;
  }

  .showcase-main {
    aspect-ratio: auto;
    min-height: 220px;
  }

  .showcase-sub-row {
    grid-template-columns: 1fr;
  }

  .ai-callout {
    flex-direction: column;
    align-items: flex-start;
    gap: 18px;
  }
}

@media (max-width: 860px) {
  .games-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px;
  }
}

/* Điện thoại lớn & Phablet */
@media (max-width: 640px) {
  .hero-showcase {
    display: flex;
    flex-direction: column;
  }

  .showcase-main {
    aspect-ratio: 16 / 10;
    min-height: 0;
  }

  .showcase-sub-row {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 10px;
  }

  .stat-divider {
    display: none;
  }

  .hero-stats {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
    padding: 12px 12px;
    text-align: center;
  }

  .stat-item {
    align-items: center;
  }

  .ai-callout-btn {
    width: 100%;
  }
}

/* Điện thoại chuẩn & nhỏ (< 560px): Lưới 1 cột, các nút CTA chiếm trọn chiều ngang dễ chạm */
@media (max-width: 560px) {
  .games-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }

  .hero-actions {
    flex-direction: column;

    .btn-heritage-primary,
    .btn-heritage-outline {
      width: 100%;
    }
  }

  .card-body {
    padding: 16px;
  }
}

/* Màn hình siêu nhỏ (320px - 360px) */
@media (max-width: 360px) {
  .hero-stats {
    grid-template-columns: 1fr;
    gap: 8px;
    text-align: left;
  }

  .stat-item {
    flex-direction: row;
    align-items: baseline;
    justify-content: space-between;
  }

  .showcase-sub-row {
    grid-template-columns: 1fr;
  }
}
</style>
