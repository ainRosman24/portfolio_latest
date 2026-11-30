<script setup>
import { person, experience, projects, skills, education, certifications } from './data.js'
</script>

<template>
  <header class="bar">
    <a class="brand" href="#top">{{ person.name }}</a>
    <nav aria-label="Sections">
      <a href="#experience">Experience</a>
      <a href="#projects">Projects</a>
      <a href="#skills">Skills</a>
      <a href="#education">Education</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>

  <main id="top">
    <section class="hero">
      <p class="role">{{ person.title }}</p>
      <h1>{{ person.name }}</h1>
      <p class="intro">{{ person.intro }}</p>
      <p class="recent">{{ person.recent }}</p>
      <div class="actions">
        <a class="btn primary" :href="person.resume" download>Download resume</a>
        <a class="btn" href="#contact">Contact me</a>
      </div>
    </section>

    <section id="experience">
      <h2>Experience</h2>
      <ol class="timeline">
        <li v-for="job in experience" :key="job.company + job.when">
          <span class="badge">{{ job.when }}</span>
          <details class="card" :open="job.open">
            <summary>
              <span class="what"><strong>{{ job.title }}</strong><span class="where">{{ job.company }}</span></span>
            </summary>
            <ul class="pts">
              <li v-for="p in job.points" :key="p">{{ p }}</li>
            </ul>
          </details>
        </li>
      </ol>
    </section>

    <section id="projects">
      <h2>Projects</h2>
      <div class="projects">
        <details v-for="p in projects" :key="p.title" class="project">
          <summary>
            <span class="what"><strong>{{ p.title }}</strong><span class="where">{{ p.summary }}</span></span>
            <span class="meta">{{ p.role }} · {{ p.stack }}</span>
          </summary>
          <ul v-if="p.points.length" class="pts">
            <li v-for="pt in p.points" :key="pt">{{ pt }}</li>
          </ul>
          <p v-if="p.links" class="links">
            <a v-for="l in p.links" :key="l.url" :href="l.url" target="_blank" rel="noopener">{{ l.label }}</a>
          </p>
        </details>
      </div>
    </section>

    <section id="skills">
      <h2>Skills</h2>
      <div class="skill-groups">
        <div v-for="s in skills" :key="s.group" class="skill-card">
          <h3>{{ s.group }}</h3>
          <ul class="chips">
            <li v-for="item in s.items" :key="item">{{ item }}</li>
          </ul>
        </div>
      </div>
    </section>

    <section id="education">
      <h2>Education and certifications</h2>
      <div class="skill-groups">
        <div class="skill-card">
          <h3>Education</h3>
          <ul class="pts">
            <li v-for="e in education" :key="e.title"><strong>{{ e.title }}</strong><br />{{ e.place }}, {{ e.when }}</li>
          </ul>
        </div>
        <div class="skill-card">
          <h3>Certifications and training</h3>
          <ul class="pts">
            <li v-for="c in certifications" :key="c.title">{{ c.title }} – {{ c.issuer }}, {{ c.when }}</li>
          </ul>
        </div>
      </div>
    </section>

    <section id="contact">
      <h2>Contact</h2>
      <p>I’m open to new roles. The quickest way to reach me is by email.</p>
      <p class="links">
        <a :href="'mailto:' + person.email">{{ person.email }}</a>
        <a :href="person.linkedin" target="_blank" rel="noopener">LinkedIn</a>
        <a :href="person.github" target="_blank" rel="noopener">GitHub</a>
      </p>
    </section>
  </main>

  <footer>© {{ new Date().getFullYear() }} {{ person.name }}</footer>
</template>