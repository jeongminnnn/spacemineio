window.addEventListener('DOMContentLoaded', () => {
    {
        const productSwiper = new Swiper('.swiper', {
            observer: true,
            runCallbacksOnInit: true,
            observer: true,
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            pagination: {
                el: '.swiper-pagination',
                type: "progressbar"
            },
        });
        productSwiper.updateSize();
        productSwiper.updateSlides();
        productSwiper.updateProgress();
        productSwiper.updateSlidesClasses();
        productSwiper.slideTo(0);
        productSwiper.scrollbar.updateSize();
    }
})

function newsClick(thiss) {

    document.querySelectorAll('.news__list li').forEach( el => {
        el.classList.remove('active')
    })
    thiss.classList.add('active')

    const filter = thiss.dataset.value
    const slideLi = document.querySelectorAll('.swiper-slide')
    const slideLiSel = document.querySelectorAll(`.swiper-slide${filter}`)

    slideLi.forEach( ele => ele.classList.add('isNone'))
    slideLiSel.forEach( ele => ele.classList.remove('isNone'))
}