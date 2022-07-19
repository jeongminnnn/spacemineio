window.addEventListener('DOMContentLoaded', () => {

    drawSection.footerCopy()

    // ham-btn class 추가
    document.querySelector('.ham-btn').addEventListener('click', addEventHandler.headerBtn)
})

const drawSection = {
    footerCopy: () => {
        const thisYear = document.querySelector('.copy-year')
        thisYear.textContent = new Date().getFullYear()
    }
}

const addEventHandler = {
    headerBtn: () => {
        document.querySelector('.ham-btn').parentElement.classList.toggle('active')
    }
}

// HEADER
window.onwheel = e => {

    let scroll = window.scrollY
    const headerEl = document.querySelector('header')

    if(scroll > 0) {
        if(e.deltaY >= 0) {

            headerEl.classList.add('header-hidden')
            headerEl.classList.remove('header-show')
        } else {

            headerEl.classList.add('header-show')
            headerEl.classList.remove('header-hidden')
        }
    } else {
        headerEl.classList.remove('header-show')
    }
}