document.addEventListener('DOMContentLoaded', () => {
    document.querySelector('header .hamburger').addEventListener('click', () => {
    document.querySelector('header ul').classList.toggle('open')
})

document.querySelectorAll('header ul li a').forEach(item => {
    item.addEventListener('click', () => {
        document.querySelector('header ul').classList.remove('open')
    })
})

document.querySelector('#scrollToTop').addEventListener('click', () => {
    window.scrollTo({
        top: 0
    })
})

window.addEventListener('scroll', () => {
    if(window.scrolly > 300) {
        document.querySelector('#scrollToTop').style.display = 'block'
    } else {
        document.querySelector('#scrollToTop').style.display = ''
    }
})
})