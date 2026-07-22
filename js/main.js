//메뉴를 열기 전에 화면이 어디까지 내려가 있었는지 저장하는 숫자
let scrollLockY = 0;

//햄버거 메뉴
const header = document.querySelector('header');
const hamMenu = document.querySelector('#ham_menu');


//AOS 스크롤 애니메이션, 메뉴를 닫은 뒤에 위치가 바뀔수 있어서 AOS에게 다시 계산해 라고 알려줌
const refreshAos = () => {
    //AOS 파일이 아직 안 불러와졌다면 에러내지말고 그냥 멈춰
    if (typeof AOS === 'undefined') {
        return;
    }
    //브라우저가 화면을 다시 그릴 준비가 됐을때 AOS 새로고침
    requestAnimationFrame(() => {
        AOS.refreshHard();
    });
}

//AOS 초기화
if (typeof AOS !== 'undefined') {
    AOS.init();
}

//메뉴를 닫을때, 메뉴 열기전 보고있던 위치로 다시 돌아가는 함수
const restoreScrollPosition = () => {
    const htmlScrollBehavior = document.documentElement.style.scrollBehavior;
    const bodyScrollBehavior = document.body.style.scrollBehavior;

    //스크롤 위치를 바로 돌리기 위해 잠깐 부드러운 스크롤을 끕니다
    document.documentElement.style.scrollBehavior = 'auto';
    document.body.style.scrollBehavior = 'auto';

    //메뉴를 열기 전에 저장해둔 위치로 돌아갑니다
    window.scrollTo(0, scrollLockY);

    //잠깐 바꿨던 스크롤 설정을 원래대로 돌립니다
    document.documentElement.style.scrollBehavior = htmlScrollBehavior;
    document.body.style.scrollBehavior = bodyScrollBehavior;
}


//isLocked가 true면 스크롤을 잠그고, false면 다시 풀어줍니다
const setScrollLocked = (isLocked) => {
    if (isLocked) {
        //지금 보고 있는 스크롤 위치를 기억합니다
        scrollLockY = window.scrollY;

        //html과 body 둘다 잠가야 브라우저마다 스크롤이 새지 않음
        document.documentElement.classList.add('no-scroll');
        document.body.classList.add('no-scroll');

        //body를 fixed로 만들면 화면이 맨 위로 튈 수 있어서 top값으로 위치를 맞춥니다
        document.body.style.top = `-${scrollLockY}px`;
        return;
    }

    //메뉴를 닫을때는 잠금 클래스 제거
    document.documentElement.classList.remove('no-scroll');
    document.body.classList.remove('no-scroll');

    //body에 넣어둔 top값을 지워서 원래 상태로 되돌림
    document.body.style.top = '';

    //메뉴를 열기전 보고 있던 위치로 다시 돌아갑니다
    restoreScrollPosition();

    //AOS 복원- 메뉴 닫힌 뒤 AOS 애니메이션 위치를 다시 계싼
    refreshAos();
}





//햄버거 메뉴 안쪽의 큰 버튼
const hamsubButtons = document.querySelectorAll('header .container .all_con ul.list>li button');
//햄버거 메뉴 안쪽의 큰 메뉴 li들
const hamSubItems = document.querySelectorAll('header .container .all_con ul.list>li');

//햄버거 메뉴 안쪽 서브 메뉴를 모두 닫습니다
const closeHamSubMenus = () => {
    hamSubItems.forEach((item) => {
        item.classList.remove('on');
    })
}

hamsubButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const currentItem = button.parentElement;
        const isActive = currentItem.classList.contains('on');
        closeHamSubMenus();
        //방금 누른 메뉴가 닫혀있던 상태라면 다시 열어줌
        currentItem.classList.toggle('on',!isActive);
    })
})



//햄버거 메뉴를 클릭하면 전체 메뉴를 열거나 닫습니다
hamMenu.addEventListener('click', function () {
    //header에 on클래스가 없으면 지금은 닫힌 상태이므로 클릭하면 열어야 함
    const isOpen = !header.classList.contains('on');

    //isOpen이 true면 on클래스를 붙이고 false면 제거합니다
    header.classList.toggle('on', isOpen);

    //메뉴가 열릴때 헤더가 위로 숨어 있으면 안되니 위치를 맨 위로 맞춤
    header.style.top = '0';

    if(!isOpen){
        //메뉴를 닫으면 열려있던 서브메뉴도 같이 닫습니다
        closeHamSubMenus();
    }


    //메뉴가 열리면 스크롤 잠금, 닫히면 잠금해제
    setScrollLocked(isOpen);
});




//직전 스크롤 위치입니다.
//지금 위치와 비교해서 사용자가 아래로 내리는지, 위로 올리는지 판단
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    //지금 스크롤 위치
    const currentScrollY = window.scrollY;
    //console.log(currentScrollY);

    //지금 위치가 직전 위치보다 크면 아래로 스크롤 중
    if (currentScrollY > lastScrollY) {
        //아래로 내릴때는 헤더를 숨겨서 화면을 더 넓게 보여줍니다
        header.style.top = '-100px';
    } else {
        //위로 올릴때는 헤더를 다시 보여줍니다
        header.style.top = '0';
    }
    //다음 스크롤때 비교할 수 있도록 지금 위치를 저장합니다
    lastScrollY = currentScrollY;
});


