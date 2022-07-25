gsap.registerPlugin(ScrollTrigger)
let imgSwiper

window.addEventListener('resize', detectMediaSize, false);
window.addEventListener('DOMContentLoaded', () => {

  // cont__title
  document.querySelector('.default').classList.remove('default')

  // cont_pro
  imgSwiper = new Swiper('.swiper-img .swiper', swiperEventHandler.imgOnload);
  txtSwiper = new Swiper('.swiper-txt .swiper', swiperEventHandler.txtOnload);
  imgSwiper.controller.control = txtSwiper

  detectMediaSize()
})

function detectMediaSize() {
  // cont_func
  if(matchMedia('screen and (min-width: 850px)').matches) {
    document.querySelector('.cont__func').addEventListener('mouseleave', funcEventHandler.ulMouseout)
    document.querySelectorAll('.cont__func li').forEach( el => {
      el.addEventListener('mouseenter', funcEventHandler.liMouseenter)
    })
  }
}

const swiperEventHandler = {
  imgOnload: {
    effect: "coverflow",
    coverflowEffect: {
      rotate: 50,
      stretch: 0,
      depth: 100,
      modifier: 1,
      slideShadows: true,
    },
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: 1,
    observer: true,
    runCallbacksOnInit: true,
    loop: true,
    spaceBetween: -50,
    breakpoints: {
      850: {
        slidesPerView: 3,
      },
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
  },
  txtClass: () => {
    const activeEl = document.querySelector('.swiper-slide-active img').alt
    const prevEl = document.querySelector('.swiper-slide-prev img').alt
    const nextEl = document.querySelector('.swiper-slide-next img').alt
    
    document.querySelector(`#${activeEl}`).className = 'active'
    document.querySelector(`#${prevEl}`).className = 'prev'
    document.querySelector(`#${nextEl}`).className = 'next'
  },
  txtOnload: {
    centeredSlides: true,
    slidesPerView: 1,
    observer: true,
    loop: true,
    breakpoints: {
      850: {
        slidesPerView: 3,
      },
    },
  },
}

// CONT_KEYWORDS
{
    gsap.to(".cont__intro .txt", {
      scrollTrigger: {
        trigger: ".cont__intro", 
        toggleActions: "resume pause reset pause",
        start: "top",
        scrub: true,
      },
      width: '100vw',
      duration: 2,
    })
    
    gsap.to(".keywords-title p", {
        scrollTrigger: {
            trigger: ".cont__keywords", 
            toggleActions: "resume pause reset pause",
            start: "top",
            scrub: true,
        },
        x: '-15%',
        y: '-30%',
        duration: 1,
    })
}

const contFuncEl = document.querySelector('.cont__func')
const h4BackEl = document.querySelector('.txt-back')
const funcEventHandler = {
  liMouseenter: e => {
    contFuncEl.style.backgroundImage = `url('/product/img/func_${e.target.id}.jpg')`
  },
  ulMouseout: () => {
    contFuncEl.style.backgroundImage = `url('/product/img/func_bg.jpg')`
  }
}

{
  const boxes = gsap.utils.toArray('.box');
  boxes.forEach(box => {
    const anim = gsap.to(box, { x: 300, paused: true });
    
    ScrollTrigger.create({
      trigger: box,
      start: "center 70%",
      onEnter: () => anim.play()
    });
    
    ScrollTrigger.create({
      trigger: box,
      start: "top bottom",
      onLeaveBack: () => anim.pause(0)
    });
  });
}

// GSAP
ScrollTrigger.matchMedia({

  "(min-width: 850px)": () => {

    const contPro = gsap.timeline({
      scrollTrigger: {
        trigger: ".cont__pro.fixed",
        toggleActions: "restart none reverse none",
        pin: ".cont__pro.fixed h2",
        start: "top center",
        end: "bottom center",
      }, 
    })
    const contContact = gsap.timeline({
      scrollTrigger: {
        trigger: ".cont__contact",
        start: "top center",
        end: "bottom center",
        scrub: true,
      }, 
    })

    contPro.to(".cont__pro.fixed h2", {
      opacity: 1,
      ease: 'ease-in-out',
      duration: 1, 
      scale: 1,
    })
    contContact.to(".contact-img img", {
      duration: 1, 
      scale: .9,
      rotateY: 3,
      opacity: 1,
    })
  }
})