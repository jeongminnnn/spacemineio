let productSwiper;

window.addEventListener('DOMContentLoaded', () => {
    
    productSwiper = new Swiper('.swiper', {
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
})

function newsClk(thiss) {

    // news__list bg 변경
    const listLi = document.querySelectorAll('.news__list li')
    listLi.forEach( (ele) => {
        ele.classList.remove('active')
    })
    thiss.classList.add('active')

    // swiper filtering
    const filter = thiss.dataset.value;
    const slideLi = document.querySelectorAll(`.swiper-slide`);
    const slideLiSel = document.querySelectorAll(`.swiper-slide${filter}`);

    slideLi.forEach( (ele) => {

        ele.style.display = 'none'
    })
    slideLiSel.forEach( (ele) => {

        ele.style.display = ''
    })

    productSwiper.updateSize();
    productSwiper.updateSlides();
    productSwiper.updateProgress();
    productSwiper.updateSlidesClasses();
    productSwiper.slideTo(0);
    productSwiper.scrollbar.updateSize();

    return false;
}