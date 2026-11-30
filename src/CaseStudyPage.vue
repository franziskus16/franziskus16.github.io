<script setup lang="ts">
import { computed } from "vue";
import SiteFooter from "./components/SiteFooter.vue";
import SiteHeader from "./components/SiteHeader.vue";
import { caseStudies } from "./data/content";

const props = defineProps<{ slug: string }>();

const study = computed(() => caseStudies.find((item) => item.slug === props.slug));
const others = computed(() => caseStudies.filter((item) => item.slug !== props.slug));
</script>

<template>
  <a href="#main" class="skip-link">Skip to content</a>
  <SiteHeader />
  <main id="main">
    <article v-if="study" class="study" aria-labelledby="study-title">
      <header class="page intro">
        <a href="/#work" class="back mono">← All case studies</a>
        <h1 id="study-title">{{ study.title }}</h1>
        <p class="tagline">{{ study.tagline }}</p>

        <dl class="facts">
          <div>
            <dt class="mono">Role</dt>
            <dd>{{ study.role }}</dd>
          </div>
          <div>
            <dt class="mono">Type</dt>
            <dd>{{ study.kind }}</dd>
          </div>
          <div>
            <dt class="mono">Stack</dt>
            <dd>{{ study.tags.join(", ") }}</dd>
          </div>
          <div v-if="study.code || study.demo">
            <dt class="mono">Links</dt>
            <dd class="facts__links">
              <a v-if="study.demo" :href="study.demo">Live demo</a>
              <a v-if="study.code" :href="study.code">Code</a>
            </dd>
          </div>
        </dl>
      </header>

      <figure class="page cover">
        <img
          :src="study.cover.src"
          :alt="study.cover.alt"
          :width="study.cover.width"
          :height="study.cover.height"
        />
      </figure>

      <div class="page body">
        <section v-for="(section, index) in study.sections" :key="section.heading" class="block" :aria-labelledby="`section-${index}`">
          <h2 :id="`section-${index}`" class="block__heading">{{ section.heading }}</h2>
          <div class="block__content">
            <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>
            <ul v-if="section.points" class="points">
              <li v-for="point in section.points" :key="point">{{ point }}</li>
            </ul>
            <div v-if="section.images" class="gallery" :class="{
                'gallery--single': section.images.length === 1,
                'gallery--phones': section.images.length > 1 && section.images.every((image) => image.height > image.width),
              }">
              <figure v-for="image in section.images" :key="image.src" :class="{ 'gallery__item--tall': image.height > image.width }">
                <img :src="image.src" :alt="image.alt" :width="image.width" :height="image.height" loading="lazy" />
                <figcaption v-if="image.caption">{{ image.caption }}</figcaption>
              </figure>
            </div>
          </div>
        </section>
      </div>

      <nav class="page next" aria-label="More work">
        <a v-for="other in others" :key="other.slug" :href="`/work/${other.slug}/`" class="button">
          Next: {{ other.title }}
        </a>
        <a href="/#work" class="button button--primary">Back to all work</a>
      </nav>
    </article>

    <section v-else class="page intro" aria-labelledby="missing-title">
      <h1 id="missing-title">Case study not found</h1>
      <p class="tagline"><a href="/#work">See all case studies</a></p>
    </section>
  </main>
  <SiteFooter />
</template>

<style scoped>
.intro {
  padding-block: 64px 48px;
}

.back {
  display: inline-block;
  margin-bottom: 32px;
  font-size: 14px;
  color: var(--subtle);
  text-decoration: none;
}

.back:hover {
  color: var(--ink);
  text-decoration: underline;
}

h1 {
  font-weight: 900;
  font-size: clamp(44px, 7vw, 96px);
  line-height: 0.95;
  letter-spacing: -0.03em;
}

.tagline {
  max-width: 760px;
  margin-top: 28px;
  font-size: clamp(19px, 2vw, 24px);
  line-height: 1.45;
  color: var(--muted);
}

.facts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr));
  gap: 24px 40px;
  margin: 48px 0 0;
  padding-top: 28px;
  border-top: 1px solid var(--line);
}

.facts dt {
  margin-bottom: 6px;
  font-size: 13px;
  color: var(--accent);
}

.facts dd {
  margin: 0;
  color: var(--muted);
}

.facts__links {
  display: flex;
  gap: 20px;
  font-weight: 600;
}

.cover {
  margin-block: 0;
}

.cover img {
  width: 100%;
  height: auto;
  border: 1px solid var(--line);
  background: var(--surface-2);
}

.body {
  padding-block: 40px 40px;
}

.block {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: 24px 64px;
  padding-block: 56px;
  border-bottom: 1px solid var(--line);
}

.block__heading {
  font-size: clamp(26px, 2.6vw, 34px);
  font-weight: 900;
  line-height: 1.1;
  letter-spacing: -0.01em;
}

.block__content {
  display: grid;
  gap: 18px;
  max-width: 720px;
  font-size: 18px;
  color: var(--muted);
}

.points {
  display: grid;
  gap: 12px;
  margin: 4px 0 0;
  padding: 0;
  list-style: none;
}

.points li {
  position: relative;
  padding-left: 24px;
}

.points li::before {
  content: "";
  position: absolute;
  top: 0.65em;
  left: 0;
  width: 10px;
  height: 3px;
  background: var(--accent);
}

.gallery {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 1fr);
  align-items: start;
  gap: 20px;
  margin-top: 12px;
}

.gallery--single {
  grid-template-columns: minmax(0, 260px);
}

.gallery--phones {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.gallery figure {
  margin: 0;
}

.gallery img {
  width: 100%;
  height: auto;
  border: 1px solid var(--line);
}

.gallery figcaption {
  margin-top: 10px;
  font-size: 14px;
  color: var(--subtle);
}

.next {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 16px;
  padding-block: 24px 96px;
}

@media (max-width: 860px) {
  .block {
    grid-template-columns: 1fr;
    padding-block: 40px;
  }

  .gallery {
    grid-template-columns: 1fr;
  }

  .gallery__item--tall {
    max-width: 280px;
  }
}
</style>
