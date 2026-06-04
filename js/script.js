let i=$(".header").height()
let z=$(".star").height()*0.9
let a=$(".main").height()
let b=i+a
let c=i+a+z

$(window).scroll(function(){
    let scrTop=$("html").scrollTop();
    if (scrTop>i){
        $(".menu").addClass("fixed")
        
    }else{
        $(".menu").removeClass("fixed")
        $(".menu>li").removeClass("color")
    }

    if(scrTop>c){
            $(".menu>li:nth-child(3)").addClass("color")
            $(".menu>li:nth-child(3)").siblings().removeClass("color")
        }else if(scrTop>b){
            $(".menu>li:nth-child(2)").addClass("color")
            $(".menu>li:nth-child(2)").siblings().removeClass("color")
        }else if(scrTop>a){
            $(".menu>li:nth-child(1)").addClass("color")
            $(".menu>li:nth-child(1)").siblings().removeClass("color")
        }
})

const observer2 = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const circle = entry.target;
        const percent = parseInt(circle.getAttribute('data-percent'));
        const progress = circle.querySelector('.progress');
        const text = circle.querySelector('.percent-text');

        // 314은 전체 원 둘레값
        const offset = 314 - (314 * percent / 100);
        progress.style.strokeDashoffset = offset;

        // 숫자 카운팅 애니메이션
        let count = 0;
        const interval = setInterval(() => {
          if (count <= percent) {
            text.textContent = count + '%';
            count++;
          } else {
            clearInterval(interval);
          }
        }, 20);

        observer2.unobserve(circle); // 한 번만 실행
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.circle').forEach(el => {
    observer2.observe(el);
  });

  AOS.init();


//page

$(".page").hide();
$(".page1").hide();

$(".con8").click(function(){
    $(".page1").show();
});
$(".close").click(function(){
    $(".page1").hide();
});

$(".con9").click(function(){
    $(".page2").show();
});
$(".close").click(function(){
    $(".page2").hide();
});

$(".con10").click(function(){
    $(".page3").show();
});
$(".close").click(function(){
    $(".page3").hide();
});

  AOS.init();



const kakaoBtn = document.getElementById('kakaoBtn');
    const qrModal = document.getElementById('qrModal');
    const closeBtn = document.querySelector('.qr-content .close');

    kakaoBtn.addEventListener('click', () => {
        qrModal.classList.add('active');
    });

    closeBtn.addEventListener('click', () => {
        qrModal.classList.remove('active');
    });

    // 팝업 외부 클릭 시 닫기
    window.addEventListener('click', (e) => {
        if (e.target === qrModal) {
            qrModal.classList.remove('active');
        }
    });


    