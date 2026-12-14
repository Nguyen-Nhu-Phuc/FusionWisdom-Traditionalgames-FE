<template>
  <div class="recognition-page">
    <div class="heritage-container">
      <!-- TIÊU ĐỀ TRANG NHẬN DIỆN -->
      <header class="recog-header">
        <span class="heritage-eyebrow">
          <AppIcon name="sparkles" :size="15" />
          <span>{{ t.recognition.eyebrow }}</span>
        </span>
        <h1 class="recog-title serif-heading">{{ t.recognition.title }}</h1>
        <p class="recog-subtitle">{{ t.recognition.subtitle }}</p>
      </header>

      <!-- BỐ CỤC 2 CỘT: KHUNG TẢI ẢNH & KẾT QUẢ AI -->
      <div class="studio-grid">
        <!-- CỘT TRÁI: TẢI ẢNH -->
        <section class="studio-input-col">
          <div class="input-card">
            <input
              ref="fileInputRef"
              type="file"
              accept="image/png,image/jpeg,image/jpg,image/webp"
              hidden
              @change="onFileChange"
            />

            <!-- Khung Kéo - Thả khi chưa có ảnh -->
            <div
              v-if="!previewUrl"
              class="dropzone"
              :class="{ 'is-dragging': isDragging }"
              role="button"
              tabindex="0"
              @click="triggerFileDialog"
              @keydown.enter="triggerFileDialog"
              @dragenter.prevent="isDragging = true"
              @dragover.prevent="isDragging = true"
              @dragleave.prevent="isDragging = false"
              @drop.prevent="onDrop"
            >
              <div class="dropzone-icon">
                <AppIcon name="upload" :size="30" />
              </div>
              <h2 class="dropzone-title">{{ t.recognition.uploadBoxTitle }}</h2>
              <p class="dropzone-sub">{{ t.recognition.uploadBoxSub }}</p>
              <span class="btn-heritage-outline dropzone-btn">
                <AppIcon name="image" :size="17" />
                <span>{{ t.recognition.chooseFileBtn }}</span>
              </span>
            </div>

            <!-- Khung Xem trước Ảnh khi đã chọn -->
            <div
              v-else
              class="preview-box"
              :class="{ 'is-dragging': isDragging }"
              @dragenter.prevent="isDragging = true"
              @dragover.prevent="isDragging = true"
              @dragleave.prevent="isDragging = false"
              @drop.prevent="onDrop"
            >
              <div ref="previewStageRef" class="preview-stage">
                <div class="preview-image-frame">
                  <img :src="previewUrl" alt="Uploaded folk game preview" class="preview-img" />
                  <svg
                    v-if="result?.detections.length && result.imageSize?.width && result.imageSize?.height"
                    class="detection-overlay"
                    :viewBox="`0 0 ${result.imageSize.width} ${result.imageSize.height}`"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <g
                      v-for="(detection, index) in result.detections"
                      :key="index"
                      class="detection-box"
                      :class="{ 'is-dimmed': activeFeature && activeFeature !== detection.label }"
                    >
                      <rect
                        :x="detection.bbox[0]"
                        :y="detection.bbox[1]"
                        :width="Math.max(0, detection.bbox[2] - detection.bbox[0])"
                        :height="Math.max(0, detection.bbox[3] - detection.bbox[1])"
                      />
                      <text :x="detection.bbox[0] + 3" :y="Math.max(18, detection.bbox[1] - 5)">
                        {{ localeStore.translateFeature(detection.label) }}
                      </text>
                    </g>
                  </svg>
                </div>
                <div v-if="isLoading" class="scan-overlay" aria-hidden="true">
                  <div class="scan-beam"></div>
                </div>
              </div>

              <div class="file-meta-bar">
                <div class="file-info">
                  <span class="file-name" :title="selectedFile?.name">
                    {{ selectedFile?.name }}
                  </span>
                  <span v-if="formattedSize" class="file-size">({{ formattedSize }})</span>
                </div>

                <div class="file-mini-actions">
                  <button
                    type="button"
                    class="mini-action-btn"
                    :disabled="isLoading"
                    @click="triggerFileDialog"
                  >
                    <AppIcon name="upload" :size="15" />
                    <span>{{ t.recognition.changeImageBtn }}</span>
                  </button>
                  <button
                    type="button"
                    class="mini-action-btn danger"
                    :disabled="isLoading"
                    @click="clearSelection"
                  >
                    <AppIcon name="trash" :size="15" />
                    <span>{{ t.recognition.clearBtn }}</span>
                  </button>
                </div>
              </div>

              <button
                type="button"
                class="btn-heritage-primary predict-submit-btn"
                :disabled="isLoading || !selectedFile"
                @click="runPrediction"
              >
                <AppIcon name="scan" :size="19" />
                <span>
                  {{ isLoading ? t.recognition.predictingBtn : t.recognition.predictBtn }}
                </span>
              </button>
            </div>
          </div>

        </section>

        <!-- CỘT PHẢI: KẾT QUẢ & GIẢI THÍCH MÔ HÌNH -->
        <section class="studio-result-col">
          <!-- TRẠNG THÁI ĐANG PHÂN TÍCH -->
          <div v-if="isLoading" class="state-card loading-state">
            <div class="heritage-spinner" aria-hidden="true">
              <div class="ring-outer"></div>
              <div class="ring-inner"></div>
              <AppIcon name="sparkles" :size="24" class="spinner-icon" />
            </div>
            <h2 class="state-title serif-heading">{{ t.recognition.loadingTitle }}</h2>
            <p class="state-desc">{{ t.recognition.loadingDesc }}</p>
          </div>

          <!-- TRẠNG THÁI LỖI -->
          <div v-else-if="errorMessage" class="state-card error-state" role="alert">
            <div class="error-icon-wrap">
              <AppIcon name="alert" :size="28" />
            </div>
            <h2 class="state-title serif-heading">{{ t.recognition.errorTitle }}</h2>
            <p class="state-desc">{{ errorMessage }}</p>
            <button
              v-if="selectedFile"
              type="button"
              class="btn-heritage-primary"
              @click="runPrediction"
            >
              <AppIcon name="scan" :size="17" />
              <span>{{ t.recognition.retryBtn }}</span>
            </button>
          </div>

          <!-- TRẠNG THÁI CÓ KẾT QUẢ NHẬN DIỆN -->
          <div v-else-if="result" class="result-stack">
            <!-- Thẻ Trò chơi Dự đoán -->
            <div class="predicted-card">
              <div class="predicted-badges">
                <span class="badge-crimson">
                  <AppIcon name="check" :size="14" />
                  <span>{{ t.recognition.resultBadge }}</span>
                </span>
                <span class="badge-gold">{{ t.recognition.methodBadge }}</span>
              </div>

              <div class="predicted-main">
                <div v-if="result.matchedGame" class="predicted-thumb-box">
                  <img
                    :src="result.matchedGame.image"
                    :alt="predictedPrimaryName"
                    class="predicted-thumb"
                  />
                  <span class="predicted-id-tag">
                    #{{ String(result.matchedGame.id).padStart(2, '0') }}
                  </span>
                </div>

                <div class="predicted-info">
                  <span class="predicted-kicker">{{ t.recognition.predictedHeading }}</span>
                  <h2 class="predicted-title serif-heading">{{ predictedPrimaryName }}</h2>
                  <p v-if="predictedSecondaryName" class="predicted-subtitle">
                    {{ predictedSecondaryName }}
                  </p>
                  <p v-if="predictedSummary" class="predicted-summary">
                    {{ predictedSummary }}
                  </p>
                </div>
              </div>

              <div v-if="result.matchedGame" class="predicted-cta-row">
                <router-link
                  :to="{ name: 'gameDetail', params: { id: result.matchedGame.id } }"
                  class="btn-heritage-primary full-width-cta"
                >
                  <span>{{ t.recognition.viewGameDetailBtn }}</span>
                  <AppIcon name="arrow-right" :size="17" />
                </router-link>
              </div>
            </div>

            <!-- Thẻ Danh sách Đặc trưng Phát hiện được -->
            <div class="explain-card">
              <div class="explain-header">
                <div class="explain-title-group">
                  <AppIcon name="tag" :size="18" class="gold-icon" />
                  <h3 class="explain-title">{{ t.recognition.detectedFeaturesTitle }}</h3>
                </div>
                <span class="count-pill">{{ result.detectedCls.length }}</span>
              </div>

              <div v-if="result.detectedCls.length > 0" class="detected-chips-wrap">
                <button
                  v-for="(cls, idx) in result.detectedCls"
                  :key="idx"
                  type="button"
                  class="detected-feature-chip"
                  :class="{ 'is-active': activeFeature === cls }"
                  :aria-pressed="activeFeature === cls"
                  :title="t.recognition.highlightFeatureHint"
                  @click="highlightFeature(cls)"
                >
                  <span class="chip-dot"></span>
                  <strong>{{ localeStore.translateFeature(cls) }}</strong>
                  <code>{{ cls }}</code>
                </button>
              </div>
              <p v-else class="empty-features-note">
                {{ t.recognition.noFeaturesDetected }}
              </p>
            </div>

            <!-- Thư viện Các Vùng Đối tượng Đã Cắt (Cropped Detections) -->
            <div v-if="result.detectedImages.length > 0" class="explain-card">
              <div class="explain-header">
                <div class="explain-title-group">
                  <AppIcon name="scan" :size="18" class="crimson-icon" />
                  <h3 class="explain-title">{{ t.recognition.croppedGalleryTitle }}</h3>
                </div>
                <span class="count-pill">{{ result.detectedImages.length }}</span>
              </div>

              <div class="crops-grid">
                <button
                  v-for="(base64Img, index) in result.detectedImages"
                  :key="index"
                  type="button"
                  class="crop-card"
                  :title="t.recognition.zoomHint"
                  @click="zoomedImage = 'data:image/jpeg;base64,' + base64Img"
                >
                  <img
                    :src="'data:image/jpeg;base64,' + base64Img"
                    :alt="`${t.recognition.croppedItemLabel} #${index + 1}`"
                    class="crop-img"
                  />
                  <div class="crop-footer">
                    <span>{{ t.recognition.croppedItemLabel }} #{{ index + 1 }}</span>
                    <AppIcon name="zoom" :size="14" />
                  </div>
                </button>
              </div>
            </div>
          </div>

          <!-- TRẠNG THÁI CHỜ BAN ĐẦU (EMPTY PIPELINE EXPLANATION) -->
          <div v-else class="state-card empty-state">
            <div class="empty-icon-circle">
              <AppIcon name="scan" :size="28" />
            </div>
            <h2 class="state-title serif-heading">{{ t.recognition.emptyStateTitle }}</h2>
            <p class="state-desc">{{ t.recognition.emptyStateDesc }}</p>

            <div class="pipeline-steps">
              <div class="pipeline-step">
                <div class="p-icon">
                  <AppIcon name="image" :size="18" />
                </div>
                <div>
                  <strong>{{ t.recognition.step1Title }}</strong>
                  <p>{{ t.recognition.step1Desc }}</p>
                </div>
              </div>

              <div class="pipeline-step">
                <div class="p-icon">
                  <AppIcon name="scan" :size="18" />
                </div>
                <div>
                  <strong>{{ t.recognition.step2Title }}</strong>
                  <p>{{ t.recognition.step2Desc }}</p>
                </div>
              </div>

              <div class="pipeline-step">
                <div class="p-icon">
                  <AppIcon name="award" :size="18" />
                </div>
                <div>
                  <strong>{{ t.recognition.step3Title }}</strong>
                  <p>{{ t.recognition.step3Desc }}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>

    <!-- HỘP PHÓNG TO ẢNH CẮT ĐỐI TƯỢNG -->
    <transition name="page-fade">
      <div
        v-if="zoomedImage"
        class="lightbox-backdrop"
        role="dialog"
        aria-modal="true"
        @click.self="zoomedImage = null"
      >
        <div class="lightbox-box">
          <button
            type="button"
            class="lightbox-close"
            :aria-label="t.recognition.closeModal"
            @click="zoomedImage = null"
          >
            <AppIcon name="close" :size="20" />
          </button>
          <img :src="zoomedImage" alt="Enlarged detected feature" class="lightbox-img" />
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, onBeforeUnmount } from 'vue'
import axios from 'axios'
import { useLocaleStore } from '@/stores/locale'
import { findFolkGameByPrediction } from '@/data/folkGames'
import AppIcon from '@/components/AppIcon.vue'

