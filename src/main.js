import './style.css'

document.querySelector('#app').innerHTML = `
  <div class="app-shell">
    <header class="topbar">
      <a class="brand" href="#">
        <span class="brand-mark">DZ</span>
        <span class="brand-name">DZ <b>STUDIOS</b><small>ALGERIAN GAME DEVELOPMENT</small></span>
      </a>
      <button class="menu-btn" id="menuBtn">☰</button>
    </header>

    <main>
      <section class="hero">
        <div class="hero-glow"></div>
        <div class="hero-content">
          <div class="eyebrow"><i></i> INDEPENDENT GAME STUDIO</div>
          <h1>WE CREATE<br><span>WORLDS.</span></h1>
          <p class="hero-desc">From Algeria to the world.<br>Our imagination has no limits.</p>
          <a class="explore-btn" href="#games">EXPLORE OUR WORLD <span>↗</span></a>
        </div>
        <div class="hero-side">EST. 2026 <span>•</span> ALGERIA</div>
        <div class="hero-bottom"><span>01</span><div></div><span>WELCOME TO THE FUTURE</span></div>
      </section>

      <section class="games-section" id="games">
        <div class="section-heading">
          <div><span class="section-kicker">OUR UNIVERSE</span><h2>FEATURED <span>PROJECT</span></h2></div>
          <span class="project-count">01 / 01</span>
        </div>

        <article class="game-card">
          <div class="game-art">
            <div class="art-sun"></div>
            <div class="art-building"><span>DZ</span><b>SUPERMARKET</b></div>
            <div class="art-road"></div>
            <span class="art-label">A NEW EXPERIENCE</span>
            <span class="art-version">PROJECT 001</span>
          </div>
          <div class="game-info">
            <div class="game-meta"><span>SIMULATION</span><span>•</span><span>OPEN WORLD</span></div>
            <h3>DZ SUPERMARKET</h3>
            <p>Build your business. Create your story. Welcome to your world.</p>
            <button class="play-btn" id="playBtn"><span>▶</span> PLAY GAME</button>
            <div class="coming-note"><i></i> DEVELOPMENT IN PROGRESS</div>
          </div>
        </article>
      </section>

      <section class="studio-strip">
        <span>MADE IN ALGERIA</span><b>✳</b>
        <span>BUILT WITH PASSION</span><b>✳</b>
        <span>POWERED BY IMAGINATION</span>
      </section>
    </main>

    <footer><span>© 2026 DZ STUDIOS</span><span>ALGERIA 🇩🇿</span><span>VERSION 1.0</span></footer>
  </div>
`

document.querySelector('#playBtn').addEventListener('click', () => {
  const btn = document.querySelector('#playBtn')
  btn.innerHTML = '<span>✓</span> GAME IN DEVELOPMENT'
  btn.classList.add('selected')
})

document.querySelector('#menuBtn').addEventListener('click', () => {
  document.querySelector('#games').scrollIntoView({ behavior: 'smooth' })
})
