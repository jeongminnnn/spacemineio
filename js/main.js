function init() {

    const path = window.location.pathname;
    // const page = path.split("/").pop();
    // const wrap = document.getElementById('wrap');

    // resize
    window.addEventListener('resize', detectMediaSize, false);
    detectMediaSize(path);

    // header
    path === '/' || path === '/index.html' ? '' : drawHeader();

    // pages
    path === '/' ? drawRoadMap() : '';
}

function detectMediaSize(path) {

    if(window.matchMedia('(min-width: 1007px)').matches) {

        path === '/news/' ? drawNews() : '';
        path!== '/' ? drawFooter('desktop') : '';
    } else {

        path!== '/' ? drawFooter('mob') : ''
    }
}

function drawHeader() {

    const header = document.getElementById('header');
    const headerTpl = `
        <h1>
            <a href="/" title="SpaceMine"><img src="/img/logo.png" alt="SpaceMine"></a>
        </h1>
        <nav id="gnb">
            <h3 class="blind">navArea</h3>
            <ul class="inner">
                <li><a href="/news/" title="news">NEWS</a></li>
                <li><a href="https://spacemine.gitbook.io/spacemine_whitepaper/" title="gitbook">GITBOOK</a></li>
                <li><a href="/team/" title="about_us">ABOUT US</a></li>
                <li><a href="/contact/" title="contact">CONTACT</a></li>
            </ul>
        </nav>
        <p class="mobile" onclick="gnbClk(this);">
            <span class="icon0"></span>
            <span class="icon1"></span>
            <span class="icon2"></span>
        </p>
    `;
    
    header.innerHTML = headerTpl;

    // header add className
    const liEls = document.querySelectorAll('#gnb li a');
    liEls.forEach(function(ele) {

        ele.title === header.className ? 
            ele.classList.add("selected") :
            ''
    });
}

function drawFooter(size) {

    const footer = document.getElementById('footer');

    if(size === 'desktop') {

        let version;
        const snsWrap = `
            <a href="https://t.me/spacemineio" title="telegram">
                <img class="img0" src="/img/footer_sns0.png" alt="sns0">
                <img class="img1" src="/img/footer_sns0_1.png" alt="sns0">
            </a>
            <a href="https://twitter.com/account/access" title="twitter">
                <img class="img0" src="/img/footer_sns1.png" alt="sns1">
                <img class="img1" src="/img/footer_sns1_1.png" alt="sns1">
            </a>
            <a href="https://www.youtube.com/channel/UCJoKxChBqYXknKMdPnbybaw" title="youtube">
                <img class="img0" src="/img/footer_sns2.png" alt="sns2">
                <img class="img1" src="/img/footer_sns2_1.png" alt="sns2">
            </a>
            <a href="https://github.com/SpaceMineOfficial/SpaceMine/releases" title="github">
                <img class="img0" src="/img/footer_sns3.png" alt="sns3">
                <img class="img1" src="/img/footer_sns3_1.png" alt="sns3">
            </a>
        `;
        const ver1 = `
            <div>
                <p class="email">info@space-mine.io</p>
                <p class="snsWrap">${snsWrap}</p>
                <p class="copy">&copy; 2022 by SPACEMINE</p>
            </div>
        `;
        const ver2 = `
            <div class="inner">
                <p class="copyWrap">
                    <span class="email">info@space-mine.io</span>
                    <span class="copy">&copy; 2022 by SPACEMINE</span>
                </p>
                <p class="snsWrap">${snsWrap}</p>
            </div>
        `;
        footer.className.includes('ver1') ? version = ver1 : version = ver2 

        footer.innerHTML = `
            <h3 class="blind">footerArea</h3>
            ${version}
        `;
    } else {

        footer.innerHTML = `
            <h3 class="blind">footerArea</h3>
            <div>
                <p class="email">info@space-mine.io</p>
                <p class="copy">&copy; 2022 by SPACEMINE</p>
            </div>
        `;
    }
}

function btnFunc(ele, direc) {

    direc === 'open' ? (
        ele.style.display = 'block',
        ele.style.zIndex = '10'
    ) : (
        ele.style.display = 'none',
        ele.style.zIndex = '-1'
    )
}

function drawRoadMap() {

    const mapModal = document.querySelector('#mobRoadmap img');

    window.innerHeight < mapModal.offsetHeight ?
        mapModal.style.height = '100%' : 
        mapModal.style.width = '100%'
}