const API_BASE = (import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:9999').replace(/\/$/, '')
const MAX_FILE_BYTES = 10 * 1024 * 1024
const ACCEPTED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp'])

const localeStore = useLocaleStore()
const t = computed(() => localeStore.dict)

const fileInputRef = ref(null)
const previewStageRef = ref(null)
const selectedFile = ref(null)
const previewUrl = ref('')
const isDragging = ref(false)
const isLoading = ref(false)
const errorMessage = ref('')
const result = ref(null)
const activeFeature = ref(null)
const zoomedImage = ref(null)

function revokePreview() {
  if (previewUrl.value && previewUrl.value.startsWith('blob:')) {
    URL.revokeObjectURL(previewUrl.value)
  }
}

onBeforeUnmount(() => {
  revokePreview()
})

const formattedSize = computed(() => {
  if (!selectedFile.value || !selectedFile.value.size) return ''
  const kb = selectedFile.value.size / 1024
  if (kb < 1024) return `${Math.round(kb)} KB`
  return `${(kb / 1024).toFixed(2)} MB`
})

const predictedPrimaryName = computed(() => {
  if (!result.value) return ''
  const g = result.value.matchedGame
  if (g) {
    return (g[localeStore.current] || g.vi).name
  }
  return result.value.predictedLabel || t.value.recognition.unknownPrediction
})

const predictedSecondaryName = computed(() => {
  if (!result.value || !result.value.matchedGame) return ''
  const g = result.value.matchedGame
  return localeStore.current === 'vi' ? g.en.name : g.vi.name
})

const predictedSummary = computed(() => {
  if (!result.value || !result.value.matchedGame) return ''
  const g = result.value.matchedGame
  return (g[localeStore.current] || g.vi).summary
})

function triggerFileDialog() {
  if (isLoading.value) return
  fileInputRef.value?.click()
}

function highlightFeature(label) {
  activeFeature.value = activeFeature.value === label ? null : label
  previewStageRef.value?.scrollIntoView({ behavior: 'smooth', block: 'center' })
}

function applySelectedFile(file) {
  if (!file) return false
  if (!ACCEPTED_IMAGE_TYPES.has(file.type)) {
    errorMessage.value = t.value.recognition.errorInvalidType
    return false
  }
  if (file.size > MAX_FILE_BYTES) {
    errorMessage.value = t.value.recognition.errorTooLarge
    return false
  }
  revokePreview()
  selectedFile.value = file
  previewUrl.value = URL.createObjectURL(file)
  errorMessage.value = ''
  result.value = null
  activeFeature.value = null
  return true
}

function onFileChange(event) {
  const file = event.target.files?.[0]
  if (file) {
    applySelectedFile(file)
  }
  event.target.value = ''
}

function onDrop(event) {
  isDragging.value = false
  if (isLoading.value) return
  const file = event.dataTransfer?.files?.[0]
  if (file) {
    applySelectedFile(file)
  }
}

function clearSelection() {
  revokePreview()
  selectedFile.value = null
  previewUrl.value = ''
  errorMessage.value = ''
  result.value = null
  activeFeature.value = null
}

async function runPrediction() {
  if (!selectedFile.value) {
    errorMessage.value = t.value.recognition.errorNoFile
    return
  }

  isLoading.value = true
  errorMessage.value = ''
  activeFeature.value = null

  try {
    const formData = new FormData()
    formData.append('file', selectedFile.value)

    const res = await axios.post(`${API_BASE}/api/predict`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })

    const data = res.data || {}
    const matchedGame = findFolkGameByPrediction(
      data.predicted_label,
      data.min_index_jaccard
    )

    result.value = {
      predictedLabel: data.predicted_label || '',
      minIndexJaccard: data.min_index_jaccard,
      detectedCls: Array.isArray(data.detected_cls) ? data.detected_cls : [],
      detectedImages: Array.isArray(data.detected_images) ? data.detected_images : [],
      detections: Array.isArray(data.detections) ? data.detections : [],
      imageSize: data.image_size || null,
      matchedGame,
    }
  } catch (err) {
    console.error('Recognition API error:', err)
    const errorCode = err.response?.data?.error
    const errorMessages = {
      missing_file: t.value.recognition.errorNoFile,
      unsupported_type: t.value.recognition.errorInvalidType,
      invalid_image: t.value.recognition.errorInvalidImage,
      file_too_large: t.value.recognition.errorTooLarge,
    }
    errorMessage.value = errorMessages[errorCode] || t.value.recognition.errorNetwork
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped lang="scss">
.recognition-page {
  padding-top: clamp(20px, 3.2vw, 32px);
  padding-bottom: 28px;
}

.recog-header {
  text-align: center;
  max-width: 720px;
  margin: 0 auto clamp(22px, 3.6vw, 36px);
}

.recog-title {
  font-size: clamp(1.55rem, 3.2vw, 2.45rem);
  font-weight: 800;
  margin: 14px 0 10px;
  line-height: 1.22;
}

.recog-subtitle {
  font-size: clamp(0.89rem, 1.5vw, 0.96rem);
  line-height: 1.68;
  color: var(--ink-muted);
  margin: 0;
}

/* STUDIO LAYOUT */
.studio-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.08fr);
  gap: clamp(20px, 3vw, 28px);
  align-items: start;
}

