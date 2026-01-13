const maxPlayers = 5
const minPlayers = 2

let players = []
let currentIndex = -1
let started = false

// DOM
const nameInput = document.getElementById('playerName')
const addBtn = document.getElementById('addBtn')
const startBtn = document.getElementById('startBtn')
const playerList = document.getElementById('playerList')
const setupMsg = document.getElementById('setupMsg')
const currentBox = document.getElementById('currentBox')
const nextBtn = document.getElementById('nextBtn')

function render() {
  playerList.innerHTML = ''
  players.forEach((p, i) => {
    const li = document.createElement('li')
    li.textContent = p
    if (started && i === currentIndex) li.classList.add('current')
    // allow clicking a player to make it their turn (only after start)
    li.addEventListener('click', () => {
      if (!started) return
      currentIndex = i
      updateState()
    })
    playerList.appendChild(li)
  })

  if (!started) {
    currentBox.textContent = `Waiting to start — ${players.length} player(s)`
    nextBtn.disabled = true
  } else {
    currentBox.textContent = `Current: ${players[currentIndex]}`
    nextBtn.disabled = false
  }

  // controls availability
  addBtn.disabled = started || players.length >= maxPlayers
  startBtn.disabled = started || players.length < minPlayers
}

function updateState(){
  // wrap currentIndex
  if (players.length === 0) {
    currentIndex = -1
    started = false
  } else {
    currentIndex = ((currentIndex % players.length) + players.length) % players.length
  }
  render()
}

addBtn.addEventListener('click', () => {
  const name = nameInput.value.trim() || `Player ${players.length + 1}`
  if (players.length >= maxPlayers) {
    setupMsg.textContent = 'Max 5 players.'
    return
  }
  players.push(name)
  nameInput.value = ''
  setupMsg.textContent = ''
  updateState()
})

startBtn.addEventListener('click', () => {
  if (players.length < minPlayers) {
    setupMsg.textContent = 'Add at least 2 players to start.'
    return
  }
  started = true
  currentIndex = 0
  setupMsg.textContent = ''
  updateState()
})

nextBtn.addEventListener('click', () => {
  if (!started) return
  currentIndex = (currentIndex + 1) % players.length
  updateState()
})

// keyboard: Enter to add
nameInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addBtn.click()
})

// initial render
render()
