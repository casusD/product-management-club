$(document).ready(function () {
	let $header = $('#header');
	let $intro = $('#intro');
	let introH = $intro.innerHeight();
	let scrollPos = $(this).scrollTop();

	let $burger = $('#burger');
	let $nav = $('#nav');
	let $navItem = $('.nav__item');

	checkScroll(scrollPos, introH);

	// При прокрутке
	$(window).on('scroll load resize', function () {
		introH = $intro.innerHeight();
		scrollPos = $(this).scrollTop();
		checkScroll(scrollPos, introH);
	});

	// Проверка при скролле

	function checkScroll(scrollPos, introH) {
		if (scrollPos > introH) {
			$header.addClass('fixed');
		} else {
			$header.removeClass('fixed');
		}
	}

	// Бургер-кнопка
	$burger.on('click', function () {
		$nav.toggleClass('show');
	});

	// Клик по пункту меню
	$navItem.on('click', function () {
		$nav.removeClass('show');
	});

	$('#sponsorsSlider').slick({
		infinite: true,
		slidesToShow: 5,
		slidesToScroll: 1,
		arrows: false,
		autoplay: true,
		autoplaySpeed: 0, // 💡 0 = без пауз
		speed: 3000, // 💡 скорость полного прохода
		cssEase: 'linear', // плавное движение
		pauseOnHover: false,
		rtl: false,
	});
});