.studio-input-col {
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-width: 0;
}

@media (min-width: 981px) {
  .studio-input-col {
    position: sticky;
    top: 92px;
  }
}

.studio-result-col {
  min-width: 0;
}

.input-card {
  background: var(--surface);
  border: 1px solid var(--border-warm);
  border-radius: var(--radius-xl);
  padding: clamp(16px, 2.6vw, 24px);
  box-shadow: var(--shadow-sm);
}

/* DROPZONE */
.dropzone {
  border: 2px dashed rgba(198, 139, 44, 0.55);
  border-radius: var(--radius-lg);
  background: linear-gradient(180deg, #fffdf9 0%, #f8f2e8 100%);
  padding: clamp(28px, 5vw, 46px) clamp(16px, 3vw, 24px);
  text-align: center;
  cursor: pointer;
  transition: all 0.22s ease;

  &:hover,
  &.is-dragging {
    border-color: var(--crimson);
    background: #fff7f5;
    transform: translateY(-2px);

    .dropzone-icon {
      background: var(--crimson);
      color: #ffffff;
      transform: scale(1.06);
    }
  }
}

.dropzone-icon {
  width: clamp(52px, 7vw, 64px);
  height: clamp(52px, 7vw, 64px);
  border-radius: 16px;
  margin: 0 auto 14px;
  background: var(--gold-soft);
  color: #9a610c;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.22s ease;
}

.dropzone-title {
  font-family: var(--font-serif);
  font-size: clamp(1.1rem, 2.2vw, 1.25rem);
  font-weight: 700;
  color: var(--ink);
  margin: 0 0 6px;
}

.dropzone-sub {
  font-size: clamp(0.82rem, 1.5vw, 0.88rem);
  line-height: 1.55;
  color: var(--ink-muted);
  margin: 0 0 18px;
}

.dropzone-btn {
  pointer-events: none;
}

/* PREVIEW STAGE */
.preview-box {
  display: flex;
  flex-direction: column;
  gap: 14px;

  &.is-dragging .preview-stage {
    outline: 3px dashed var(--crimson);
  }
}

.preview-stage {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: #1b1613;
  min-height: clamp(185px, 30vw, 240px);
  max-height: clamp(270px, 50vh, 400px);
  display: flex;
  align-items: center;
  justify-content: center;
}

.preview-image-frame {
  position: relative;
  display: inline-block;
  max-width: 100%;
  line-height: 0;
}

.preview-img {
  max-width: 100%;
  max-height: clamp(270px, 50vh, 400px);
  object-fit: contain;
  display: block;
}

.detection-overlay {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.detection-box {
  transition: opacity 0.2s ease;

  &.is-dimmed {
    opacity: 0.18;
  }

  rect {
    fill: rgba(245, 158, 11, 0.12);
    stroke: #fbbf24;
    stroke-width: 2.5px;
    vector-effect: non-scaling-stroke;
  }

  text {
    fill: #fff;
    font-size: 18px;
    font-weight: 700;
    stroke: #1b1613;
    stroke-width: 4px;
    paint-order: stroke fill;
  }
}

.scan-overlay {
  position: absolute;
  inset: 0;
  background: rgba(185, 28, 28, 0.08);
  overflow: hidden;
}

.scan-beam {
  position: absolute;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, transparent, #f59e0b, #ef4444, #f59e0b, transparent);
  box-shadow: 0 0 18px 3px rgba(245, 158, 11, 0.75);
  animation: scanSweep 1.8s ease-in-out infinite;
}

@keyframes scanSweep {
  0% {
    top: 4%;
  }
  50% {
    top: 94%;
  }
  100% {
    top: 4%;
  }
}

.file-meta-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding: 10px 12px;
  border-radius: var(--radius-md);
  background: var(--bg-paper);
  border: 1px solid var(--border-warm);
}

.file-info {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1 1 150px;
  min-width: 0;
}

.file-name {
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--ink);
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.file-size {
  font-size: 0.77rem;
  color: var(--ink-subtle);
  flex-shrink: 0;
}

.file-mini-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.mini-action-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  min-height: 36px;
  padding: 6px 11px;
  border-radius: 9px;
  border: 1px solid var(--border-warm);
  background: #ffffff;
  color: var(--ink);
  font-family: var(--font-sans);
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.18s ease;

  &:hover:not(:disabled) {
    border-color: var(--gold);
    color: #8b5910;
  }

  &.danger:hover:not(:disabled) {
    border-color: var(--crimson);
    color: var(--crimson);
    background: var(--crimson-soft);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
}

.predict-submit-btn {
  width: 100%;
  min-height: 48px;
  padding: 13px 22px;
  font-size: clamp(0.92rem, 2vw, 1rem);
}

/* RIGHT COLUMN: STATES & RESULTS */
.state-card {
  background: var(--surface);
  border: 1px solid var(--border-warm);
  border-radius: var(--radius-xl);
  padding: clamp(24px, 4.2vw, 42px) clamp(16px, 3vw, 32px);
  box-shadow: var(--shadow-sm);
  text-align: center;
}

.empty-icon-circle {
  width: clamp(54px, 7vw, 64px);
  height: clamp(54px, 7vw, 64px);
  border-radius: 18px;
  margin: 0 auto 14px;
  background: var(--gold-soft-alt);
  border: 1px solid var(--border-gold);
  color: #9a610c;
  display: flex;
  align-items: center;
  justify-content: center;
}

.state-title {
  font-size: clamp(1.2rem, 2.4vw, 1.4rem);
  font-weight: 700;
  margin: 0 0 8px;
  line-height: 1.3;
}

.state-desc {
  font-size: clamp(0.87rem, 1.5vw, 0.92rem);
  line-height: 1.65;
  color: var(--ink-muted);
  max-width: 480px;
  margin: 0 auto 24px;
}

.pipeline-steps {
  display: flex;
  flex-direction: column;
  gap: 11px;
  text-align: left;
}

.pipeline-step {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 13px 14px;
  border-radius: var(--radius-md);
  background: var(--surface-warm);
  border: 1px solid var(--border-warm);

  .p-icon {
    width: 36px;
    height: 36px;
    border-radius: 10px;
    background: var(--gold-soft);
    color: #9a610c;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  strong {
    display: block;
    font-size: 0.89rem;
    color: var(--ink);
    margin-bottom: 2px;
  }

  p {
    margin: 0;
    font-size: 0.81rem;
    line-height: 1.5;
    color: var(--ink-muted);
  }
}

/* LOADING SPINNER */
.loading-state {
  padding: clamp(38px, 6vw, 64px) clamp(18px, 3vw, 32px);
}

.heritage-spinner {
  position: relative;
  width: 74px;
  height: 74px;
  margin: 0 auto 20px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ring-outer {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 3px solid var(--border-warm);
  border-top-color: var(--crimson);
  animation: spin 1.1s linear infinite;
}

.ring-inner {
  position: absolute;
  inset: 10px;
  border-radius: 50%;
  border: 3px solid transparent;
  border-bottom-color: var(--gold);
  animation: spinReverse 1.5s linear infinite;
}

.spinner-icon {
  color: var(--crimson);
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes spinReverse {
  to {
    transform: rotate(-360deg);
  }
}

/* ERROR STATE */
.error-state {
  border-color: var(--crimson-border);
  background: #fffafa;
}

.error-icon-wrap {
  width: 56px;
  height: 56px;
  border-radius: 16px;
  margin: 0 auto 14px;
  background: var(--crimson-soft);
  color: var(--crimson);
  display: flex;
  align-items: center;
  justify-content: center;
}

/* RESULT STACK */
.result-stack {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.predicted-card {
  background: linear-gradient(145deg, #ffffff 0%, #fffaf2 100%);
  border: 1.5px solid var(--border-gold);
  border-radius: var(--radius-xl);
  padding: clamp(18px, 2.8vw, 26px);
  box-shadow: var(--shadow-md);
}

.predicted-badges {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
}

.badge-crimson {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 999px;
  background: var(--crimson);
  color: #ffffff;
  font-size: 0.75rem;
  font-weight: 700;
}

.badge-gold {
  padding: 5px 12px;
  border-radius: 999px;
  background: var(--gold-soft-alt);
  border: 1px solid var(--border-gold);
  color: #8b5910;
  font-size: 0.74rem;
  font-weight: 600;
}

.predicted-main {
  display: flex;
  align-items: flex-start;
  gap: 18px;
}

.predicted-thumb-box {
  position: relative;
  width: 140px;
  aspect-ratio: 4 / 3;
  border-radius: 14px;
  overflow: hidden;
  flex-shrink: 0;
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--border-warm);
}

.predicted-thumb {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.predicted-id-tag {
  position: absolute;
  top: 8px;
  left: 8px;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(28, 22, 19, 0.8);
  color: #f6d493;
  font-size: 0.7rem;
  font-weight: 700;
}

.predicted-info {
  flex: 1;
  min-width: 0;
}

.predicted-kicker {
  display: block;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--ink-subtle);
  margin-bottom: 4px;
}

.predicted-title {
  font-size: clamp(1.38rem, 3vw, 1.75rem);
  font-weight: 800;
  color: var(--crimson);
  margin: 0 0 2px;
  line-height: 1.24;
}

.predicted-subtitle {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--ink-subtle);
  margin: 0 0 10px;
}

.predicted-summary {
  font-size: 0.88rem;
  line-height: 1.6;
  color: var(--ink-muted);
  margin: 0;
}

.predicted-cta-row {
  margin-top: 18px;
  padding-top: 16px;
  border-top: 1px dashed var(--border-warm);
}

.full-width-cta {
  width: 100%;
}

/* EXPLAINABILITY CARDS */
.explain-card {
  background: var(--surface);
  border: 1px solid var(--border-warm);
  border-radius: var(--radius-lg);
  padding: clamp(18px, 2.6vw, 24px);
  box-shadow: var(--shadow-sm);
}

.explain-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 14px;
}

.explain-title-group {
  display: flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
}

.gold-icon {
  color: var(--gold);
  flex-shrink: 0;
}

.crimson-icon {
  color: var(--crimson);
  flex-shrink: 0;
}

.explain-title {
  font-size: clamp(0.94rem, 1.8vw, 1rem);
  font-weight: 700;
  color: var(--ink);
  margin: 0;
  line-height: 1.35;
}

.count-pill {
  padding: 2px 10px;
  border-radius: 999px;
  background: var(--bg-paper-alt);
  color: var(--ink);
  font-size: 0.78rem;
  font-weight: 700;
  flex-shrink: 0;
}

.detected-chips-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
}

.detected-feature-chip {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
  max-width: 100%;
  min-height: 40px;
  padding: 7px 13px;
  border-radius: 999px;
  background: var(--surface-warm);
  border: 1px solid var(--border-gold);
  font-size: 0.86rem;
  color: var(--ink);
  font-family: inherit;
  text-align: left;
  cursor: pointer;
  transition: background 0.2s ease, border-color 0.2s ease;

  &:hover,
  &.is-active {
    background: var(--gold-soft);
    border-color: var(--gold);
  }

  &:focus-visible {
    outline: 3px solid var(--crimson);
    outline-offset: 2px;
  }

  .chip-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--emerald);
    flex-shrink: 0;
  }

  code {
    font-size: 0.74rem;
    color: #8b5910;
    background: var(--gold-soft);
    padding: 2px 7px;
    border-radius: 999px;
    font-weight: 600;
    word-break: break-word;
  }
}