//메인 히어로 영역의 큰 슬라이드
let mainSlide = new Swiper('.main_visual .swiper', {
    //마지막 슬라이드 다음에 다시 첫 슬라이드로 이어지게
    loop: true,
    //자동으로 다음 슬라이드로 넘어가게
    autoplay: {
        //5.5마다 다음 슬라이드로 넘어가게
        delay: 5500,
        //사용자가 버튼을 눌러도 자동 재생을 유지
        disableOnInteraction: false,
    },
    //왼쪽 오름쪽 버튼으로 슬라이드를 넘깁니다
    navigation: {
        nextEl: '.main_visual .right',
        prevEl: '.main_visual .left',
    },
});

const toggleBtn = document.querySelector('.btn_box span');

toggleBtn.addEventListener('click', function () {
    //자동 재생 중이면 멈춤
    if (mainSlide.autoplay.running) {
        mainSlide.autoplay.stop();
        this.innerText = 'play_arrow';
    } else {
        //자동 재생 중이 아니면 다시 시작
        mainSlide.autoplay.start();
        this.innerText = 'pause';
    }
});

//현재 슬라이드 번호가 들어갈 자리
const numEl = document.querySelector('.main_visual .pager .txt_box .num');

//전체 슬라이드 개수가 들어갈 자리
const totalEl = document.querySelector('.main_visual .pager .txt_box span:last-of-type');

const getTotal = () => mainSlide.slidesEl.querySelectorAll(
    '.swiper-slide:not(.swiper-slide-duplicate)').length;

//화면에 현재 번호와 전체 개수를 적어주는 함수
const setPager = () => {
    //realIndex는 진짜 슬라이드 번호입니다. 0부터 시작하므로 1을 더합니다
    const current = mainSlide.realIndex + 1;

    //현재 번호를 화면에 넣습니다
    numEl.textContent = String(current);

    //전체 개수를 화면에 넣습니다
    totalEl.textContent = String(getTotal());
}

//처음 페이지가 열렸을대 번호를 한번 적어줍니다
setPager();

//슬라이드 바뀔 때 마다 번호도 다시 바꿉니다
mainSlide.on('slideChange', setPager);

let infoSlide = new Swiper('.article_top .slide .swiper', {
    direction: 'vertical',
    loop: true,
    autoplay: {
        //2.5초마다 다음 슬라이드로 넘어가게
        delay: 2500,
        //사용자가 버튼을 눌러도 자동 재생을 유지
        disableOnInteraction: false,
    },
});

let customerSlide = new Swiper('.customer .swiper', {
    loop: true,
    //반복될 때 빈 공간이 보이지 않도록 여분 슬라이드를 더 준비
    loopAdditionalSlides: 5,
    //카드 너비는 css에 맡기고, 보이는 만큼 자동으로 보여줍니다
    slidesPerView: 'auto',
    spaceBetween: 30,
    //숫자가 클수록 천천히 흘러갑니다
    speed: 10000,
    autoplay: {
        //기다리지 않고 바로 다음 움직임을 시작
        delay: 0,
        //사용자가 버튼을 눌러도(건드려도) 자동 재생을 유지
        disableOnInteraction: false,
        pauseOnMouseEnter: false,
    },
    on: {
        //처음 시작할 때 움직임 속도를 일정하게 만듭니다
        init: function () {
            this.wrapperEl.style.transitionTimingFunction = 'linear';
        },
        //슬라이드가 움직이기 시작할 때도 속도를 일정하게 유지합니다
        slideChangeTransitionStart: function () {
            this.wrapperEl.style.transitionTimingFunction = 'linear';
        },
    },
});

let blogSlide = new Swiper('.blog .swiper', {
    loop: true,
    //반복될 때 빈 공간이 보이지 않도록 여분 슬라이드를 더 준비
    loopAdditionalSlides: 5,
    //카드 너비는 css에 맡기고, 보이는 만큼 자동으로 보여줍니다
    slidesPerView: 'auto',
    spaceBetween: 30,
    //숫자가 클수록 천천히 흘러갑니다
    speed: 12000,
    autoplay: {
        //기다리지 않고 바로 다음 움직임을 시작
        delay: 0,
        //사용자가 버튼을 눌러도(건드려도) 자동 재생을 유지
        disableOnInteraction: false,
        pauseOnMouseEnter: false,
    },
    on: {
        //처음 시작할 때 움직임 속도를 일정하게 만듭니다
        init: function () {
            this.wrapperEl.style.transitionTimingFunction = 'linear';
        },
        //슬라이드가 움직이기 시작할 때도 속도를 일정하게 유지합니다
        slideChangeTransitionStart: function () {
            this.wrapperEl.style.transitionTimingFunction = 'linear';
        },
    },
});

document.querySelector('.select_box button').addEventListener('click', () => {
    document.querySelector('.select_box').classList.toggle('on');
})