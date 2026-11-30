import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import App from "./App.vue";
import CaseStudyPage from "./CaseStudyPage.vue";
import { caseStudies, experience, profile, projects } from "./data/content";

describe("portfolio page", () => {
  const wrapper = mount(App);

  it("has a single h1 and a heading for every section", () => {
    expect(wrapper.findAll("h1")).toHaveLength(1);
    const headings = wrapper.findAll("h2").map((h) => h.text());
    expect(headings).toEqual(
      expect.arrayContaining(["Case studies", "Selected projects", "Experience", "What I do", "About", "Get in touch"]),
    );
  });

  it("links every case study to its own page", () => {
    const studies = wrapper.findAll("#work article");
    expect(studies).toHaveLength(caseStudies.length);

    caseStudies.forEach((study, index) => {
      const card = studies[index]!;
      expect(card.find("h3").text()).toBe(study.title);
      const hrefs = card.findAll("a").map((a) => a.attributes("href"));
      expect(hrefs.every((href) => href === `/work/${study.slug}/`)).toBe(true);
    });
  });

  it("shows every project with its code and demo links", () => {
    const cards = wrapper.findAll("#projects article");
    expect(cards).toHaveLength(projects.length);

    projects.forEach((project, index) => {
      const card = cards[index]!;
      expect(card.find("h3").text()).toBe(project.title);
      const hrefs = card.findAll("a").map((a) => a.attributes("href"));
      expect(hrefs).toEqual([project.code, project.demo]);
      expect(card.find("img").attributes("alt")).toBe(project.imageAlt);
    });
  });

  it("lists the experience in order, marking the current job", () => {
    const jobs = wrapper.findAll(".job");
    expect(jobs).toHaveLength(experience.length);
    expect(jobs[0]!.find(".job__period--current").exists()).toBe(true);
  });

  it("links to email, LinkedIn, GitHub and the CV", () => {
    const hrefs = wrapper.findAll("a").map((a) => a.attributes("href"));
    expect(hrefs).toEqual(
      expect.arrayContaining([`mailto:${profile.email}`, profile.linkedin, profile.github, profile.cv]),
    );
  });

  it("uses only secure or relative links", () => {
    const hrefs = wrapper.findAll("a").map((a) => a.attributes("href") ?? "");
    for (const href of hrefs) {
      expect(href.startsWith("http://")).toBe(false);
    }
  });
});

describe("case study page", () => {
  it.each(caseStudies)("renders $title with every section", (study) => {
    const page = mount(CaseStudyPage, { props: { slug: study.slug } });

    expect(page.findAll("h1")).toHaveLength(1);
    expect(page.find("h1").text()).toBe(study.title);
    expect(page.findAll("h2").map((h) => h.text())).toEqual(study.sections.map((s) => s.heading));

    const images = page.findAll("img");
    expect(images.every((img) => (img.attributes("alt") ?? "").length > 0)).toBe(true);

    const hrefs = page.findAll("a").map((a) => a.attributes("href"));
    if (study.demo) expect(hrefs).toContain(study.demo);
    if (study.code) expect(hrefs).toContain(study.code);
    expect(hrefs).toContain("/#work");
  });

  it("explains when a case study does not exist", () => {
    const page = mount(CaseStudyPage, { props: { slug: "missing" } });
    expect(page.find("h1").text()).toBe("Case study not found");
  });

  it("has an HTML page for every case study", async () => {
    const { existsSync } = await import("node:fs");
    for (const study of caseStudies) {
      expect(existsSync(`work/${study.slug}/index.html`)).toBe(true);
    }
  });
});
