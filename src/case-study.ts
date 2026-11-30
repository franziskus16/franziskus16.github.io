import "@fontsource-variable/archivo";
import "@fontsource/jetbrains-mono/400.css";
import "./style.css";
import { createApp } from "vue";
import CaseStudyPage from "./CaseStudyPage.vue";

/** Each case study has its own HTML page under /work/<slug>/ that sets data-slug on #app. */
const root = document.getElementById("app")!;

createApp(CaseStudyPage, { slug: root.dataset.slug ?? "" }).mount(root);
