import './style.css'

const app = document.querySelector('#app')

const photos = [
  'https://images.unsplash.com/photo-1604719312566-8912e9c8a213?auto=format&fit=crop&w=1200&q=90',
  'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=1200&q=90',
  'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=90',
  'https://images.unsplash.com/photo-1543168256-418811576931?auto=format&fit=crop&w=1200&q=90'
]

const photo = photos[0]

let settings = { sound: true, vibration: true, quality: 'High', language: 'العربية' }
try {
  settings = { ...settings, ...JSON.parse(localStorage.getItem('dz-settings') || '{}') }
} catch {}

app.innerHTML = `
<div class="app">
  <header class="topbar">
    <div class="logo"><span>DZ</span> STUDIOS <small>ALGERIAN GAME STUDIO</small></div>
    <div class="online"><i></i> SYSTEM ONLINE</div>
  </header>

  <main class="layout">
    <section class="hero">
      <div class="photo-grid">
        <img src="${photos[0]}" alt="Modern supermarket interior">
        <img src="${photos[1]}" alt="Supermarket shopping aisles">
        <img src="${photos[2]}" alt="Fresh supermarket products">
        <img src="${photos[3]}" alt="Supermarket shopping area">
      </div>
      <div class="shade"></div>
      <div class="hero-text">
        <div class="eyebrow">DZ STUDIOS ORIGINAL</div>
        <h1>DZ<br><span>SUPERMARKET</span></h1>
        <p>BUILD YOUR STORE. MANAGE YOUR WORLD.</p>
        <div class="status">● PROJECT IN DEVELOPMENT</div>
      </div>
      <div class="hero-caption">A NEW ALGERIAN GAMING EXPERIENCE</div>
      <div class="hero-tag">FOUR WORLDS. ONE BUSINESS.</div>
    </section>

    <aside class="sidebar">
      <div class="profile"><div class="avatar">DZ</div><div><b>PLAYER</b><small>Welcome to DZ Studios</small></div></div>
      <button class="play" id="play">▶ &nbsp; PLAY NOW</button>
      <button class="nav active" id="home">⌂ <span>HOME</span></button>
      <button class="nav" id="settingsBtn">⚙ <span>SETTINGS</span></button>
      <button class="nav" id="aboutBtn">ⓘ <span>ABOUT</span></button>
      <div class="footer">MADE IN <b>ALGERIA 🇩🇿</b><small>DZ STUDIOS • 2026</small></div>
    </aside>
  </main>

  <section class="panel hidden" id="settingsPanel">
    <div class="dialog">
      <div class="dialog-head"><div><small>DZ STUDIOS</small><h2>SETTINGS</h2></div><button class="close" id="closeSettings">✕</button></div>
      <label>Sound <input type="checkbox" id="sound"></label>
      <label>Vibration <input type="checkbox" id="vibration"></label>
      <label>Graphics quality
        <select id="quality"><option>Low</option><option>Medium</option><option>High</option><option>Ultra</option></select>
      </label>
      <label>Language
        <select id="language"><option>العربية</option><option>English</option><option>Français</option></select>
      </label>
      <button class="save" id="save">SAVE SETTINGS</button>
      <p id="saved"></p>
    </div>
  </section>

  <section class="panel hidden" id="aboutPanel">
    <div class="dialog">
      <div class="dialog-head"><h2>ABOUT DZ STUDIOS</h2><button class="close" id="closeAbout">✕</button></div>
      <p>Independent game development from Algeria.</p>
      <p>DZ SUPERMARKET is our simulation game project.</p>
      <p class="status">● DEVELOPMENT IN PROGRESS</p>
    </div>
  </section>

  <section class="cinema hidden" id="cinema">
    <img src="${photo}" class="cinema-img" alt="Supermarket cinematic intro">
    <div class="cinema-shade"></div>
    <div class="cinema-top">DZ STUDIOS ORIGINAL PRESENTS</div>
    <div class="cinema-title"><small>WELCOME TO YOUR WORLD</small><h2>DZ SUPERMARKET</h2><p>YOUR BUSINESS. YOUR STORY.</p></div>
    <div class="cinema-bottom"><div class="progress"><i></i></div><span>INTRODUCTION</span></div>
    <button class="skip" id="skip">SKIP INTRO »</button>
  </section>

  <section class="game-screen hidden" id="gameScreen">
    <img src="${photo}" alt="Supermarket" class="game-bg">
    <div class="game-content">
      <small>DZ STUDIOS • PROJECT 001</small>
      <h2>DZ SUPERMARKET</h2>
      <p>اللعبة ما زالت قيد التطوير. هذه واجهة المشروع.</p>
      <button id="backHome">BACK TO HOME</button>
    </div>
  </section>
</div>`

const $ = id => document.getElementById(id)
const show = id => $(id).classList.remove('hidden')
const hide = id => $(id).classList.add('hidden')

function closePanels() {
  hide('settingsPanel')
  hide('aboutPanel')
}

$('sound').checked = settings.sound
$('vibration').checked = settings.vibration
$('quality').value = settings.quality
$('language').value = settings.language

$('settingsBtn').onclick = () => { closePanels(); show('settingsPanel') }
$('aboutBtn').onclick = () => { closePanels(); show('aboutPanel') }
$('home').onclick = closePanels
$('closeSettings').onclick = () => hide('settingsPanel')
$('closeAbout').onclick = () => hide('aboutPanel')

$('save').onclick = () => {
  settings = {
    sound: $('sound').checked,
    vibration: $('vibration').checked,
    quality: $('quality').value,
    language: $('language').value
  }
  localStorage.setItem('dz-settings', JSON.stringify(settings))
  $('saved').textContent = '✓ SETTINGS SAVED'
}

let introTimer
function finishIntro() {
  clearTimeout(introTimer)
  hide('cinema')
  show('gameScreen')
}

$('play').onclick = () => {
  closePanels()
  hide('gameScreen')
  show('cinema')
  introTimer = setTimeout(finishIntro, 10000)
}
$('skip').onclick = finishIntro
$('backHome').onclick = () => hide('gameScreen')
