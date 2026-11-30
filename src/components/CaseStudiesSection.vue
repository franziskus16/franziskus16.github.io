<script setup lang="ts">
import { caseStudies } from "../data/content";
</script>

<template>
  <section id="work" class="page section" aria-labelledby="work-title">
    <h2 id="work-title" class="section-title">Case studies</h2>
    <p class="lead">From the problem to the shipped interface: how I design, build and measure.</p>
    <ul class="list">
      <li v-for="study in caseStudies" :key="study.slug">
        <article class="study" :aria-labelledby="`study-${study.slug}`">
          <a
            :href="`/work/${study.slug}/`"
            class="study__media"
            :class="{ 'study__media--contain': study.cover.background }"
            :style="study.cover.background ? { background: study.cover.background } : undefined"
            tabindex="-1"
            aria-hidden="true"
          >
            <img
              :src="study.cover.src"
              :alt="study.cover.alt"
              :width="study.cover.width"
              :height="study.cover.height"
              loading="lazy"
            />
          </a>
          <div class="study__body">
            <p class="study__meta mono">{{ study.kind }} · {{ study.role }}</p>
            <h3 :id="`study-${study.slug}`">
              <a :href="`/work/${study.slug}/`">{{ study.title }}</a>
            </h3>
            <p class="study__tagline">{{ study.tagline }}</p>
            <p class="study__summary">{{ study.summary }}</p>
            <a :href="`/work/${study.slug}/`" class="button button--primary study__cta">
              Read the case study<span class="visually-hidden"> about {{ study.title }}</span>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M5 12h14" /><path d="M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </article>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.lead {
  max-width: 640px;
  margin-top: 20px;
  font-size: 19px;
  color: var(--muted);
}

.list {
  display: grid;
  gap: 28px;
  margin: 48px 0 0;
  padding: 0;
  list-style: none;
}

.study {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  background: var(--surface);
  border: 1px solid var(--line);
}

.study__media {
  display: block;
  background: var(--surface-2);
}

.study__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top left;
}

.study__media--contain {
  display: flex;
  align-items: center;
}

.study__media--contain img {
  height: auto;
  object-fit: contain;
}

.study__body {
  display: flex;
  flex-direction: column;
  padding: clamp(24px, 4vw, 48px);
}

.study__meta {
  margin-bottom: 16px;
  font-size: 13px;
  color: var(--accent);
}

h3 {
  font-size: clamp(28px, 3vw, 40px);
  font-weight: 900;
  line-height: 1.05;
  letter-spacing: -0.02em;
}

h3 a {
  text-decoration: none;
}

h3 a:hover {
  text-decoration: underline;
}

.study__tagline {
  margin-top: 16px;
  font-size: 19px;
  font-weight: 600;
  line-height: 1.4;
}

.study__summary {
  margin-top: 12px;
  color: var(--muted);
}

.study__cta {
  align-self: flex-start;
  margin-top: 28px;
}

@media (max-width: 860px) {
  .study {
    grid-template-columns: 1fr;
  }

  .study__media img {
    aspect-ratio: 16 / 10;
  }
}
</style>
