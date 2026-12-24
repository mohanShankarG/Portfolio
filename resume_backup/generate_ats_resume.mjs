import fs from 'node:fs';
import path from 'node:path';
import {
  personalInfo,
  professionalSummary,
  skillsData,
  experienceData,
  projectsData,
  resumeProjectDescriptions,
  educationData,
  achievementsData,
} from '../src/data/portfolioData.js';

const esc = (s = '') =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

const techAchievements = achievementsData.filter((a) => a.category !== 'sports');

const skillsHtml = Object.values(skillsData)
  .map(
    (cat) =>
      `<p class="skill-line"><strong>${esc(cat.title)}:</strong> ${esc(cat.skills.join(', '))}</p>`
  )
  .join('\n');

const experienceHtml = experienceData
  .map(
    (exp) => `
    <div class="entry">
      <div class="entry-head">
        <div class="entry-title">${esc(exp.role)} — ${esc(exp.company)} (${esc(exp.type)})</div>
        <div class="entry-date">${esc(exp.period)}</div>
      </div>
      <div class="entry-sub">${esc(exp.location)}</div>
      <ul>
        ${exp.highlights.map((h) => `<li>${esc(h)}</li>`).join('\n        ')}
      </ul>
    </div>`
  )
  .join('\n');

const resumePriority = [
  'road-condition-intelligence',
  'vehicle-detection',
  'gujmarg',
  'road-asset-detection',
  'nirupaa',
  'crm-sap',
  'smart-wheelchair',
  'elderly-care-robot',
];

const orderedProjects = [...projectsData].sort((a, b) => {
  const ia = resumePriority.indexOf(a.id);
  const ib = resumePriority.indexOf(b.id);
  return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
});

const projectsHtml = orderedProjects
  .map((proj) => {
    const displayTitle = proj.resumeTitle || proj.fullTitle || proj.title;
    const stackList = (proj.resumeStack || proj.tech).slice(0, 7);
    const descText = resumeProjectDescriptions[proj.id] || proj.description;
    const bodyHtml = proj.resumeBullets?.length
      ? `<ul>\n        ${proj.resumeBullets.slice(0, 4).map((b) => `<li>${esc(b)}</li>`).join('\n        ')}\n      </ul>`
      : `<p class="proj-desc">${esc(descText)}</p>`;
    const dateHtml = proj.period
      ? `<div class="entry-date">${esc(proj.period)}</div>`
      : '';
    return `
    <div class="entry project-entry">
      <div class="entry-head">
        <div class="entry-title">${esc(displayTitle)} <span class="tag">[${esc(proj.projectType)}]</span></div>
        ${dateHtml}
      </div>
      ${bodyHtml}
      <p class="tech-line"><strong>Stack:</strong> ${esc(stackList.join(', '))}</p>
    </div>`;
  })
  .join('\n');

const educationHtml = educationData
  .map(
    (edu) => `
    <div class="entry-head edu-row">
      <div><strong>${esc(edu.degree)}</strong> — ${esc(edu.institution)}, ${esc(edu.location)}</div>
      <div class="entry-date">${esc(edu.period)}</div>
    </div>`
  )
  .join('\n');

