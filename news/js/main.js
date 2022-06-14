$(document).ready(function () {

    $('.news__list li').on('click', function () {

        // news__list bg 변경
        $('.news__list li').removeClass('active');
        $(this).addClass('active');

        // swiper filtering
        const filter = $(this).attr('data-value');

        $('.swiper-slide').css('display', 'none')
        $('.swiper-slide' + filter).css('display', '')
        

        productSwiper.updateSize();
        productSwiper.updateSlides();
        productSwiper.updateProgress();
        productSwiper.updateSlidesClasses();
        productSwiper.slideTo(0);
        productSwiper.scrollbar.updateSize();

        return false;
    });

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
});