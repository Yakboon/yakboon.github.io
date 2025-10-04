<template>
  <section id="about" class="section section-alt">
    <div class="about-content">
      <h2 class="section-title">About Me</h2>
      <p class="section-description">
        I'm a third-year university student passionate about designing beautiful and functional digital experiences. 
        I focus on creating user-centered interfaces with clean aesthetics, and I enjoy exploring design systems, 
        accessibility, and the psychology of user interaction. I am eager to gain real-world experience and contribute 
        to impactful design projects.
      </p>

      <div class="skills-grid">
        <div class="skill-card">
          <div class="skill-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="16,18 22,12 16,6"></polyline>
              <polyline points="8,6 2,12 8,18"></polyline>
            </svg>
          </div>
          <h3 class="skill-title">Development</h3>
          <p class="skill-description">
            I've spent a year learning and practicing front-end development out of personal passion.
          </p>
        </div>

        <div class="skill-card">
          <div class="skill-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
            </svg>
          </div>
          <h3 class="skill-title">Design</h3>
          <p class="skill-description">
            User-centered design with a focus on accessibility and beautiful interfaces.
          </p>
        </div>

        <div class="skill-card">
          <div class="skill-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="13,2 3,14 12,14 11,22 21,10 12,10 13,2"></polygon>
            </svg>
          </div>
          <h3 class="skill-title">Performance</h3>
          <p class="skill-description">
            Optimized solutions that are fast, scalable, and maintainable.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'About'
}
</script>