function mobModal(thiss) {
    
    const popUp = thiss.parentElement.querySelectorAll('div');
    const bgEle = document.getElementById('modalBg');

    if(popUp[0].className === 'inner') {

        const a = popUp[0].parentElement;
        btnFunc(a, 'close');
    }

    popUp.forEach(function(element) {
        
        btnFunc(element, 'close');
    });

    btnFunc(thiss, 'close');
    btnFunc(bgEle, 'close');
}

function drawModal (modal) {

    const popUp = document.getElementById(`${modal}`);
    const btnArea = popUp.parentElement.querySelector('.btnArea');

    btnFunc(popUp, 'open');
    btnFunc(btnArea, 'open');

    modal === 'mobAllocation' ? 
        btnArea.style.top = '18%' : 
        btnArea.style.top = '3%';
}

function modalClk(names, thiss) {

    const tokenModal = document.querySelectorAll('#tokenModal li');
    const popupEls = document.querySelectorAll('#tokenModal>div');

    popupEls.forEach(function(element) {

        element.style.display = 'none';
    });
    tokenModal.forEach(function(element) {

        element.classList.remove("selected");
    });

    const popup = document.getElementById(`${names}`);
    popup.style.display = 'block';
    thiss.classList.add("selected");
}

function  tokenModal(thiss, direc) {

    const modal = document.querySelector(`#${thiss.className}`);
    const modalBg = document.getElementById('modalBg');
    const btn = document.querySelector('#tokenModal .btnArea');
    const tokenModal = document.getElementById('tokenModal');
    const titArea = document.querySelectorAll('.titArea li')[0];

    if(direc === 'open') {

        modal.style.width = '650px';
        modal.style.opacity = '1';
        modal.style.zIndex = '3';
        modalBg.style.zIndex = '2';
        modalBg.style.opacity = '1';
        btn.style.zIndex = '3';
    } else {

        tokenModal.style.width = '0';
        tokenModal.style.opacity = '0';
        tokenModal.style.zIndex = '-1';
        modalBg.style.zIndex = '-1';
        modalBg.style.opacity = '0';
        btn.style.zIndex = '-1';
        modalClk('allocation', titArea);
    }
}

function drawNews() {
            
    const film = document.getElementsByClassName('newsInn')[0];
    const scene = document.querySelectorAll('.newsInn>li');
    const a = scene.length * 100;
    const b = 100/scene.length;
    const btnPrev = document.querySelector('#btnPrev');
    scene[0].classList.add("last");

    film.style.width = `${a}%`;
    scene.forEach(function(ele){
        ele.style.width = `${b}%`;
    });
    btnPrev.style.display = 'none';
}

function newsClk(cate) {
    
    const cates = document.querySelectorAll('.newsInn > li');
    const lists = document.querySelectorAll('.newsList > li');

    cates.forEach(function(cateEl) {
        
        cateEl.style.display = 'none';
        if(cateEl.className === cate) {
            
            cateEl.style.display = 'block';
        }
    });

    if(wrap.offsetWidth >= 1007) {

        lists.forEach(function(listEl) {

            listEl.style.backgroundImage = 'url("/news/img/btnImg0.png")';
            if(listEl.className === cate) {
    
                listEl.style.backgroundImage = 'url("/news/img/btnImg1.png")';
            }
        });
    } else {

        lists.forEach(function(listEl) {

            listEl.style.color = '#fff';
            if(listEl.className === cate) {
    
                listEl.style.color = 'rgba(1, 245, 255, 0.4)';
            }
        });
    }
}

function gnbClk(thiss) {
    
    const gnbArea = document.getElementById('gnb');
    const widths = thiss.offsetWidth;

    if(thiss.children[0].offsetWidth >= 20) {
        
        thiss.children[0].style = `width:${widths/2}px; transform:rotate(45deg) translate(-8px,6px);`;
        thiss.children[1].style = 'transform:rotate(-45deg) translate(3px, -5px);';
        thiss.children[2].style = `width:${widths/2}px; transform:rotate(45deg) translate(-7px, -3px);`;
        gnbArea.style.right = '0';

        return;
    } else {

        thiss.children[0].style = `width:20px; transform:rotate(0deg);`;
        thiss.children[1].style = 'transform:rotate(0deg) translatey(-50%);';
        thiss.children[2].style = `width:20px; transform:rotate(0deg);`;
        gnbArea.style.right = '-150%';

        return;
    }
}

function contactFunc() {

    const contactForm = document.getElementById('contactForm')
    const inputEls = contactForm.querySelectorAll('input')

    inputEls.forEach(function(ele) {

        let inputVal = ele.value.trim()
        inputVal === '' ? console.log(1) : console.log(2)

    });
    // contactForm.submit()
}
