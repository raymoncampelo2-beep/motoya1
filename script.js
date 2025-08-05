// Contador simple con JavaScript vanilla
let count = 0

const counterElement = document.getElementById("counter")
const decreaseBtn = document.getElementById("decrease")
const increaseBtn = document.getElementById("increase")
const resetBtn = document.getElementById("reset")

function updateCounter() {
  counterElement.textContent = count
}

decreaseBtn.addEventListener("click", () => {
  count--
  updateCounter()
})

increaseBtn.addEventListener("click", () => {
  count++
  updateCounter()
})

resetBtn.addEventListener("click", () => {
  count = 0
  updateCounter()
})

// Guardar en localStorage
function saveCount() {
  localStorage.setItem("counter", count)
}

function loadCount() {
  const saved = localStorage.getItem("counter")
  if (saved) {
    count = Number.parseInt(saved)
    updateCounter()
  }
}

// Cargar al iniciar
loadCount()

// Guardar en cada cambio
decreaseBtn.addEventListener("click", saveCount)
increaseBtn.addEventListener("click", saveCount)
resetBtn.addEventListener("click", saveCount)
