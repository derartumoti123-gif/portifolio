// Renders profile, skills and projects from js/projects-data.js into index.html.
// Keeping data separate means next session we can swap this import for a database query.
import { profile, skills, projects } from "./projects-data.js";

const $ = (selector) => document.querySelector(selector);

function renderProfile() {
  document.title = `${profile.name} — ${profile.role}`;
  $("#hero-name").textContent = profile.name;
  $("#hero-role").textContent = profile.role;
  $("#hero-tagline").textContent = profile.tagline;
  $("#about-bio").textContent = profile.bio;
  $("#contact-text").textContent = `Open to frontend practice, campus team projects, and feedback. Reach me at ${profile.email}.`;

  const emailLink = $("#contact-email");
  emailLink.href = `mailto:${profile.email}`;

  // Optional links: hidden until filled in, so there are no broken buttons
  if (profile.cv) {
    const cvLink = $("#cv-link");
    cvLink.href = profile.cv;
    cvLink.hidden = false;
  }
  if (profile.telegram) {
    const telegramLink = $("#contact-telegram");
    telegramLink.href = `https://t.me/${profile.telegram.replace(/^@/, "")}`;
    telegramLink.hidden = false;
  }
  if (profile.github) {
    const githubLink = $("#contact-github");
    githubLink.href = profile.github;
    githubLink.hidden = false;
  }

  $("#footer-copy").textContent = `© ${profile.year} ${profile.name}`;
}

function renderSkills() {
  const list = $("#skills-grid");
  skills.forEach((skill) => {
    const item = document.createElement("li");
    item.className = "skill-tag";
    item.textContent = skill;
    list.append(item);
  });
}

function createLink(label, url, primary) {
  if (url) {
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = `${label} ↗`;
    if (primary) link.className = "accent";
    return link;
  }
  const placeholder = document.createElement("span");
  placeholder.className = "disabled";
  placeholder.textContent = `${label} (soon)`;
  return placeholder;
}

function createProjectCard(project) {
  const card = document.createElement("article");
  card.className = "card project-card";

  const top = document.createElement("div");
  top.className = "project-top";

  const icon = document.createElement("span");
  icon.className = "project-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = project.icon || "✦";

  const status = document.createElement("span");
  status.className = "status";
  status.textContent = project.status || "Project";

  top.append(icon, status);

  const title = document.createElement("h3");
  title.textContent = project.title;

  const impact = document.createElement("p");
  impact.className = "project-impact";
  impact.textContent = project.impact;

  const tags = document.createElement("div");
  tags.className = "tags";
  (project.tags || []).forEach((text) => {
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = text;
    tags.append(tag);
  });

  const links = document.createElement("div");
  links.className = "project-links";
  links.append(createLink("Live", project.live, true), createLink("GitHub", project.github));

  card.append(top, title, impact, tags, links);
  return card;
}

function renderProjects() {
  const grid = $("#projects-grid");
  projects.forEach((project) => grid.append(createProjectCard(project)));

  $("#projects-note").textContent =
    "Three starter projects below — swap in your own builds and add Live / GitHub links as you ship them.";
}

renderProfile();
renderSkills();
renderProjects();
