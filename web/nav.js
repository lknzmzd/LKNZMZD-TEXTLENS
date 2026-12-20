const menu = document.getElementById('menu')
const nav = document.getElementById('nav')
function expand(open) {
  menu.setAttribute('aria-expanded', String(open))
  nav.classList.toggle('open', open)
}
menu.onclick = () => expand(!nav.classList.contains('open'))
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    expand(false)
    menu.focus()
  }
})
document.addEventListener('click', (event) => {
  if (!menu.contains(event.target)) expand(false)
  if (event.target.closest('[data-zip]')) document.getElementById('download').showModal()
})