.empty-features-note {
  margin: 0;
  font-size: 0.87rem;
  line-height: 1.6;
  color: var(--ink-muted);
  background: var(--bg-paper);
  padding: 12px 14px;
  border-radius: 10px;
}

/* CROPPED DETECTIONS GALLERY */
.crops-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(124px, 1fr));
  gap: 12px;
}

.crop-card {
  border: 1px solid var(--border-warm);
  border-radius: 12px;
  overflow: hidden;
  background: var(--surface-warm);
  padding: 0;
  min-width: 0;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  font-family: var(--font-sans);
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: var(--shadow-md);
    border-color: var(--border-gold);
  }
}

.crop-img {
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  background: #1b1613;
  display: block;
}

.crop-footer {
  padding: 7px 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 0.73rem;
  font-weight: 600;
  color: var(--ink-muted);

  span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
}

/* LIGHTBOX MODAL */
.lightbox-backdrop {
  position: fixed;
  inset: 0;
  z-index: 999;
  background: rgba(20, 15, 12, 0.84);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.lightbox-box {
  position: relative;
  background: #ffffff;
  padding: 12px;
  border-radius: var(--radius-lg);
  max-width: min(92vw, 680px);
  max-height: 86vh;
  box-shadow: var(--shadow-lg);
}

.lightbox-img {
  display: block;
  max-width: 100%;
  max-height: calc(86vh - 24px);
  border-radius: 10px;
  object-fit: contain;
}

.lightbox-close {
  position: absolute;
  top: -14px;
  right: -14px;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 2px solid #ffffff;
  background: var(--crimson);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: var(--shadow-md);
}

/* Tablet dọc & Mobile: Chuyển bố cục 2 cột sang 1 cột */
@media (max-width: 980px) {
  .studio-grid {
    grid-template-columns: 1fr;
  }
}

/* Điện thoại chuẩn & nhỏ */
@media (max-width: 560px) {
  .file-meta-bar {
    flex-direction: column;
    align-items: stretch;
  }

  .file-info {
    flex: 1 1 auto;
  }

  .file-mini-actions {
    display: grid;
    grid-template-columns: 1fr 1fr;
    width: 100%;
  }

  .mini-action-btn {
    min-height: 40px;
  }

  .predicted-main {
    flex-direction: column;
  }

  .predicted-thumb-box {
    width: 100%;
    aspect-ratio: 16 / 10;
  }

  .detected-feature-chip {
    border-radius: 14px;
  }

  .crops-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .lightbox-backdrop {
    padding: 14px;
  }

  .lightbox-close {
    top: 8px;
    right: 8px;
  }
}

/* Màn hình siêu hẹp (< 330px) */
@media (max-width: 330px) {
  .file-mini-actions,
  .crops-grid {
    grid-template-columns: 1fr;
  }
}
</style>
