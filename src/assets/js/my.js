

$(document).ready(function(){

    /*header*/
    $(document).on( "click", '.m__menu', function () {

        $(this).toggleClass('open');
        $('body').toggleClass('locked');
        $('.header__nav ').toggleClass('open');
        $('.header__nav__layout ').toggleClass('open');

    });
    $(document).on( "click", '.header__nav__layout', function () {

        $(this).toggleClass('open');
        $('body').toggleClass('locked');
        $('.header__nav ').toggleClass('open');
        $('.m__menu ').toggleClass('open');

    });

    // A function to adjust the margin of the hero section based on the header's height.
    function adjustHeroMargin() {
        // Get the height of the fixed header element, including padding and borders.
        const headerHeight = $('header').outerHeight();

        // Set the CSS 'margin-top' property of the .hero div to the header's height.
        // This prevents the hero content from being hidden behind the fixed header.
        $('.hero').css('margin-top', -headerHeight);
    }
    adjustHeroMargin();
    $(window).resize(function() {
        adjustHeroMargin();
    });

    /**/
    const swiper = new Swiper('.inspirationsSlider', {
        // Optional parameters
        loop: true,
        spaceBetween: 20,
        centeredSlides: true,
        //pagination
        pagination: {
            el: ".swiper-pagination-custom",
            type: "fraction",
        },
        // Navigation
        navigation: {
            nextEl: ".swiper-button-next-custom",
            prevEl: ".swiper-button-prev-custom",
        },
        breakpoints: {
            // when window width is >= 320px
            320: {
                slidesPerView: 2,
            },
            // when window width is >= 480px
            480: {
                slidesPerView: 3,
            },
            // when window width is >= 640px
            767: {
                slidesPerView: 5,
            },
            // when window width is >= 1200px
            1200: {
                slidesPerView: 6,
            },
            // when window width is >= 1400px
            1400: {
                slidesPerView: 7,
            },
            // when window width is >= 1400px
            1600: {
                slidesPerView: 8,
            }
        }
    });







});