const achievementsHtml = techAchievements
  .map((ach) => `<li><strong>${esc(ach.title)}</strong> — ${esc(ach.issuer)}</li>`)
  .join('\n        ');

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${esc(personalInfo.name)} - Resume</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 10mm 13.5mm;
    }
    * {
      box-sizing: border-box;
      hyphens: none;
      -webkit-hyphens: none;
      word-break: normal;
      overflow-wrap: break-word;
    }
    body {
      margin: 0;
      padding: 0;
      font-family: Arial, Helvetica, sans-serif;
      font-size: 10pt;
      line-height: 1.36;
      color: #111827;
      background: #ffffff;
    }
    a {
      color: #0369a1;
      text-decoration: underline;
    }
    header {
      border-bottom: 1.5pt solid #0f172a;
      padding-bottom: 7pt;
      margin-bottom: 11pt;
    }
    h1 {
      margin: 0 0 2pt 0;
      font-size: 22pt;
      font-weight: 700;
      color: #0f172a;
      letter-spacing: -0.2pt;
    }
    .subtitle {
      font-size: 10.6pt;
      font-weight: 600;
      color: #0369a1;
      margin: 0 0 4.5pt 0;
    }
    .contact {
      font-size: 9.4pt;
      color: #334155;
      line-height: 1.45;
    }
    .contact-links {
      margin-top: 1pt;
    }
    section {
      margin-bottom: 8.5pt;
    }
    h2 {
      font-size: 12.5pt;
      font-weight: 700;
      letter-spacing: 0.4pt;
      text-transform: uppercase;
      color: #0f172a;
      border-bottom: 0.75pt solid #cbd5e1;
      padding-bottom: 2pt;
      margin: 0 0 6pt 0;
      break-after: avoid;
    }
    p {
      margin: 0 0 3pt 0;
    }
    .skill-line {
      margin: 0 0 2.5pt 0;
      font-size: 9.8pt;
      line-height: 1.34;
    }
    .entry {
      margin-bottom: 9pt;
      break-inside: avoid;
    }
    .project-entry {
      margin-bottom: 5.2pt;
    }
    .entry-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 10pt;
    }
    .entry-title {
      font-size: 10.2pt;
      font-weight: 700;
      color: #0f172a;
    }
    .tag {
      font-weight: 400;
      font-size: 9pt;
      color: #475569;
    }
    .entry-date {
      font-size: 9.2pt;
      font-weight: 600;
      color: #334155;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .entry-sub {
      font-size: 9.2pt;
      color: #475569;
      margin: 0.5pt 0 2.5pt 0;
    }
    ul {
      margin: 1.5pt 0 2.5pt 0;
      padding-left: 14pt;
    }
    li {
      margin-bottom: 1.7pt;
      font-size: 9.8pt;
      line-height: 1.33;
    }
    .proj-desc {
      font-size: 9.8pt;
      line-height: 1.32;
      margin: 1.5pt 0 1.5pt 0;
    }
    .tech-line {
      font-size: 9pt;
      color: #334155;
      margin: 1pt 0 0 0;
    }
    .edu-row {
      font-size: 9.8pt;
      margin-bottom: 3pt;
      break-inside: avoid;
    }
    .page-break {
      page-break-before: always;
      break-before: page;
    }
  </style>
</head>
<body>
  <header>
    <h1>${esc(personalInfo.name)}</h1>
    <p class="subtitle">${esc(personalInfo.title)}</p>
    <div class="contact">
      <div>${esc(personalInfo.location)} | ${esc(personalInfo.phone)} | <a href="mailto:${esc(personalInfo.email)}">${esc(personalInfo.email)}</a></div>
      <div class="contact-links">
        <a href="${esc(personalInfo.portfolioUrl)}">Portfolio</a> |
        <a href="${esc(personalInfo.linkedin)}">LinkedIn</a> |
        <a href="${esc(personalInfo.github)}">GitHub</a>
      </div>
    </div>
  </header>

  <section>
    <h2>Professional Summary</h2>
    <p>${esc(professionalSummary)}</p>
  </section>

  <section>
    <h2>Technical Skills</h2>
    ${skillsHtml}
  </section>

  <section>
    <h2>Work Experience</h2>
    ${experienceHtml}
  </section>

  <section class="page-break">
    <h2>Projects</h2>
    ${projectsHtml}
  </section>

  <section>
    <h2>Education</h2>
    ${educationHtml}
  </section>

  <section>
    <h2>Certifications &amp; Achievements</h2>
    <ul>
      ${achievementsHtml}
    </ul>
  </section>
</body>
</html>
`;

const outHtml = path.resolve('resume_backup', 'resume_ats.html');
fs.writeFileSync(outHtml, html, 'utf8');
console.log('Generated:', outHtml, `(${html.length} bytes)`);
